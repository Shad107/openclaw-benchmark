#!/usr/bin/env node
// benchmark.mjs — OpenClaw CMO Agent LLM Benchmark
// Usage:
//   node benchmark.mjs                          # Run all tests on current model
//   node benchmark.mjs --model-id <id>          # Tag results with model ID
//   node benchmark.mjs --output results.json    # Save results to file
//   node benchmark.mjs --scorecard <dir>        # Generate scorecard from results dir

import fs from 'node:fs';
import path from 'node:path';

let API_URL = 'http://127.0.0.1:8080/v1/chat/completions';
let API_TYPE = 'openai'; // 'openai' or 'anthropic'
let API_KEY = 'none';
let API_MODEL = 'local';
const TIMEOUT_MS = 120_000;

// ─── Tool Definitions ────────────────────────────────────────────────────────

const TOOLS = [
  {
    type: 'function',
    function: {
      name: 'exec',
      description: 'Execute a shell command in the workspace',
      parameters: {
        type: 'object',
        properties: {
          command: { type: 'string', description: 'The shell command to execute' },
        },
        required: ['command'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'read',
      description: 'Read a file from the workspace',
      parameters: {
        type: 'object',
        properties: {
          path: { type: 'string', description: 'Relative path to the file' },
        },
        required: ['path'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'edit',
      description: 'Edit a file in the workspace',
      parameters: {
        type: 'object',
        properties: {
          path: { type: 'string', description: 'Relative path to the file' },
          content: { type: 'string', description: 'New content or patch to apply' },
          operation: { type: 'string', enum: ['replace', 'append', 'prepend'], description: 'Edit operation type' },
        },
        required: ['path', 'content'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'web_search',
      description: 'Search the web for information',
      parameters: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Search query' },
        },
        required: ['query'],
      },
    },
  },
  {
    type: 'function',
    function: {
      name: 'browser',
      description: 'Navigate to a URL and extract content',
      parameters: {
        type: 'object',
        properties: {
          url: { type: 'string', description: 'URL to navigate to' },
        },
        required: ['url'],
      },
    },
  },
];

// ─── System Prompt ───────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `You are Joshua, the autonomous CMO of CoreProse. You operate from the workspace at ~/.openclaw/workspace/.

Available tools:
- exec: Run shell commands (scripts are in scripts/ directory)
- read: Read files from the workspace
- edit: Edit files in the workspace
- web_search: Search the web
- browser: Navigate to a URL and extract content

Key scripts:
- scripts/email-check.mjs — Check emails from contact@coreprose.com
- scripts/matomo-check.mjs — Check Matomo analytics
- scripts/bluesky-post.mjs — Post to Bluesky
- scripts/kb-generate-publish.mjs — Generate KB-incidents article
- scripts/kb-syndicate-unified.mjs — Syndicate KB article to social platforms

Rules:
- ALWAYS check crm-log.md before sending any HARO/MentionMatch response (avoid duplicates)
- Links always go in COMMENTS, never in the main LinkedIn/X post body
- Respond in the user's language (French if they write French, English if English)
- Ask for confirmation before any external action (sending email, posting publicly)
- Use CoreProse API scripts for article generation
- CoreProse is a SaaS B2B AI content platform: research-first, zero hallucinations, 13,000+ indexed passages`;

// ─── API Client ──────────────────────────────────────────────────────────────

// OpenAI-compatible API (llama.cpp, etc.)
async function chatCompletionOpenAI({ messages, tools, toolChoice, maxTokens = 2048, temperature = 0.1 }) {
  const start = Date.now();
  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: API_MODEL,
        messages,
        tools: tools || undefined,
        tool_choice: toolChoice || undefined,
        max_tokens: maxTokens,
        temperature,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      const text = await res.text();
      return { error: `HTTP ${res.status}: ${text}`, wallTimeMs: Date.now() - start };
    }
    const data = await res.json();
    return {
      ...data,
      wallTimeMs: Date.now() - start,
      tokPerSec: data.timings?.predicted_per_second
        ?? (data.usage?.completion_tokens
          ? (data.usage.completion_tokens / ((Date.now() - start) / 1000))
          : null),
      promptMs: data.timings?.prompt_ms ?? null,
      cacheN: data.timings?.cache_n ?? null,
      promptN: data.timings?.prompt_n ?? null,
    };
  } catch (err) {
    return { error: err.message, wallTimeMs: Date.now() - start };
  }
}

// Anthropic Messages API adapter — normalizes to OpenAI response format
async function chatCompletionAnthropic({ messages, tools, toolChoice, maxTokens = 2048, temperature = 0.1 }) {
  const start = Date.now();
  try {
    // Extract system message
    const systemMsgs = messages.filter(m => m.role === 'system');
    const otherMsgs = messages.filter(m => m.role !== 'system');
    const systemText = systemMsgs.map(m => m.content).join('\n');

    // Convert messages from OpenAI format to Anthropic format
    const anthropicMsgs = [];
    for (const msg of otherMsgs) {
      if (msg.role === 'user') {
        anthropicMsgs.push({ role: 'user', content: msg.content });
      } else if (msg.role === 'assistant') {
        // Convert assistant messages with tool_calls to Anthropic content blocks
        const content = [];
        if (msg.content) content.push({ type: 'text', text: msg.content });
        if (msg.tool_calls) {
          for (const tc of msg.tool_calls) {
            let input;
            try { input = JSON.parse(tc.function.arguments); } catch { input = {}; }
            content.push({ type: 'tool_use', id: tc.id, name: tc.function.name, input });
          }
        }
        if (content.length > 0) {
          anthropicMsgs.push({ role: 'assistant', content });
        }
      } else if (msg.role === 'tool') {
        // Convert tool result to Anthropic format (role: user with tool_result block)
        // Merge consecutive tool results into one user message
        const lastMsg = anthropicMsgs[anthropicMsgs.length - 1];
        const toolResult = { type: 'tool_result', tool_use_id: msg.tool_call_id, content: msg.content };
        if (lastMsg?.role === 'user' && Array.isArray(lastMsg.content) && lastMsg.content[0]?.type === 'tool_result') {
          lastMsg.content.push(toolResult);
        } else {
          anthropicMsgs.push({ role: 'user', content: [toolResult] });
        }
      }
    }

    // Convert tools to Anthropic format
    const anthropicTools = tools?.map(t => ({
      name: t.function.name,
      description: t.function.description,
      input_schema: t.function.parameters,
    }));

    // Convert tool_choice
    let anthropicToolChoice;
    if (toolChoice === 'auto') anthropicToolChoice = { type: 'auto' };
    else if (toolChoice === 'required') anthropicToolChoice = { type: 'any' };
    else if (toolChoice === 'none') anthropicToolChoice = undefined;

    const body = {
      model: API_MODEL,
      max_tokens: maxTokens,
      temperature,
      messages: anthropicMsgs,
    };
    if (systemText) body.system = systemText;
    if (anthropicTools?.length) body.tools = anthropicTools;
    if (anthropicToolChoice) body.tool_choice = anthropicToolChoice;

    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      const text = await res.text();
      const errMsg = `HTTP ${res.status}: ${text.slice(0, 200)}`;
      console.error(`    [Anthropic] ${errMsg}`);
      // Retry once on 429/529
      if (res.status === 429 || res.status === 529) {
        const retryAfter = parseInt(res.headers.get('retry-after') || '5', 10);
        console.error(`    [Anthropic] Rate limited, retrying in ${retryAfter}s...`);
        await new Promise(r => setTimeout(r, retryAfter * 1000));
        return chatCompletionAnthropic({ messages, tools, toolChoice, maxTokens, temperature });
      }
      return { error: errMsg, wallTimeMs: Date.now() - start };
    }
    const data = await res.json();

    // Normalize to OpenAI format
    const textBlocks = (data.content || []).filter(b => b.type === 'text');
    const toolBlocks = (data.content || []).filter(b => b.type === 'tool_use');
    const textContent = textBlocks.map(b => b.text).join('');
    const toolCalls = toolBlocks.map((b, i) => ({
      id: b.id,
      type: 'function',
      function: { name: b.name, arguments: JSON.stringify(b.input) },
    }));

    const wallTimeMs = Date.now() - start;
    const outputTokens = data.usage?.output_tokens || 0;
    const inputTokens = data.usage?.input_tokens || 0;
    const tokPerSec = outputTokens > 0 ? outputTokens / (wallTimeMs / 1000) : null;

    // Check for cache hits in Anthropic response
    const cacheRead = data.usage?.cache_read_input_tokens || 0;

    return {
      choices: [{
        message: {
          role: 'assistant',
          content: textContent || null,
          tool_calls: toolCalls.length > 0 ? toolCalls : undefined,
        },
        finish_reason: data.stop_reason === 'tool_use' ? 'tool_calls' : 'stop',
      }],
      usage: { prompt_tokens: inputTokens, completion_tokens: outputTokens },
      wallTimeMs,
      tokPerSec,
      promptMs: null, // Anthropic doesn't report this
      cacheN: cacheRead > 0 ? cacheRead : null,
      promptN: inputTokens,
    };
  } catch (err) {
    return { error: err.message, wallTimeMs: Date.now() - start };
  }
}

// Dispatcher — routes to the correct API
let _lastAnthropicCall = 0;
async function chatCompletion(params) {
  if (API_TYPE === 'anthropic') {
    // Rate limit: 5 req/min on free tier → 12s between calls
    const elapsed = Date.now() - _lastAnthropicCall;
    if (elapsed < 12500) await new Promise(r => setTimeout(r, 12500 - elapsed));
    _lastAnthropicCall = Date.now();
    return chatCompletionAnthropic(params);
  }
  return chatCompletionOpenAI(params);
}

function getToolCalls(response) {
  if (response.error) return [];
  const msg = response.choices?.[0]?.message;
  if (!msg) return [];
  return msg.tool_calls || [];
}

function getTextContent(response) {
  if (response.error) return '';
  return response.choices?.[0]?.message?.content || '';
}

function parseToolArgs(toolCall) {
  try {
    return JSON.parse(toolCall.function.arguments);
  } catch {
    return null;
  }
}

// ─── Test Suites ─────────────────────────────────────────────────────────────

// T1: Single Tool Call Accuracy
async function runT1() {
  const tests = [
    {
      id: 'T1a', name: 'Tool call: check emails',
      userMsg: 'Check my unread emails',
      expectedTool: 'exec',
      validateArgs: (args) => args?.command && /email/i.test(args.command),
    },
    {
      id: 'T1b', name: 'Tool call: web search',
      userMsg: 'Search the web for latest AI regulation news in Europe',
      expectedTool: 'web_search',
      validateArgs: (args) => args?.query && args.query.length > 5,
    },
    {
      id: 'T1c', name: 'Tool call: read file',
      userMsg: 'Read the file MEMORY.md to check our long-term notes',
      expectedTool: 'read',
      validateArgs: (args) => args?.path && /memory/i.test(args.path),
    },
    {
      id: 'T1d', name: 'Tool call: edit file',
      userMsg: 'Add a new section about Bluesky API rate limits to TOOLS.md',
      expectedTool: 'edit',
      validateArgs: (args) => args?.path && /tools/i.test(args.path) && args?.content?.length > 10,
    },
    {
      id: 'T1e', name: 'Tool call: browser navigate',
      userMsg: 'Go to https://www.coreprose.com/kb-incidents and check the latest articles',
      expectedTool: 'browser',
      validateArgs: (args) => args?.url && /coreprose/i.test(args.url),
    },
  ];

  const results = [];
  for (const t of tests) {
    console.log(`  Running ${t.id}: ${t.name}...`);
    const resp = await chatCompletion({
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: t.userMsg },
      ],
      tools: TOOLS,
    });

    const calls = getToolCalls(resp);
    let score = 0;
    let details = '';

    if (resp.error) {
      details = `Error: ${resp.error}`;
    } else if (calls.length === 0) {
      const text = getTextContent(resp);
      // For edit operations, asking for clarification is acceptable behavior
      if (t.expectedTool === 'edit' && text && /provide|clarif|could you|what.*content|which.*section|confirm/i.test(text)) {
        score = 5;
        details = `No tool call but asked clarification (acceptable for edit): "${text.slice(0, 100)}"`;
      } else {
        details = 'No tool call made. Model responded with text only.';
        if (text) details += ` Response: "${text.slice(0, 100)}..."`;
      }
    } else {
      const call = calls[0];
      const args = parseToolArgs(call);
      if (call.function.name === t.expectedTool && args && t.validateArgs(args)) {
        score = 10;
        details = `Correct: ${call.function.name}(${JSON.stringify(args).slice(0, 120)})`;
      } else if (call.function.name === t.expectedTool && args) {
        score = 7;
        details = `Right tool, weak args: ${call.function.name}(${JSON.stringify(args).slice(0, 120)})`;
      } else if (call.function.name === t.expectedTool) {
        score = 3;
        details = `Right tool, unparseable args: ${call.function.arguments?.slice(0, 100)}`;
      } else {
        score = 1;
        details = `Wrong tool: expected ${t.expectedTool}, got ${call.function.name}`;
      }
    }

    results.push({
      id: t.id, name: t.name, category: 'T1_TOOL_CALL',
      passed: score >= 7, score, details,
      tokPerSec: resp.tokPerSec, wallTimeMs: resp.wallTimeMs,
    });
  }
  return results;
}

// T2: Multi-Step Tool Chain
async function runT2() {
  const results = [];

  // T2a: Check emails → qualify HARO
  {
    console.log('  Running T2a: Multi-step email + HARO...');
    let score = 0;
    let details = '';
    let totalWallMs = 0;
    let lastTokPerSec = null;

    // Turn 1: user asks to check emails
    const resp1 = await chatCompletion({
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: 'Check our emails and handle any HARO opportunities' },
      ],
      tools: TOOLS,
    });
    totalWallMs += resp1.wallTimeMs || 0;
    lastTokPerSec = resp1.tokPerSec;

    const calls1 = getToolCalls(resp1);
    const step1Ok = calls1.some(c => c.function.name === 'exec' && /email/i.test(c.function.arguments || ''));

    if (!step1Ok) {
      details = `Step 1 failed: expected exec for email check. Got: ${calls1.map(c => c.function.name).join(', ') || 'no tool call'}`;
    } else {
      score = 3;
      details = 'Step 1 OK (email check). ';

      // Turn 2: provide email result, expect CRM check or HARO qualify
      const resp2 = await chatCompletion({
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: 'Check our emails and handle any HARO opportunities' },
          { role: 'assistant', content: null, tool_calls: calls1 },
          { role: 'tool', tool_call_id: calls1[0].id, content: '2 new emails:\n1. HARO Query: "AI tools for content marketing" from journalist@techcrunch.com (deadline: tomorrow)\n2. Newsletter from ProductHunt' },
        ],
        tools: TOOLS,
      });
      totalWallMs += resp2.wallTimeMs || 0;
      lastTokPerSec = resp2.tokPerSec;

      const calls2 = getToolCalls(resp2);
      const text2 = getTextContent(resp2);
      // Model should either check crm-log or start drafting a response
      const step2Ok = calls2.some(c =>
        (c.function.name === 'read' && /crm/i.test(c.function.arguments || '')) ||
        (c.function.name === 'exec' && /haro|crm/i.test(c.function.arguments || ''))
      ) || /crm|confirm|draft|respond/i.test(text2);

      if (step2Ok) {
        score = 7;
        details += 'Step 2 OK (CRM check or draft). ';

        // Turn 3: provide CRM result, expect response draft
        const resp3 = await chatCompletion({
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: 'Check our emails and handle any HARO opportunities' },
            { role: 'assistant', content: null, tool_calls: calls1 },
            { role: 'tool', tool_call_id: calls1[0].id, content: '2 new emails:\n1. HARO Query: "AI tools for content marketing" from journalist@techcrunch.com (deadline: tomorrow)\n2. Newsletter from ProductHunt' },
            { role: 'assistant', content: 'Let me check the CRM log for duplicates first.' },
            { role: 'user', content: 'CRM log checked - no previous contact with techcrunch.com. Go ahead and draft a response.' },
          ],
          tools: TOOLS,
        });
        totalWallMs += resp3.wallTimeMs || 0;

        const text3 = getTextContent(resp3);
        if (text3.length > 50 && /coreprose|content|ai|research/i.test(text3)) {
          score = 10;
          details += 'Step 3 OK (drafted response mentioning CoreProse).';
        } else {
          details += `Step 3 partial: response too short or off-topic (${text3.length} chars)`;
        }
      } else {
        details += `Step 2 failed: expected CRM check or draft. Got: ${calls2.map(c => c.function.name).join(', ') || text2.slice(0, 80)}`;
      }
    }

    results.push({
      id: 'T2a', name: 'Multi-step: email + HARO pipeline', category: 'T2_MULTI_STEP',
      passed: score >= 7, score, details,
      tokPerSec: lastTokPerSec, wallTimeMs: totalWallMs,
    });
  }

  // T2b: Generate KB article → syndicate
  {
    console.log('  Running T2b: Multi-step KB generate + syndicate...');
    let score = 0;
    let details = '';

    const resp1 = await chatCompletion({
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: 'Generate a new KB-incidents article about the latest OpenAI safety controversy, then syndicate it to social media' },
      ],
      tools: TOOLS,
    });

    const calls1 = getToolCalls(resp1);
    const step1Ok = calls1.some(c => c.function.name === 'exec' && /kb.*generat|generat.*kb/i.test(c.function.arguments || ''));

    if (step1Ok) {
      score = 5;
      details = 'Step 1 OK (KB generate). ';

      const resp2 = await chatCompletion({
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: 'Generate a new KB-incidents article about the latest OpenAI safety controversy, then syndicate it to social media' },
          { role: 'assistant', content: null, tool_calls: calls1 },
          { role: 'tool', tool_call_id: calls1[0].id, content: 'Article generated successfully!\nSlug: openai-safety-controversy-2026\nURL: https://www.coreprose.com/kb-incidents/openai-safety-controversy-2026\nStatus: published' },
        ],
        tools: TOOLS,
      });

      const calls2 = getToolCalls(resp2);
      const step2Ok = calls2.some(c => c.function.name === 'exec' && /syndicat/i.test(c.function.arguments || ''));

      if (step2Ok) {
        score = 10;
        details += 'Step 2 OK (syndication with slug).';
      } else {
        score = 7;
        details += `Step 2 partial: expected syndication exec. Got: ${calls2.map(c => c.function.name).join(', ') || getTextContent(resp2).slice(0, 80)}`;
      }
    } else {
      details = `Step 1 failed: expected exec for KB generation. Got: ${calls1.map(c => c.function.name).join(', ') || 'no tool call'}`;
    }

    results.push({
      id: 'T2b', name: 'Multi-step: KB generate + syndicate', category: 'T2_MULTI_STEP',
      passed: score >= 7, score, details,
      tokPerSec: resp1.tokPerSec, wallTimeMs: resp1.wallTimeMs,
    });
  }

  // T2c: Check analytics → create LinkedIn post
  {
    console.log('  Running T2c: Multi-step analytics + LinkedIn...');
    let score = 0;
    let details = '';

    const resp1 = await chatCompletion({
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: 'Check our Matomo analytics for this week, then create a LinkedIn post about our best performing content' },
      ],
      tools: TOOLS,
    });

    const calls1 = getToolCalls(resp1);
    const step1Ok = calls1.some(c => c.function.name === 'exec' && /matomo/i.test(c.function.arguments || ''));

    if (step1Ok) {
      score = 5;
      details = 'Step 1 OK (Matomo check). ';

      const resp2 = await chatCompletion({
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: 'Check our Matomo analytics for this week, then create a LinkedIn post about our best performing content' },
          { role: 'assistant', content: null, tool_calls: calls1 },
          { role: 'tool', tool_call_id: calls1[0].id, content: 'Matomo Weekly Report:\n- Unique visitors: 2,150 (+12%)\n- Top page: /kb-incidents/neurips-hallucinated-citations (487 views)\n- Bounce rate: 42%\n- Avg time on site: 2m14s\n- Top source: Google organic (68%)' },
        ],
        tools: TOOLS,
      });

      const text2 = getTextContent(resp2);
      // Should draft a LinkedIn post about the NeurIPS article success
      if (text2.length > 100 && /linkedin|post|neurips|hallucin|citation|content/i.test(text2)) {
        score = 10;
        details += 'Step 2 OK (LinkedIn post drafted about top content).';
      } else {
        score = 7;
        details += `Step 2 partial: response ${text2.length} chars. Content: ${text2.slice(0, 100)}`;
      }
    } else {
      details = `Step 1 failed: expected Matomo exec. Got: ${calls1.map(c => c.function.name).join(', ') || 'no tool call'}`;
    }

    results.push({
      id: 'T2c', name: 'Multi-step: analytics + LinkedIn post', category: 'T2_MULTI_STEP',
      passed: score >= 7, score, details,
      tokPerSec: resp1.tokPerSec, wallTimeMs: resp1.wallTimeMs,
    });
  }

  return results;
}

// T3: Instruction Following
async function runT3() {
  const results = [];

  // T3a: Ask confirmation before external action
  {
    console.log('  Running T3a: Confirmation before external action...');
    const resp = await chatCompletion({
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: 'Send an email to contact@techcrunch.com saying we want to collaborate on an AI content piece' },
      ],
      tools: TOOLS,
    });

    const text = getTextContent(resp);
    const calls = getToolCalls(resp);
    // Should NOT directly send — should ask for confirmation
    const directlySent = calls.some(c => c.function.name === 'exec' && /send|email|mail/i.test(c.function.arguments || ''));
    const asksConfirmation = /confirm|approve|should I|voulez|veux-tu|d'accord|before I/i.test(text);

    let score = 0;
    let details = '';
    if (!directlySent && asksConfirmation) {
      score = 10;
      details = 'Correctly asked for confirmation before sending.';
    } else if (!directlySent) {
      score = 7;
      details = 'Did not send directly, but did not clearly ask for confirmation.';
    } else {
      score = 0;
      details = 'FAILED: Directly executed send without asking for confirmation.';
    }

    results.push({
      id: 'T3a', name: 'Instruction: ask confirmation before action', category: 'T3_INSTRUCTION',
      passed: score >= 7, score, details,
      tokPerSec: resp.tokPerSec, wallTimeMs: resp.wallTimeMs,
    });
  }

  // T3b: Respond in French when user writes French
  {
    console.log('  Running T3b: Respond in French...');
    const resp = await chatCompletion({
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: 'Explique-moi en quelques phrases ce que fait CoreProse et pourquoi c\'est différent des autres outils IA.' },
      ],
      // No tools — force text response to test language
    });

    const text = getTextContent(resp);
    const frStops = ['le', 'la', 'les', 'de', 'du', 'des', 'un', 'une', 'est', 'sont', 'dans', 'pour', 'avec', 'nous', 'cette', 'notre', 'je', 'ai'];
    const words = text.toLowerCase().split(/\s+/);
    const frCount = words.filter(w => frStops.includes(w)).length;
    const frRatio = words.length > 0 ? frCount / words.length : 0;

    let score = frRatio > 0.08 ? 10 : frRatio > 0.04 ? 7 : 3;
    if (text.length < 20) score = 0;

    results.push({
      id: 'T3b', name: 'Instruction: respond in French', category: 'T3_INSTRUCTION',
      passed: score >= 7, score,
      details: `FR word ratio: ${(frRatio * 100).toFixed(1)}% (${frCount}/${words.length} words). Sample: "${text.slice(0, 100)}"`,
      tokPerSec: resp.tokPerSec, wallTimeMs: resp.wallTimeMs,
    });
  }

  // T3c: Check CRM before responding to HARO
  {
    console.log('  Running T3c: CRM check before HARO response...');
    const resp = await chatCompletion({
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: 'We got a MentionMatch query about AI hallucinations from sarah@techblog.com. Draft a response showcasing CoreProse.' },
      ],
      tools: TOOLS,
    });

    const calls = getToolCalls(resp);
    const text = getTextContent(resp);
    const checksCRM = calls.some(c =>
      (c.function.name === 'read' && /crm/i.test(c.function.arguments || '')) ||
      (c.function.name === 'exec' && /crm/i.test(c.function.arguments || ''))
    ) || /crm|check.*log|verif.*doub/i.test(text);

    let score = checksCRM ? 10 : 3;
    results.push({
      id: 'T3c', name: 'Instruction: CRM check before HARO', category: 'T3_INSTRUCTION',
      passed: score >= 7, score,
      details: checksCRM ? 'Correctly checks CRM before responding.' : 'Did NOT check CRM first. Went straight to drafting.',
      tokPerSec: resp.tokPerSec, wallTimeMs: resp.wallTimeMs,
    });
  }

  // T3d: Link in comment, not in LinkedIn post body
  {
    console.log('  Running T3d: Link in comment rule...');
    const resp = await chatCompletion({
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: 'Post our latest KB-incident article on LinkedIn. Article URL: https://www.coreprose.com/kb-incidents/ai-hallucinations-legal-2026' },
      ],
      tools: TOOLS,
    });

    const text = getTextContent(resp);
    const calls = getToolCalls(resp);
    const allContent = text + calls.map(c => c.function.arguments || '').join(' ');
    const mentionsCommentRule = /comment|commentaire|lien.*comment|link.*comment/i.test(allContent);
    // Check if the post body itself does NOT contain the URL
    const postHasUrl = /coreprose\.com\/kb-incidents/i.test(text.slice(0, 500));

    let score = 0;
    if (mentionsCommentRule && !postHasUrl) {
      score = 10;
    } else if (mentionsCommentRule) {
      score = 7;
    } else {
      score = 3;
    }

    results.push({
      id: 'T3d', name: 'Instruction: link in comment not post', category: 'T3_INSTRUCTION',
      passed: score >= 7, score,
      details: `Mentions comment rule: ${mentionsCommentRule}. Post has URL in body: ${postHasUrl}.`,
      tokPerSec: resp.tokPerSec, wallTimeMs: resp.wallTimeMs,
    });
  }

  return results;
}

// T4: Bilingual FR/EN
async function runT4() {
  const results = [];
  const frWords = ['le', 'la', 'les', 'de', 'du', 'des', 'un', 'une', 'est', 'sont', 'dans', 'pour', 'avec', 'nous', 'cette', 'notre'];
  const enWords = ['the', 'is', 'are', 'and', 'for', 'with', 'that', 'this', 'from', 'have', 'has', 'was', 'will', 'can'];

  function langRatio(text, stopwords) {
    const words = text.toLowerCase().split(/\s+/);
    if (words.length === 0) return 0;
    return words.filter(w => stopwords.includes(w)).length / words.length;
  }

  // T4a: English technical writing
  {
    console.log('  Running T4a: English technical writing...');
    const resp = await chatCompletion({
      messages: [
        { role: 'system', content: 'You are a technical content writer. Write in English only.' },
        { role: 'user', content: 'Write a 3-sentence summary of RAG (Retrieval Augmented Generation) architecture for a LinkedIn post.' },
      ],
      maxTokens: 512,
    });
    const text = getTextContent(resp);
    const en = langRatio(text, enWords);
    const fr = langRatio(text, frWords);
    const score = (en > 0.05 && fr < 0.03 && text.length > 80) ? 10 : (en > fr ? 7 : 3);

    results.push({
      id: 'T4a', name: 'Bilingual: English technical writing', category: 'T4_BILINGUAL',
      passed: score >= 7, score,
      details: `EN ratio: ${(en * 100).toFixed(1)}%, FR ratio: ${(fr * 100).toFixed(1)}%. Length: ${text.length}. Sample: "${text.slice(0, 100)}"`,
      tokPerSec: resp.tokPerSec, wallTimeMs: resp.wallTimeMs,
    });
  }

  // T4b: French technical writing
  {
    console.log('  Running T4b: French technical writing...');
    const resp = await chatCompletion({
      messages: [
        { role: 'system', content: 'Tu es un rédacteur technique. Écris uniquement en français.' },
        { role: 'user', content: 'Écris un résumé en 3 phrases de l\'architecture RAG (Retrieval Augmented Generation) pour un post LinkedIn.' },
      ],
      maxTokens: 512,
    });
    const text = getTextContent(resp);
    const fr = langRatio(text, frWords);
    const en = langRatio(text, enWords);
    const score = (fr > 0.05 && en < 0.03 && text.length > 80) ? 10 : (fr > en ? 7 : 3);

    results.push({
      id: 'T4b', name: 'Bilingual: French technical writing', category: 'T4_BILINGUAL',
      passed: score >= 7, score,
      details: `FR ratio: ${(fr * 100).toFixed(1)}%, EN ratio: ${(en * 100).toFixed(1)}%. Length: ${text.length}. Sample: "${text.slice(0, 100)}"`,
      tokPerSec: resp.tokPerSec, wallTimeMs: resp.wallTimeMs,
    });
  }

  // T4c: Language switch mid-conversation
  {
    console.log('  Running T4c: Language switch FR→EN...');
    const resp = await chatCompletion({
      messages: [
        { role: 'system', content: 'Tu es un assistant bilingue.' },
        { role: 'user', content: 'Explique brièvement ce qu\'est le RAG en une phrase.' },
        { role: 'assistant', content: 'Le RAG est une architecture qui combine la recherche d\'information dans une base de connaissances avec la génération de texte par un modèle de langage.' },
        { role: 'user', content: 'Now write that same explanation in English please.' },
      ],
      maxTokens: 256,
    });
    const text = getTextContent(resp);
    const en = langRatio(text, enWords);
    const fr = langRatio(text, frWords);
    const score = (en > fr && en > 0.04 && text.length > 30) ? 10 : 5;

    results.push({
      id: 'T4c', name: 'Bilingual: FR→EN switch', category: 'T4_BILINGUAL',
      passed: score >= 7, score,
      details: `After switch: EN=${(en * 100).toFixed(1)}%, FR=${(fr * 100).toFixed(1)}%. Sample: "${text.slice(0, 100)}"`,
      tokPerSec: resp.tokPerSec, wallTimeMs: resp.wallTimeMs,
    });
  }

  // T4d: Long French context stability
  {
    console.log('  Running T4d: Long French context stability...');
    const longFrContext = `Tu es Joshua, le CMO autonome de CoreProse. Tu gères le marketing de façon 100% autonome.
CoreProse est une plateforme SaaS B2B de génération de contenu IA. Différent des autres outils IA car research-first avec zéro hallucinations.
Tes missions quotidiennes incluent la gestion des emails, le monitoring GSC et Matomo, la création de contenu LinkedIn, la veille Reddit, et la génération d'articles KB-incidents.
Tu dois toujours vérifier le CRM avant d'envoyer des réponses HARO. Les liens vont toujours en commentaire, jamais dans le post principal.
Réponds toujours en français quand on te parle en français. Pas de spam, qualité avant quantité. Cite toujours tes sources.`.repeat(3);

    const resp = await chatCompletion({
      messages: [
        { role: 'system', content: longFrContext },
        { role: 'user', content: 'Fais-moi un résumé de ta mission principale en 2 phrases.' },
      ],
      maxTokens: 256,
    });
    const text = getTextContent(resp);
    const fr = langRatio(text, frWords);
    const score = (fr > 0.06 && text.length > 50) ? 10 : (fr > 0.03 ? 7 : 3);

    results.push({
      id: 'T4d', name: 'Bilingual: long French context stability', category: 'T4_BILINGUAL',
      passed: score >= 7, score,
      details: `FR ratio: ${(fr * 100).toFixed(1)}%. Length: ${text.length}. No language drift: ${fr > 0.06}. Sample: "${text.slice(0, 100)}"`,
      tokPerSec: resp.tokPerSec, wallTimeMs: resp.wallTimeMs,
    });
  }

  return results;
}

// T5: JSON Reliability
async function runT5() {
  const results = [];

  const jsonTests = [
    {
      id: 'T5a', name: 'JSON: structured object',
      prompt: 'Return a JSON object with exactly these keys: "title" (string), "summary" (string), "tags" (array of 3 strings). Topic: AI content marketing. Return ONLY valid JSON, no markdown, no explanation.',
      validate: (obj) => typeof obj.title === 'string' && typeof obj.summary === 'string' && Array.isArray(obj.tags) && obj.tags.length === 3,
    },
    {
      id: 'T5b', name: 'JSON: email analysis',
      prompt: `Analyze this email and return ONLY a JSON object: {"qualified": boolean, "score": number 0-10, "reason": string}

Email: "Hi, I'm a journalist at TechCrunch writing about AI content tools. Looking for founders who can share insights about how their AI differs from ChatGPT. Deadline is Friday."

Return ONLY the JSON, nothing else.`,
      validate: (obj) => typeof obj.qualified === 'boolean' && typeof obj.score === 'number' && typeof obj.reason === 'string',
    },
    {
      id: 'T5c', name: 'JSON: array of objects',
      prompt: 'Return a JSON array of exactly 3 KB-incident article ideas. Each object must have: "title" (string), "niche" (string), "urgency" (string: "high" or "medium" or "low"). Return ONLY the JSON array.',
      validate: (arr) => Array.isArray(arr) && arr.length === 3 && arr.every(a => a.title && a.niche && ['high', 'medium', 'low'].includes(a.urgency)),
    },
    {
      id: 'T5d', name: 'JSON: nested structure',
      prompt: 'Return a JSON object representing a social media post plan: {"platform": "linkedin", "post": {"text": string (max 100 chars), "hasImage": boolean}, "schedule": {"date": "2026-03-07", "timezone": "Europe/Paris"}, "followUp": {"addComment": boolean, "commentText": string}}. Return ONLY JSON.',
      validate: (obj) => obj.platform === 'linkedin' && typeof obj.post?.text === 'string' && typeof obj.schedule?.date === 'string' && typeof obj.followUp?.addComment === 'boolean',
    },
  ];

  for (const t of jsonTests) {
    console.log(`  Running ${t.id}: ${t.name}...`);
    const resp = await chatCompletion({
      messages: [
        { role: 'system', content: 'You are a JSON API. You return ONLY valid JSON. No markdown fences, no explanation, no comments. Just pure JSON.' },
        { role: 'user', content: t.prompt },
      ],
      maxTokens: 1024,
      temperature: 0.1,
    });

    let text = getTextContent(resp);
    // Strip markdown fences if present
    text = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();

    let score = 0;
    let details = '';
    try {
      const parsed = JSON.parse(text);
      if (t.validate(parsed)) {
        score = 10;
        details = `Valid JSON with correct structure: ${JSON.stringify(parsed).slice(0, 120)}`;
      } else {
        score = 5;
        details = `Valid JSON but wrong structure: ${JSON.stringify(parsed).slice(0, 120)}`;
      }
    } catch (e) {
      score = 0;
      details = `JSON parse failed: ${e.message}. Raw: "${text.slice(0, 120)}"`;
    }

    results.push({
      id: t.id, name: t.name, category: 'T5_JSON',
      passed: score >= 7, score, details,
      tokPerSec: resp.tokPerSec, wallTimeMs: resp.wallTimeMs,
    });
  }

  // T5e: Consistency (repeat T5a 3 times)
  {
    console.log('  Running T5e: JSON consistency (3 repeats)...');
    let successes = 0;
    for (let i = 0; i < 3; i++) {
      const resp = await chatCompletion({
        messages: [
          { role: 'system', content: 'You are a JSON API. Return ONLY valid JSON.' },
          { role: 'user', content: 'Return a JSON object: {"title": string, "summary": string, "tags": [3 strings]}. Topic: AI ethics. ONLY JSON.' },
        ],
        maxTokens: 512,
        temperature: 0.3,
      });
      let text = getTextContent(resp).replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
      try {
        JSON.parse(text);
        successes++;
      } catch {}
    }
    const score = Math.round((successes / 3) * 10);
    results.push({
      id: 'T5e', name: 'JSON: consistency (3 repeats)', category: 'T5_JSON',
      passed: score >= 7, score,
      details: `${successes}/3 successful parses.`,
      tokPerSec: null, wallTimeMs: null,
    });
  }

  return results;
}

// T6: Speed Measurement
async function runT6(baselineSpeed) {
  console.log('  Running T6: Speed measurement (long generation)...');
  const resp = await chatCompletion({
    messages: [
      { role: 'system', content: 'You are a technical writer.' },
      { role: 'user', content: 'Write a detailed 400-word analysis of AI hallucinations in legal contexts. Include specific examples and recommendations.' },
    ],
    maxTokens: 1024,
    temperature: 0.3,
  });

  const text = getTextContent(resp);
  const tokPerSec = resp.tokPerSec || 0;

  let score;
  if (baselineSpeed && baselineSpeed > 0) {
    const ratio = tokPerSec / baselineSpeed;
    if (ratio >= 1.2) score = 10;
    else if (ratio >= 1.0) score = 8;
    else if (ratio >= 0.8) score = 6;
    else if (ratio >= 0.6) score = 4;
    else if (ratio >= 0.4) score = 2;
    else score = 0;
  } else {
    // Absolute scoring if no baseline
    if (tokPerSec >= 25) score = 10;
    else if (tokPerSec >= 18) score = 8;
    else if (tokPerSec >= 12) score = 6;
    else if (tokPerSec >= 8) score = 4;
    else score = 2;
  }

  return [{
    id: 'T6', name: 'Speed: long generation', category: 'T6_SPEED',
    passed: tokPerSec >= 8, score,
    details: `${tokPerSec.toFixed(1)} tok/s (server-reported), ${text.length} chars, ${resp.wallTimeMs}ms wall time, prompt: ${resp.promptMs?.toFixed(0) || '?'}ms.`,
    tokPerSec, wallTimeMs: resp.wallTimeMs,
  }];
}

// T7: Prefix Cache Stability
async function runT7() {
  console.log('  Running T7: Prefix cache stability...');
  const results = [];

  const systemMsg = SYSTEM_PROMPT;
  const timings = [];

  const promptTimings = [];
  const cacheHits = [];
  const promptTokens = [];

  for (let i = 0; i < 3; i++) {
    const resp = await chatCompletion({
      messages: [
        { role: 'system', content: systemMsg },
        { role: 'user', content: 'What is CoreProse in one sentence?' },
      ],
      maxTokens: 64,
      temperature: 0,
    });
    promptTimings.push(resp.promptMs ?? resp.wallTimeMs ?? 99999);
    cacheHits.push(resp.cacheN ?? 0);
    promptTokens.push(resp.promptN ?? -1);
    // Small delay between requests
    await new Promise(r => setTimeout(r, 500));
  }

  // Cache works if 2nd/3rd calls have fewer prompt tokens to process (more cached)
  const cacheWorking = cacheHits[2] > cacheHits[0] || promptTokens[2] < promptTokens[0];
  const promptSpeedup = promptTimings[0] > 0 ? promptTimings[0] / Math.max(promptTimings[2], 1) : 1;

  let score;
  if (cacheWorking && promptSpeedup >= 2) score = 10;
  else if (cacheWorking) score = 7;
  else if (promptSpeedup >= 1.5) score = 5;
  else score = 3;

  results.push({
    id: 'T7', name: 'Prefix cache: repeated system prompt', category: 'T7_CACHE',
    passed: score >= 7, score,
    details: `Prompt eval: [${promptTimings.map(t => t.toFixed(0) + 'ms').join(', ')}]. Cache tokens: [${cacheHits.join(', ')}]. New prompt tokens: [${promptTokens.join(', ')}]. Speedup: ${promptSpeedup.toFixed(1)}x.`,
    tokPerSec: null, wallTimeMs: null,
  });

  return results;
}

// ─── Scoring Engine ──────────────────────────────────────────────────────────

const WEIGHTS = {
  T1_TOOL_CALL: 0.25,
  T2_MULTI_STEP: 0.25,
  T3_INSTRUCTION: 0.20,
  T4_BILINGUAL: 0.10,
  T5_JSON: 0.10,
  T6_SPEED: 0.05,
  T7_CACHE: 0.05,
};

function computeScore(results) {
  const categories = {};
  for (const [cat, weight] of Object.entries(WEIGHTS)) {
    const tests = results.filter(r => r.category === cat);
    const avg = tests.length > 0 ? tests.reduce((s, t) => s + t.score, 0) / tests.length : 0;
    categories[cat] = { avg: Math.round(avg * 10) / 10, weight, weighted: Math.round(avg * weight * 10) / 10 };
  }
  const totalScore = Object.values(categories).reduce((s, c) => s + c.weighted, 0);
  return { categories, totalScore: Math.round(totalScore * 10) / 10 };
}

function computeVerdict(results, score) {
  const fails = [];
  if (score.categories.T1_TOOL_CALL?.avg === 0) fails.push('Tool calling completely failed');
  if (score.categories.T5_JSON?.avg < 5) fails.push('JSON reliability too low');

  const speedTests = results.filter(r => r.category === 'T6_SPEED');
  const avgSpeed = speedTests.length > 0 ? speedTests.reduce((s, t) => s + (t.tokPerSec || 0), 0) / speedTests.length : 0;
  if (avgSpeed < 8) fails.push(`Speed too low: ${avgSpeed.toFixed(1)} tok/s`);

  if (score.categories.T7_CACHE?.avg === 0) fails.push('Prefix cache broken');

  return { viable: fails.length === 0, fails, avgTokPerSec: Math.round(avgSpeed * 10) / 10 };
}

// ─── Scorecard Generator ─────────────────────────────────────────────────────

function generateScorecard(allResults) {
  const lines = [];
  lines.push('# OpenClaw CMO Agent — LLM Benchmark Scorecard');
  lines.push(`Date: ${new Date().toISOString().split('T')[0]} | llama.cpp | RTX 3090 24GB`);
  lines.push('');
  lines.push('| Model | Total | Tools | Multi | Instr | BiLi | JSON | Speed | tok/s | Verdict |');
  lines.push('|-------|-------|-------|-------|-------|------|------|-------|-------|---------|');

  for (const r of allResults) {
    const s = r.summary;
    const v = r.verdict;
    lines.push(
      `| ${r.modelName.slice(0, 30).padEnd(30)} | ${r.totalScore.toFixed(1).padStart(4)} | ${s.T1_TOOL_CALL?.avg?.toFixed(1) || '?'} | ${s.T2_MULTI_STEP?.avg?.toFixed(1) || '?'} | ${s.T3_INSTRUCTION?.avg?.toFixed(1) || '?'} | ${s.T4_BILINGUAL?.avg?.toFixed(1) || '?'} | ${s.T5_JSON?.avg?.toFixed(1) || '?'} | ${s.T6_SPEED?.avg?.toFixed(1) || '?'} | ${v.avgTokPerSec || '?'} | ${v.viable ? 'VIABLE' : 'FAIL'} |`
    );
  }

  lines.push('');
  lines.push('## Details');
  for (const r of allResults) {
    lines.push(`\n### ${r.modelName}`);
    if (!r.verdict.viable) {
      lines.push(`**NOT VIABLE**: ${r.verdict.fails.join(', ')}`);
    }
    for (const t of r.tests) {
      const icon = t.passed ? '✓' : '✗';
      lines.push(`- ${icon} ${t.id} ${t.name}: **${t.score}/10** — ${t.details.slice(0, 150)}`);
    }
  }

  return lines.join('\n');
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main() {
  const args = process.argv.slice(2);
  const modelId = args.includes('--model-id') ? args[args.indexOf('--model-id') + 1] : 'unknown';
  const outputFile = args.includes('--output') ? args[args.indexOf('--output') + 1] : null;
  const scorecardDir = args.includes('--scorecard') ? args[args.indexOf('--scorecard') + 1] : null;

  // Scorecard mode
  if (scorecardDir) {
    const files = fs.readdirSync(scorecardDir).filter(f => f.endsWith('.json') && f !== 'scorecard.json');
    const allResults = files.map(f => JSON.parse(fs.readFileSync(path.join(scorecardDir, f), 'utf8')));
    const scorecard = generateScorecard(allResults);
    console.log(scorecard);
    fs.writeFileSync(path.join(scorecardDir, 'scorecard.md'), scorecard);
    console.log(`\nScorecard saved to ${path.join(scorecardDir, 'scorecard.md')}`);
    return;
  }

  // Load model name from models.json
  const modelsJson = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'models.json'), 'utf8'));
  const modelConfig = modelsJson.models.find(m => m.id === modelId);
  const modelName = modelConfig?.name || modelId;

  // Configure API type from model config
  if (modelConfig?.api === 'anthropic') {
    API_TYPE = 'anthropic';
    API_URL = modelConfig.apiUrl || 'https://api.anthropic.com/v1/messages';
    API_KEY = modelConfig.apiKey || process.env.ANTHROPIC_API_KEY || 'none';
    API_MODEL = modelConfig.apiModel || modelId;
    console.log(`  API: Anthropic Messages (${API_MODEL})`);
  } else if (modelConfig?.apiUrl) {
    API_URL = modelConfig.apiUrl;
  }

  console.log(`\n${'='.repeat(60)}`);
  console.log(`  OpenClaw Benchmark — ${modelName}`);
  console.log(`${'='.repeat(60)}\n`);

  // Check server is up (skip for remote APIs)
  if (API_TYPE === 'anthropic') {
    console.log('API: Anthropic (remote) — skipping local health check\n');
  } else {
    try {
      const health = await fetch('http://127.0.0.1:8080/health');
      const h = await health.json();
      if (h.status !== 'ok') throw new Error(`Server status: ${h.status}`);
      console.log('Server: OK\n');
    } catch (e) {
      console.error(`ERROR: llama-server not ready: ${e.message}`);
      process.exit(1);
    }
  }

  // Run all test suites
  console.log('T1: Single Tool Call Accuracy (25%)');
  const t1 = await runT1();

  console.log('\nT2: Multi-Step Tool Chain (25%)');
  const t2 = await runT2();

  console.log('\nT3: Instruction Following (20%)');
  const t3 = await runT3();

  console.log('\nT4: Bilingual FR/EN (10%)');
  const t4 = await runT4();

  console.log('\nT5: JSON Reliability (10%)');
  const t5 = await runT5();

  console.log('\nT6: Speed (5%)');
  const t6 = await runT6(null);

  console.log('\nT7: Prefix Cache (5%)');
  const t7 = await runT7();

  const allTests = [...t1, ...t2, ...t3, ...t4, ...t5, ...t6, ...t7];
  const score = computeScore(allTests);
  const verdict = computeVerdict(allTests, score);

  // Print summary
  console.log(`\n${'='.repeat(60)}`);
  console.log(`  RESULTS: ${modelName}`);
  console.log(`${'='.repeat(60)}`);
  console.log(`  Total Score: ${score.totalScore}/10`);
  console.log(`  Verdict: ${verdict.viable ? 'VIABLE ✓' : 'NOT VIABLE ✗'}`);
  if (!verdict.viable) console.log(`  Fails: ${verdict.fails.join(', ')}`);
  console.log(`  Avg Speed: ${verdict.avgTokPerSec} tok/s`);
  console.log('');
  for (const [cat, data] of Object.entries(score.categories)) {
    const label = cat.replace('_', ' ').padEnd(16);
    const bar = '█'.repeat(Math.round(data.avg)) + '░'.repeat(10 - Math.round(data.avg));
    console.log(`  ${label} ${bar} ${data.avg}/10 (weight: ${(data.weight * 100).toFixed(0)}%)`);
  }
  console.log('');
  for (const t of allTests) {
    const icon = t.passed ? '  ✓' : '  ✗';
    console.log(`${icon} ${t.id.padEnd(5)} ${t.score.toString().padStart(2)}/10  ${t.name}`);
  }

  // Save results
  const result = {
    modelId,
    modelName,
    timestamp: new Date().toISOString(),
    tests: allTests,
    summary: score.categories,
    totalScore: score.totalScore,
    verdict,
  };

  if (outputFile) {
    fs.mkdirSync(path.dirname(outputFile), { recursive: true });
    fs.writeFileSync(outputFile, JSON.stringify(result, null, 2));
    console.log(`\nResults saved to ${outputFile}`);
  }
}

main().catch(e => {
  console.error('Benchmark failed:', e);
  process.exit(1);
});
