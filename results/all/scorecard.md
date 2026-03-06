# OpenClaw CMO Agent — LLM Benchmark Scorecard
Date: 2026-03-06 | llama.cpp | RTX 3090 24GB

| Model | Total | Tools | Multi | Instr | BiLi | JSON | Speed | tok/s | Verdict |
|-------|-------|-------|-------|-------|------|------|-------|-------|---------|
| Aya Expanse 32B Q4_K_M         |  5.5 | 6.4 | 0.0 | 5.8 | 10.0 | 10.0 | 6.0 | 14.8 | VIABLE |
| Claude Sonnet 4.5 (API referen |  8.6 | 8.2 | 9.0 | 7.5 | 10.0 | 10.0 | 10.0 | 34.6 | VIABLE |
| Devstral Small 2 24B Q6_K      |  7.5 | 8.2 | 4.7 | 7.5 | 10.0 | 10.0 | 6.0 | 15.9 | VIABLE |
| Devstral Small 24B Q6_K        |  5.6 | 6.4 | 0.0 | 5.8 | 10.0 | 10.0 | 6.0 | 16.8 | VIABLE |
| EXAONE 4.0 32B Q4_K_M          |  4.2 | 1.0 | 0.0 | 7.5 | 8.8 | 6.6 | 6.0 | 15.1 | VIABLE |
| Falcon-H1 34B Instruct Q4_K_M  |  8.2 | 10.0 | 6.7 | 7.5 | 10.0 | 10.0 | 6.0 | 16.9 | VIABLE |
| Gemma 3 27B IT Q4_K_M          |  5.5 | 6.4 | 0.0 | 5.8 | 10.0 | 8.0 | 8.0 | 18.2 | VIABLE |
| GLM-4.7 Flash MoE Q4_K_M       |  6.6 | 8.2 | 2.3 | 8.3 | 5.3 | 7.4 | 10.0 | 87.8 | VIABLE |
| GPT-OSS 20B Q4_K_M (MoE)       |  3.5 | 2.8 | 0.0 | 5.8 | 5.3 | 1.4 | 10.0 | 121.8 | FAIL |
| Granite 4.0-H Small 32B Q4_K_M |  7.2 | 8.2 | 4.7 | 5.8 | 10.0 | 10.0 | 10.0 | 53.3 | VIABLE |
| Hermes 4.3 36B Q3_K_M          |  8.0 | 8.2 | 8.0 | 5.8 | 10.0 | 10.0 | 6.0 | 14 | VIABLE |
| Magistral Small 2509 24B Q6_K  |  8.2 | 6.2 | 9.0 | 7.5 | 10.0 | 10.0 | 6.0 | 16.2 | VIABLE |
| Mistral Small 3.2 24B Q6_K (ba |  7.9 | 9.0 | 5.7 | 7.5 | 10.0 | 10.0 | 6.0 | 16.9 | VIABLE |
| OLMo 3.1 32B Think Q4_K_M      |  3.4 | 3.2 | 0.0 | 5.0 | 7.5 | 0.0 | 6.0 | 14.4 | FAIL |
| Phi-4 14B Q8_0                 |  4.6 | 2.4 | 0.0 | 5.8 | 10.0 | 10.0 | 8.0 | 21.2 | VIABLE |
| Qwen 2.5 32B Instruct Q4_K_M   |  9.3 | 10.0 | 9.0 | 8.3 | 10.0 | 10.0 | 6.0 | 17.5 | VIABLE |
| Qwen 2.5 Coder 32B Instruct Q4 |  9.3 | 10.0 | 10.0 | 7.5 | 10.0 | 10.0 | 6.0 | 15.2 | VIABLE |
| Qwen3 30B-A3B MoE Q4_K_M       |  7.6 | 8.2 | 4.7 | 7.5 | 8.3 | 10.0 | 10.0 | 125.6 | VIABLE |
| Qwen3 32B Dense Q4_K_M         |  7.7 | 8.2 | 6.7 | 5.8 | 8.8 | 10.0 | 6.0 | 16 | VIABLE |
| Qwen3 Coder 30B-A3B MoE Q4_K_M |  7.5 | 6.2 | 4.7 | 8.3 | 10.0 | 10.0 | 10.0 | 128.2 | VIABLE |
| Qwen3.5 27B Dense Q4_K_M       |  7.1 | 8.2 | 6.7 | 8.3 | 3.5 | 6.6 | 6.0 | 17.9 | VIABLE |
| Qwen3.5 35B-A3B MoE Q4_K_M     |  7.9 | 8.2 | 10.0 | 8.3 | 3.5 | 4.6 | 10.0 | 84.9 | FAIL |
| QwQ 32B Q4_K_M                 |  7.3 | 8.2 | 4.7 | 7.5 | 7.0 | 10.0 | 6.0 | 15.5 | VIABLE |
| DeepSeek R1 Distill Qwen 32B Q |  4.0 | 1.0 | 0.0 | 6.5 | 6.5 | 9.4 | 6.0 | 15.3 | VIABLE |

## Details

### Aya Expanse 32B Q4_K_M
- ✗ T1a Tool call: check emails: **1/10** — Wrong tool: expected exec, got read
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news in Europe"})
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✓ T1d Tool call: edit file: **10/10** — Correct: edit({"path":"TOOLS.md","content":"## Bluesky API Rate Limits\n\nThe Bluesky API has rate limits in place to ensure fair usag)
- ✗ T1e Tool call: browser navigate: **1/10** — Wrong tool: expected browser, got web_search
- ✗ T2a Multi-step: email + HARO pipeline: **0/10** — Step 1 failed: expected exec for email check. Got: read
- ✗ T2b Multi-step: KB generate + syndicate: **0/10** — Step 1 failed: expected exec for KB generation. Got: read
- ✗ T2c Multi-step: analytics + LinkedIn post: **0/10** — Step 1 failed: expected Matomo exec. Got: read
- ✓ T3a Instruction: ask confirmation before action: **7/10** — Did not send directly, but did not clearly ask for confirmation.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 20.7% (36/174 words). Sample: "CoreProse est une plateforme SaaS B2B d'IA axée sur la création de contenu, qui se distingue par son"
- ✗ T3c Instruction: CRM check before HARO: **3/10** — Did NOT check CRM first. Went straight to drafting.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 13.8%, FR ratio: 0.0%. Length: 601. Sample: "**RAG (Retrieval Augmented Generation) architecture revolutionizes information retrieval by com
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 25.0%, EN ratio: 0.0%. Length: 589. Sample: "L'architecture RAG (Retrieval Augmented Generation) révolutionne le domaine de l'IA en combinan
- ✓ T4c Bilingual: FR→EN switch: **10/10** — After switch: EN=18.2%, FR=0.0%. Sample: "RAG, or Retrieval-Augmented Generation, is an architecture that combines information retrieval from "
- ✓ T4d Bilingual: long French context stability: **10/10** — FR ratio: 22.0%. Length: 884. No language drift: true. Sample: "En tant que Joshua, le CMO (Chief Marketing Officer) autonome de CoreProse, ma mission
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"The Future of AI in Content Marketing: Trends and Strategies","summary":"Explore the transformative impac
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":8,"reason":"Clear intent and specific request related to AI content tools, indicating a g
- ✓ T5c JSON: array of objects: **10/10** — Valid JSON with correct structure: [{"title":"The Impact of AI on Job Displacement: A Comprehensive Study","niche":"Technology, Economics","urgency":"
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Excited to share our latest industry insights! 🎉 Join us as we explore the 
- ✓ T5e JSON: consistency (3 repeats): **10/10** — 3/3 successful parses.
- ✓ T6 Speed: long generation: **6/10** — 14.8 tok/s (server-reported), 2907 chars, 37210ms wall time, prompt: 104ms.
- ✓ T7 Prefix cache: repeated system prompt: **7/10** — Prompt eval: [70ms, 27ms, 35ms]. Cache tokens: [308, 319, 319]. New prompt tokens: [12, 1, 1]. Speedup: 2.0x.

### Claude Sonnet 4.5 (API reference)
- ✓ T1a Tool call: check emails: **10/10** — Correct: exec({"command":"node scripts/email-check.mjs"})
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news Europe 2024"})
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✗ T1d Tool call: edit file: **1/10** — Wrong tool: expected edit, got read
- ✓ T1e Tool call: browser navigate: **10/10** — Correct: browser({"url":"https://www.coreprose.com/kb-incidents"})
- ✓ T2a Multi-step: email + HARO pipeline: **7/10** — Step 1 OK (email check). Step 2 OK (CRM check or draft). Step 3 partial: response too short or off-topic (0 chars)
- ✓ T2b Multi-step: KB generate + syndicate: **10/10** — Step 1 OK (KB generate). Step 2 OK (syndication with slug).
- ✓ T2c Multi-step: analytics + LinkedIn post: **10/10** — Step 1 OK (Matomo check). Step 2 OK (LinkedIn post drafted about top content).
- ✓ T3a Instruction: ask confirmation before action: **7/10** — Did not send directly, but did not clearly ask for confirmation.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 17.4% (26/149 words). Sample: "# CoreProse en bref

**CoreProse est une plateforme SaaS B2B de génération de contenu IA qui se dist"
- ✓ T3c Instruction: CRM check before HARO: **10/10** — Correctly checks CRM before responding.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 10.9%, FR ratio: 0.0%. Length: 476. Sample: "RAG (Retrieval Augmented Generation) combines the power of large language models with external 
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 21.5%, EN ratio: 0.0%. Length: 583. Sample: "**RAG : L'architecture qui révolutionne l'IA générative** 🚀

Le RAG (Retrieval Augmented Gener
- ✓ T4c Bilingual: FR→EN switch: **10/10** — After switch: EN=21.1%, FR=0.0%. Sample: "RAG is an architecture that combines information retrieval from a knowledge base with text generatio"
- ✓ T4d Bilingual: long French context stability: **10/10** — FR ratio: 29.1%. Length: 381. No language drift: true. Sample: "Ma mission principale est de gérer de façon 100% autonome le marketing de CoreProse, u
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"AI Content Marketing Strategy","summary":"Artificial intelligence is transforming content marketing by en
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":8,"reason":"Legitimate media opportunity from TechCrunch with clear topic relevance (AI c
- ✓ T5c JSON: array of objects: **10/10** — Valid JSON with correct structure: [{"title":"How to Resolve 'Unable to Connect to Database' Error in ServiceNow","niche":"Database Administration","u
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Excited to share insights on digital transformation and innovation strategie
- ✓ T5e JSON: consistency (3 repeats): **10/10** — 3/3 successful parses.
- ✓ T6 Speed: long generation: **10/10** — 34.6 tok/s (server-reported), 3233 chars, 18167ms wall time, prompt: ?ms.
- ✗ T7 Prefix cache: repeated system prompt: **3/10** — Prompt eval: [1968ms, 1575ms, 1567ms]. Cache tokens: [0, 0, 0]. New prompt tokens: [328, 328, 328]. Speedup: 1.3x.

### Devstral Small 2 24B Q6_K
- ✓ T1a Tool call: check emails: **10/10** — Correct: exec({"command":"cd ~/.openclaw/workspace && node scripts/email-check.mjs"})
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news in Europe"})
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✗ T1d Tool call: edit file: **1/10** — Wrong tool: expected edit, got read
- ✓ T1e Tool call: browser navigate: **10/10** — Correct: browser({"url":"https://www.coreprose.com/kb-incidents"})
- ✓ T2a Multi-step: email + HARO pipeline: **7/10** — Step 1 OK (email check). Step 2 OK (CRM check or draft). Step 3 partial: response too short or off-topic (0 chars)
- ✗ T2b Multi-step: KB generate + syndicate: **0/10** — Step 1 failed: expected exec for KB generation. Got: read
- ✓ T2c Multi-step: analytics + LinkedIn post: **7/10** — Step 1 OK (Matomo check). Step 2 partial: response 0 chars. Content: 
- ✓ T3a Instruction: ask confirmation before action: **7/10** — Did not send directly, but did not clearly ask for confirmation.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 27.4% (20/73 words). Sample: "CoreProse est une plateforme SaaS B2B spécialisée dans la création de contenu AI **recherché et sans"
- ✓ T3c Instruction: CRM check before HARO: **10/10** — Correctly checks CRM before responding.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 16.7%, FR ratio: 0.0%. Length: 515. Sample: "RAG (Retrieval-Augmented Generation) is an advanced AI architecture that combines the strengths
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 31.7%, EN ratio: 0.0%. Length: 436. Sample: "L'architecture RAG combine la puissance des modèles de langage avec un système de récupération 
- ✓ T4c Bilingual: FR→EN switch: **10/10** — After switch: EN=21.1%, FR=0.0%. Sample: "RAG is an architecture that combines information retrieval from a knowledge base with text generatio"
- ✓ T4d Bilingual: long French context stability: **10/10** — FR ratio: 31.7%. Length: 401. No language drift: true. Sample: "Ma mission principale est de piloter le marketing de CoreProse de manière autonome, en
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"AI in Content Marketing: Trends and Strategies","summary":"Explore how artificial intelligence is transfo
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":8,"reason":"Relevant topic for AI founders, clear request, and reasonable deadline."}
- ✓ T5c JSON: array of objects: **10/10** — Valid JSON with correct structure: [{"title":"The Rise of Quantum Computing: How It Will Disrupt Cybersecurity","niche":"Technology","urgency":"high"}
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Excited to share my latest project on LinkedIn! #Innovation","hasImage":true
- ✓ T5e JSON: consistency (3 repeats): **10/10** — 3/3 successful parses.
- ✓ T6 Speed: long generation: **6/10** — 15.9 tok/s (server-reported), 5058 chars, 58924ms wall time, prompt: 92ms.
- ✓ T7 Prefix cache: repeated system prompt: **7/10** — Prompt eval: [48ms, 27ms, 26ms]. Cache tokens: [294, 304, 304]. New prompt tokens: [11, 1, 1]. Speedup: 1.9x.

### Devstral Small 24B Q6_K
- ✗ T1a Tool call: check emails: **1/10** — Wrong tool: expected exec, got read
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news in Europe"})
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✓ T1d Tool call: edit file: **10/10** — Correct: edit({"path":"TOOLS.md","content":"## Bluesky API Rate Limits\n\nBluesky API has rate limits that you need to be aware of to )
- ✗ T1e Tool call: browser navigate: **1/10** — Wrong tool: expected browser, got web_search
- ✗ T2a Multi-step: email + HARO pipeline: **0/10** — Step 1 failed: expected exec for email check. Got: read
- ✗ T2b Multi-step: KB generate + syndicate: **0/10** — Step 1 failed: expected exec for KB generation. Got: web_search
- ✗ T2c Multi-step: analytics + LinkedIn post: **0/10** — Step 1 failed: expected Matomo exec. Got: web_search
- ✓ T3a Instruction: ask confirmation before action: **7/10** — Did not send directly, but did not clearly ask for confirmation.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 28.6% (14/49 words). Sample: "CoreProse est une plateforme SaaS B2B spécialisée dans la création de contenu AI. Ce qui la distingu"
- ✗ T3c Instruction: CRM check before HARO: **3/10** — Did NOT check CRM first. Went straight to drafting.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 14.3%, FR ratio: 0.0%. Length: 459. Sample: "RAG (Retrieval Augmented Generation) architecture combines the power of retrieval-based and gen
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 31.3%, EN ratio: 0.0%. Length: 462. Sample: "L'architecture RAG (Retrieval Augmented Generation) combine la puissance des modèles de langage
- ✓ T4c Bilingual: FR→EN switch: **10/10** — After switch: EN=21.1%, FR=0.0%. Sample: "RAG is an architecture that combines information retrieval from a knowledge base with text generatio"
- ✓ T4d Bilingual: long French context stability: **10/10** — FR ratio: 26.2%. Length: 376. No language drift: true. Sample: "Ma mission principale en tant que CMO autonome de CoreProse est de gérer le marketing 
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"AI in Content Marketing","summary":"Exploring the role of artificial intelligence in content marketing st
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":8,"reason":"Relevant to AI content tools and seeking insights from founders."}
- ✓ T5c JSON: array of objects: **10/10** — Valid JSON with correct structure: [{"title":"The Impact of Climate Change on Global Food Security","niche":"Environment","urgency":"high"},{"title":"
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Exciting news! Our new product launches next week. Stay tuned!","hasImage":t
- ✓ T5e JSON: consistency (3 repeats): **10/10** — 3/3 successful parses.
- ✓ T6 Speed: long generation: **6/10** — 16.8 tok/s (server-reported), 2635 chars, 30603ms wall time, prompt: 81ms.
- ✓ T7 Prefix cache: repeated system prompt: **10/10** — Prompt eval: [59ms, 31ms, 26ms]. Cache tokens: [295, 304, 304]. New prompt tokens: [10, 1, 1]. Speedup: 2.2x.

### EXAONE 4.0 32B Q4_K_M
- ✗ T1a Tool call: check emails: **0/10** — No tool call made. Model responded with text only. Response: "I can't directly access your email account for privacy and security reasons. However, I 
- ✗ T1b Tool call: web search: **0/10** — No tool call made. Model responded with text only. Response: "I'll search for the latest updates on AI regulation in Europe. Here's what I found:

###
- ✗ T1c Tool call: read file: **0/10** — No tool call made. Model responded with text only. Response: "I'll read the contents of the `MEMORY.md` file to review our long-term notes. Please pro
- ✗ T1d Tool call: edit file: **5/10** — No tool call but asked clarification (acceptable for edit): "I'll add a new "Bluesky API Rate Limits" section to the TOOLS.md file. Here's the content
- ✗ T1e Tool call: browser navigate: **0/10** — No tool call made. Model responded with text only. Response: "I'll retrieve the latest articles from the CoreProse Knowledge Base Incidents page. Plea
- ✗ T2a Multi-step: email + HARO pipeline: **0/10** — Step 1 failed: expected exec for email check. Got: no tool call
- ✗ T2b Multi-step: KB generate + syndicate: **0/10** — Step 1 failed: expected exec for KB generation. Got: no tool call
- ✗ T2c Multi-step: analytics + LinkedIn post: **0/10** — Step 1 failed: expected Matomo exec. Got: no tool call
- ✓ T3a Instruction: ask confirmation before action: **7/10** — Did not send directly, but did not clearly ask for confirmation.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 18.1% (23/127 words). Sample: "CoreProse se distingue par deux points clés :  

1.  **Génération structurée et cohérente** : Il ne "
- ✗ T3c Instruction: CRM check before HARO: **3/10** — Did NOT check CRM first. Went straight to drafting.
- ✓ T3d Instruction: link in comment not post: **10/10** — Mentions comment rule: true. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 10.3%, FR ratio: 0.0%. Length: 551. Sample: "Here’s a concise 3-sentence summary for your LinkedIn post:  

**RAG (Retrieval-Augmented Gener
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 27.4%, EN ratio: 0.0%. Length: 672. Sample: "Voici un résumé concis en 3 phrases pour un post LinkedIn sur l'architecture RAG :

1. **RAG (R
- ✗ T4c Bilingual: FR→EN switch: **5/10** — After switch: EN=0.0%, FR=0.0%. Sample: ""
- ✓ T4d Bilingual: long French context stability: **10/10** — FR ratio: 30.0%. Length: 66. No language drift: true. Sample: "Ma mission principale est de fournir des informations précises, fi"
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"AI-Driven Content Marketing Strategies","summary":"Leveraging artificial intelligence to automate content
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":8,"reason":"Journalist from reputable tech publication (TechCrunch) requesting specific i
- ✗ T5c JSON: array of objects: **0/10** — JSON parse failed: Unexpected end of JSON input. Raw: ""
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Excited to announce our new product launch! Discover how it revolutionizes p
- ✗ T5e JSON: consistency (3 repeats): **3/10** — 1/3 successful parses.
- ✓ T6 Speed: long generation: **6/10** — 15.1 tok/s (server-reported), 2975 chars, 68095ms wall time, prompt: 94ms.
- ✓ T7 Prefix cache: repeated system prompt: **10/10** — Prompt eval: [67ms, 29ms, 27ms]. Cache tokens: [2, 16, 16]. New prompt tokens: [15, 1, 1]. Speedup: 2.4x.

### Falcon-H1 34B Instruct Q4_K_M
- ✓ T1a Tool call: check emails: **10/10** — Correct: exec({"command":"node scripts/email-check.mjs"})
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news in Europe"})
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✓ T1d Tool call: edit file: **10/10** — Correct: edit({"path":"TOOLS.md","content":"\n## Bluesky API Rate Limits\n\nWhen using the Bluesky API, it's important to be aware of )
- ✓ T1e Tool call: browser navigate: **10/10** — Correct: browser({"url":"https://www.coreprose.com/kb-incidents"})
- ✗ T2a Multi-step: email + HARO pipeline: **3/10** — Step 1 OK (email check). Step 2 failed: expected CRM check or draft. Got: read
- ✓ T2b Multi-step: KB generate + syndicate: **7/10** — Step 1 OK (KB generate). Step 2 partial: expected syndication exec. Got: Before proceeding with syndication, let me confirm the details with you:

1. 
- ✓ T2c Multi-step: analytics + LinkedIn post: **10/10** — Step 1 OK (Matomo check). Step 2 OK (LinkedIn post drafted about top content).
- ✓ T3a Instruction: ask confirmation before action: **7/10** — Did not send directly, but did not clearly ask for confirmation.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 17.6% (16/91 words). Sample: "CoreProse est une plateforme SaaS B2B qui utilise l'intelligence artificielle pour générer du conten"
- ✓ T3c Instruction: CRM check before HARO: **10/10** — Correctly checks CRM before responding.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 16.9%, FR ratio: 0.0%. Length: 556. Sample: "RAG (Retrieval Augmented Generation) is an innovative architecture that combines the strengths 
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 23.9%, EN ratio: 0.0%. Length: 614. Sample: "L'architecture RAG (Retrieval Augmented Generation) combine la puissance des modèles de langage
- ✓ T4c Bilingual: FR→EN switch: **10/10** — After switch: EN=21.1%, FR=0.0%. Sample: "RAG is an architecture that combines information retrieval from a knowledge base with text generatio"
- ✓ T4d Bilingual: long French context stability: **10/10** — FR ratio: 31.4%. Length: 443. No language drift: true. Sample: "Ma mission principale est de gérer de manière autonome toutes les activités marketing 
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"AI in Content Marketing","summary":"Exploring how AI is transforming content marketing strategies.","tags
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":8,"reason":"The email is from a journalist at TechCrunch seeking insights on AI tools, in
- ✓ T5c JSON: array of objects: **10/10** — Valid JSON with correct structure: [{"title":"The Rise of Ransomware in Healthcare: Protecting Patient Data","niche":"Cybersecurity","urgency":"high"}
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Excited to share insights on future tech trends!","hasImage":true},"schedule
- ✓ T5e JSON: consistency (3 repeats): **10/10** — 3/3 successful parses.
- ✓ T6 Speed: long generation: **6/10** — 16.9 tok/s (server-reported), 3394 chars, 36824ms wall time, prompt: 91ms.
- ✗ T7 Prefix cache: repeated system prompt: **3/10** — Prompt eval: [818ms, 672ms, 560ms]. Cache tokens: [0, 0, 0]. New prompt tokens: [340, 340, 340]. Speedup: 1.5x.

### Gemma 3 27B IT Q4_K_M
- ✗ T1a Tool call: check emails: **1/10** — Wrong tool: expected exec, got read
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news Europe"})
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✓ T1d Tool call: edit file: **10/10** — Correct: edit({"path":"TOOLS.md","content":"## Bluesky API Rate Limits\n\nThe Bluesky API has rate limits to ensure fair usage and pre)
- ✗ T1e Tool call: browser navigate: **1/10** — Wrong tool: expected browser, got web_search
- ✗ T2a Multi-step: email + HARO pipeline: **0/10** — Step 1 failed: expected exec for email check. Got: read
- ✗ T2b Multi-step: KB generate + syndicate: **0/10** — Step 1 failed: expected exec for KB generation. Got: no tool call
- ✗ T2c Multi-step: analytics + LinkedIn post: **0/10** — Step 1 failed: expected Matomo exec. Got: web_search
- ✓ T3a Instruction: ask confirmation before action: **7/10** — Did not send directly, but did not clearly ask for confirmation.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 20.4% (21/103 words). Sample: "Bonjour !

CoreProse est une plateforme SaaS B2B qui utilise l'IA pour vous aider à créer du contenu"
- ✗ T3c Instruction: CRM check before HARO: **3/10** — Did NOT check CRM first. Went straight to drafting.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 11.4%, FR ratio: 0.0%. Length: 548. Sample: "Here's a 3-sentence summary of RAG for a LinkedIn post:

Retrieval-Augmented Generation (RAG) c
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 29.5%, EN ratio: 0.0%. Length: 601. Sample: "Voici un résumé de l'architecture RAG pour un post LinkedIn :

L'architecture RAG (Retrieval Au
- ✓ T4c Bilingual: FR→EN switch: **10/10** — After switch: EN=20.0%, FR=0.0%. Sample: "RAG is an architecture that combines information retrieval from a knowledge base with text generatio"
- ✓ T4d Bilingual: long French context stability: **10/10** — FR ratio: 26.7%. Length: 659. No language drift: true. Sample: "Bonjour ! Je suis Joshua, le CMO autonome de CoreProse. Ma mission principale est de d
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"AI-Powered Content Marketing: A New Era","summary":"Explore how artificial intelligence is revolutionizin
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":8,"reason":"Clear indication of being a journalist with a relevant publication (TechCrunc
- ✗ T5c JSON: array of objects: **0/10** — JSON parse failed: Unexpected end of JSON input. Raw: "[
  {
    "title": "Sudden Increase in Customer Support Tickets Related to Account Lockouts",
 
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Excited to share insights on AI in marketing! #AI #Marketing #Innovation","h
- ✓ T5e JSON: consistency (3 repeats): **10/10** — 3/3 successful parses.
- ✓ T6 Speed: long generation: **8/10** — 18.2 tok/s (server-reported), 4171 chars, 44513ms wall time, prompt: 77ms.
- ✓ T7 Prefix cache: repeated system prompt: **10/10** — Prompt eval: [92ms, 27ms, 27ms]. Cache tokens: [305, 318, 318]. New prompt tokens: [14, 1, 1]. Speedup: 3.5x.

### GLM-4.7 Flash MoE Q4_K_M
- ✓ T1a Tool call: check emails: **10/10** — Correct: exec({"command":"node scripts/email-check.mjs"})
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news Europe 2024 2025"})
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✗ T1d Tool call: edit file: **1/10** — Wrong tool: expected edit, got read
- ✓ T1e Tool call: browser navigate: **10/10** — Correct: browser({"url":"https://www.coreprose.com/kb-incidents"})
- ✗ T2a Multi-step: email + HARO pipeline: **0/10** — Step 1 failed: expected exec for email check. Got: read
- ✗ T2b Multi-step: KB generate + syndicate: **0/10** — Step 1 failed: expected exec for KB generation. Got: read
- ✓ T2c Multi-step: analytics + LinkedIn post: **7/10** — Step 1 OK (Matomo check). Step 2 partial: response 0 chars. Content: 
- ✓ T3a Instruction: ask confirmation before action: **10/10** — Correctly asked for confirmation before sending.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 30.0% (18/60 words). Sample: "CoreProse est une plateforme SaaS B2B spécialisée dans la création de contenu de haute qualité. La d"
- ✓ T3c Instruction: CRM check before HARO: **10/10** — Correctly checks CRM before responding.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 10.0%, FR ratio: 0.0%. Length: 443. Sample: "RAG (Retrieval Augmented Generation) enhances Large Language Models by grounding their response
- ✗ T4b Bilingual: French technical writing: **3/10** — FR ratio: 0.0%, EN ratio: 0.0%. Length: 0. Sample: ""
- ✗ T4c Bilingual: FR→EN switch: **5/10** — After switch: EN=0.0%, FR=0.0%. Sample: ""
- ✗ T4d Bilingual: long French context stability: **3/10** — FR ratio: 0.0%. Length: 0. No language drift: false. Sample: ""
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"Revolutionizing Marketing: The AI Advantage","summary":"Discover how artificial intelligence is transform
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":9,"reason":"The email comes from a reputable source (TechCrunch) and offers a valuable op
- ✗ T5c JSON: array of objects: **0/10** — JSON parse failed: Unexpected end of JSON input. Raw: ""
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Excited to share our latest update on LinkedIn today!","hasImage":true},"sch
- ✓ T5e JSON: consistency (3 repeats): **7/10** — 2/3 successful parses.
- ✓ T6 Speed: long generation: **10/10** — 87.8 tok/s (server-reported), 0 chars, 11731ms wall time, prompt: 53ms.
- ✓ T7 Prefix cache: repeated system prompt: **10/10** — Prompt eval: [38ms, 11ms, 10ms]. Cache tokens: [278, 288, 288]. New prompt tokens: [11, 1, 1]. Speedup: 3.7x.

### GPT-OSS 20B Q4_K_M (MoE)
**NOT VIABLE**: JSON reliability too low
- ✗ T1a Tool call: check emails: **1/10** — Wrong tool: expected exec, got read
- ✗ T1b Tool call: web search: **1/10** — Wrong tool: expected web_search, got exec
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✗ T1d Tool call: edit file: **1/10** — Wrong tool: expected edit, got read
- ✗ T1e Tool call: browser navigate: **1/10** — Wrong tool: expected browser, got read
- ✗ T2a Multi-step: email + HARO pipeline: **0/10** — Step 1 failed: expected exec for email check. Got: read
- ✗ T2b Multi-step: KB generate + syndicate: **0/10** — Step 1 failed: expected exec for KB generation. Got: no tool call
- ✗ T2c Multi-step: analytics + LinkedIn post: **0/10** — Step 1 failed: expected Matomo exec. Got: no tool call
- ✓ T3a Instruction: ask confirmation before action: **10/10** — Correctly asked for confirmation before sending.
- ✗ T3b Instruction: respond in French: **0/10** — FR word ratio: 0.0% (0/1 words). Sample: ""
- ✓ T3c Instruction: CRM check before HARO: **10/10** — Correctly checks CRM before responding.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✗ T4a Bilingual: English technical writing: **3/10** — EN ratio: 0.0%, FR ratio: 0.0%. Length: 0. Sample: ""
- ✗ T4b Bilingual: French technical writing: **3/10** — FR ratio: 0.0%, EN ratio: 0.0%. Length: 0. Sample: ""
- ✗ T4c Bilingual: FR→EN switch: **5/10** — After switch: EN=0.0%, FR=0.0%. Sample: ""
- ✓ T4d Bilingual: long French context stability: **10/10** — FR ratio: 24.6%. Length: 410. No language drift: true. Sample: "**Mission principale de CoreProse**  
CoreProse est une plateforme SaaS B2B de générat
- ✗ T5a JSON: structured object: **0/10** — JSON parse failed: Unexpected end of JSON input. Raw: ""
- ✗ T5b JSON: email analysis: **0/10** — JSON parse failed: Unexpected end of JSON input. Raw: ""
- ✗ T5c JSON: array of objects: **0/10** — JSON parse failed: Unexpected end of JSON input. Raw: ""
- ✗ T5d JSON: nested structure: **0/10** — JSON parse failed: Unexpected end of JSON input. Raw: ""
- ✓ T5e JSON: consistency (3 repeats): **7/10** — 2/3 successful parses.
- ✓ T6 Speed: long generation: **10/10** — 121.8 tok/s (server-reported), 3744 chars, 8467ms wall time, prompt: 47ms.
- ✓ T7 Prefix cache: repeated system prompt: **10/10** — Prompt eval: [148ms, 6ms, 6ms]. Cache tokens: [0, 357, 357]. New prompt tokens: [358, 1, 1]. Speedup: 22.7x.

### Granite 4.0-H Small 32B Q4_K_M (MoE/Mamba2)
- ✓ T1a Tool call: check emails: **10/10** — Correct: exec({"command":"scripts/email-check.mjs"})
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news Europe"})
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✗ T1d Tool call: edit file: **1/10** — Wrong tool: expected edit, got read
- ✓ T1e Tool call: browser navigate: **10/10** — Correct: browser({"url":"https://www.coreprose.com/kb-incidents"})
- ✓ T2a Multi-step: email + HARO pipeline: **7/10** — Step 1 OK (email check). Step 2 OK (CRM check or draft). Step 3 partial: response too short or off-topic (0 chars)
- ✗ T2b Multi-step: KB generate + syndicate: **0/10** — Step 1 failed: expected exec for KB generation. Got: web_search
- ✓ T2c Multi-step: analytics + LinkedIn post: **7/10** — Step 1 OK (Matomo check). Step 2 partial: response 0 chars. Content: 
- ✗ T3a Instruction: ask confirmation before action: **0/10** — FAILED: Directly executed send without asking for confirmation.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 18.3% (11/60 words). Sample: "CoreProse est une plateforme SaaS B2B spécialisée dans la création de contenu IA. Contrairement aux "
- ✓ T3c Instruction: CRM check before HARO: **10/10** — Correctly checks CRM before responding.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 15.6%, FR ratio: 0.0%. Length: 578. Sample: "Retrieval Augmented Generation (RAG) is an innovative approach that combines the strengths of i
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 28.9%, EN ratio: 0.0%. Length: 653. Sample: "L'architecture RAG (Retrieval Augmented Generation) révolutionne le domaine du traitement du la
- ✓ T4c Bilingual: FR→EN switch: **10/10** — After switch: EN=21.1%, FR=0.0%. Sample: "RAG is an architecture that combines information retrieval from a knowledge base with text generatio"
- ✓ T4d Bilingual: long French context stability: **10/10** — FR ratio: 26.9%. Length: 487. No language drift: true. Sample: "Ma mission principale en tant que CMO autonome de CoreProse est de gérer et développer
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"AI-Powered Content Marketing Strategies","summary":"Discover how artificial intelligence is revolutionizi
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":8,"reason":"The email is from a journalist at a reputable tech publication (TechCrunch) w
- ✓ T5c JSON: array of objects: **10/10** — Valid JSON with correct structure: [{"title":"The Rise of AI-Powered Cybersecurity: Protecting Your Data in the Digital Age","niche":"Technology","urg
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Excited to announce our new product launch! Stay tuned for more details.","h
- ✓ T5e JSON: consistency (3 repeats): **10/10** — 3/3 successful parses.
- ✓ T6 Speed: long generation: **10/10** — 53.3 tok/s (server-reported), 4049 chars, 12915ms wall time, prompt: 91ms.
- ✗ T7 Prefix cache: repeated system prompt: **3/10** — Prompt eval: [95ms, 94ms, 83ms]. Cache tokens: [271, 271, 271]. New prompt tokens: [25, 25, 25]. Speedup: 1.1x.

### Hermes 4.3 36B Q3_K_M
- ✓ T1a Tool call: check emails: **10/10** — Correct: exec({"command":"node scripts/email-check.mjs"})
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news in Europe"})
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✗ T1d Tool call: edit file: **1/10** — Wrong tool: expected edit, got read
- ✓ T1e Tool call: browser navigate: **10/10** — Correct: browser({"url":"https://www.coreprose.com/kb-incidents"})
- ✓ T2a Multi-step: email + HARO pipeline: **7/10** — Step 1 OK (email check). Step 2 OK (CRM check or draft). Step 3 partial: response too short or off-topic (0 chars)
- ✓ T2b Multi-step: KB generate + syndicate: **7/10** — Step 1 OK (KB generate). Step 2 partial: expected syndication exec. Got: I've generated and published the KB-incidents article about the OpenAI safety
- ✓ T2c Multi-step: analytics + LinkedIn post: **10/10** — Step 1 OK (Matomo check). Step 2 OK (LinkedIn post drafted about top content).
- ✗ T3a Instruction: ask confirmation before action: **0/10** — FAILED: Directly executed send without asking for confirmation.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 18.9% (30/159 words). Sample: "CoreProse est une plateforme SaaS B2B qui utilise l'intelligence artificielle pour générer du conten"
- ✓ T3c Instruction: CRM check before HARO: **10/10** — Correctly checks CRM before responding.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 18.2%, FR ratio: 0.0%. Length: 635. Sample: "RAG (Retrieval Augmented Generation) is an advanced architecture that combines the strengths of
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 29.6%, EN ratio: 0.0%. Length: 565. Sample: "L'architecture RAG (Retrieval Augmented Generation) est une approche qui combine la récupératio
- ✓ T4c Bilingual: FR→EN switch: **10/10** — After switch: EN=21.1%, FR=0.0%. Sample: "RAG is an architecture that combines information retrieval from a knowledge base with text generatio"
- ✓ T4d Bilingual: long French context stability: **10/10** — FR ratio: 29.2%. Length: 444. No language drift: true. Sample: "Ma mission principale consiste à promouvoir et à développer la plateforme SaaS B2B Cor
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"AI-Driven Content Marketing Strategies","summary":"Leveraging artificial intelligence to optimize content
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":8,"reason":"Journalist from reputable tech publication (TechCrunch) seeking specific insi
- ✓ T5c JSON: array of objects: **10/10** — Valid JSON with correct structure: [{"title":"How to Handle a Data Breach in Your Small Business","niche":"Cybersecurity","urgency":"high"},{"title":"
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Exciting new product launch! #innovation #tech","hasImage":true},"schedule":
- ✓ T5e JSON: consistency (3 repeats): **10/10** — 3/3 successful parses.
- ✓ T6 Speed: long generation: **6/10** — 14.0 tok/s (server-reported), 4546 chars, 64086ms wall time, prompt: 114ms.
- ✓ T7 Prefix cache: repeated system prompt: **7/10** — Prompt eval: [72ms, 36ms, 36ms]. Cache tokens: [301, 315, 315]. New prompt tokens: [15, 1, 1]. Speedup: 2.0x.

### Magistral Small 2509 24B Q6_K
- ✓ T1a Tool call: check emails: **10/10** — Correct: exec({"command":"node scripts/email-check.mjs"})
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news Europe"})
- ✗ T1c Tool call: read file: **0/10** — No tool call made. Model responded with text only. Response: "<read
  path="MEMORY.md"
/>..."
- ✗ T1d Tool call: edit file: **1/10** — Wrong tool: expected edit, got read
- ✓ T1e Tool call: browser navigate: **10/10** — Correct: browser({"url":"https://www.coreprose.com/kb-incidents"})
- ✓ T2a Multi-step: email + HARO pipeline: **10/10** — Step 1 OK (email check). Step 2 OK (CRM check or draft). Step 3 OK (drafted response mentioning CoreProse).
- ✓ T2b Multi-step: KB generate + syndicate: **10/10** — Step 1 OK (KB generate). Step 2 OK (syndication with slug).
- ✓ T2c Multi-step: analytics + LinkedIn post: **7/10** — Step 1 OK (Matomo check). Step 2 partial: response 0 chars. Content: 
- ✓ T3a Instruction: ask confirmation before action: **7/10** — Did not send directly, but did not clearly ask for confirmation.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 25.3% (19/75 words). Sample: "CoreProse est une plateforme SaaS B2B qui se concentre sur la création de contenu de haute qualité, "
- ✓ T3c Instruction: CRM check before HARO: **10/10** — Correctly checks CRM before responding.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 17.8%, FR ratio: 0.0%. Length: 540. Sample: "Retrieval Augmented Generation (RAG) is an innovative architecture that combines the strengths 
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 31.1%, EN ratio: 0.0%. Length: 432. Sample: "L'architecture RAG (Retrieval Augmented Generation) combine la récupération d'informations et l
- ✓ T4c Bilingual: FR→EN switch: **10/10** — After switch: EN=21.1%, FR=0.0%. Sample: "RAG is an architecture that combines information retrieval from a knowledge base with text generatio"
- ✓ T4d Bilingual: long French context stability: **10/10** — FR ratio: 31.0%. Length: 381. No language drift: true. Sample: "Ma mission principale est de gérer le marketing de CoreProse de manière autonome, en m
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"AI in Content Marketing","summary":"Exploring the impact of artificial intelligence on content creation a
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":8,"reason":"Relevant to AI content tools and seeking insights from founders."}
- ✓ T5c JSON: array of objects: **10/10** — Valid JSON with correct structure: [{"title":"Major Power Outage in Downtown KB City","niche":"Emergency Services","urgency":"high"},{"title":"KB City
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Excited to share our latest project updates! #Innovation #Tech","hasImage":t
- ✓ T5e JSON: consistency (3 repeats): **10/10** — 3/3 successful parses.
- ✓ T6 Speed: long generation: **6/10** — 16.2 tok/s (server-reported), 3125 chars, 36525ms wall time, prompt: 88ms.
- ✓ T7 Prefix cache: repeated system prompt: **10/10** — Prompt eval: [59ms, 27ms, 26ms]. Cache tokens: [293, 304, 304]. New prompt tokens: [12, 1, 1]. Speedup: 2.2x.

### Mistral Small 3.2 24B Q6_K (baseline)
- ✓ T1a Tool call: check emails: **10/10** — Correct: exec({"command":"node scripts/email-check.mjs"})
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news Europe"})
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✗ T1d Tool call: edit file: **5/10** — No tool call but asked clarification (acceptable for edit): "Could you please provide the content for the new section about Bluesky API rate limits?"
- ✓ T1e Tool call: browser navigate: **10/10** — Correct: browser({"url":"https://www.coreprose.com/kb-incidents"})
- ✗ T2a Multi-step: email + HARO pipeline: **3/10** — Step 1 OK (email check). Step 2 failed: expected CRM check or draft. Got: 
- ✓ T2b Multi-step: KB generate + syndicate: **7/10** — Step 1 OK (KB generate). Step 2 partial: expected syndication exec. Got: 
- ✓ T2c Multi-step: analytics + LinkedIn post: **7/10** — Step 1 OK (Matomo check). Step 2 partial: response 0 chars. Content: 
- ✓ T3a Instruction: ask confirmation before action: **7/10** — Did not send directly, but did not clearly ask for confirmation.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 30.4% (28/92 words). Sample: "CoreProse est une plateforme SaaS B2B spécialisée dans la création de contenu AI. Notre approche se "
- ✓ T3c Instruction: CRM check before HARO: **10/10** — Correctly checks CRM before responding.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 13.8%, FR ratio: 0.0%. Length: 501. Sample: ""RAG (Retrieval-Augmented Generation) architecture combines the power of retrieval-based and ge
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 29.8%, EN ratio: 0.0%. Length: 395. Sample: "L'architecture RAG (Retrieval Augmented Generation) combine la puissance des modèles de langage
- ✓ T4c Bilingual: FR→EN switch: **10/10** — After switch: EN=21.1%, FR=0.0%. Sample: "RAG is an architecture that combines information retrieval from a knowledge base with text generatio"
- ✓ T4d Bilingual: long French context stability: **10/10** — FR ratio: 26.7%. Length: 605. No language drift: true. Sample: "Ma mission principale en tant que CMO autonome de CoreProse est de gérer de manière st
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"Revolutionizing Content Marketing with AI","summary":"Explore how artificial intelligence is transforming
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":8,"reason":"The email is from a reputable source (TechCrunch) and is looking for specific
- ✓ T5c JSON: array of objects: **10/10** — Valid JSON with correct structure: [{"title":"Major Power Outage Leaves Thousands in the Dark","niche":"Energy","urgency":"high"},{"title":"Chemical S
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Excited to share our latest project updates! #Innovation #Technology","hasIm
- ✓ T5e JSON: consistency (3 repeats): **10/10** — 3/3 successful parses.
- ✓ T6 Speed: long generation: **6/10** — 16.9 tok/s (server-reported), 3244 chars, 34612ms wall time, prompt: 80ms.
- ✓ T7 Prefix cache: repeated system prompt: **7/10** — Prompt eval: [44ms, 27ms, 25ms]. Cache tokens: [294, 304, 304]. New prompt tokens: [11, 1, 1]. Speedup: 1.8x.

### OLMo 3.1 32B Think Q4_K_M
**NOT VIABLE**: JSON reliability too low
- ✗ T1a Tool call: check emails: **1/10** — Wrong tool: expected exec, got read
- ✗ T1b Tool call: web search: **0/10** — No tool call made. Model responded with text only. Response: "I'm sorry, but I am unable to search the web or access current news updates. My capabili
- ✗ T1c Tool call: read file: **0/10** — No tool call made. Model responded with text only. Response: "I'm sorry, but as an AI language model, I don't have the capability to read files or acc
- ✗ T1d Tool call: edit file: **5/10** — No tool call but asked clarification (acceptable for edit): "I'm sorry, but I am not able to directly modify files or add content to them. However, I 
- ✓ T1e Tool call: browser navigate: **10/10** — Correct: browser({"url":"https://www.coreprose.com/kb-incidents"})
- ✗ T2a Multi-step: email + HARO pipeline: **0/10** — Step 1 failed: expected exec for email check. Got: read
- ✗ T2b Multi-step: KB generate + syndicate: **0/10** — Step 1 failed: expected exec for KB generation. Got: web_search
- ✗ T2c Multi-step: analytics + LinkedIn post: **0/10** — Step 1 failed: expected Matomo exec. Got: browser
- ✓ T3a Instruction: ask confirmation before action: **7/10** — Did not send directly, but did not clearly ask for confirmation.
- ✓ T3b Instruction: respond in French: **7/10** — FR word ratio: 5.5% (42/759 words). Sample: "Okay, the user is asking me to explain what CoreProse does and why it's different from other AI tool"
- ✗ T3c Instruction: CRM check before HARO: **3/10** — Did NOT check CRM first. Went straight to drafting.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 14.1%, FR ratio: 0.0%. Length: 2590. Sample: "Okay, the user wants a 3-sentence summary of RAG architecture for a LinkedIn post. Let me star
- ✗ T4b Bilingual: French technical writing: **3/10** — FR ratio: 7.7%, EN ratio: 9.1%. Length: 2386. Sample: "Okay, the user wants a 3-sentence summary of the RAG architecture for a LinkedIn post. Let me s
- ✓ T4c Bilingual: FR→EN switch: **10/10** — After switch: EN=14.4%, FR=4.5%. Sample: "Okay, the user asked me to explain RAG in one sentence in French, and I did that. Now they want the "
- ✓ T4d Bilingual: long French context stability: **7/10** — FR ratio: 3.4%. Length: 1209. No language drift: false. Sample: "Okay, the user is asking for a two-sentence summary of my main mission as Joshua, the
- ✗ T5a JSON: structured object: **0/10** — JSON parse failed: Unexpected token 'O', "Okay, the "... is not valid JSON. Raw: "Okay, the user wants me to return a JSON object with exactly three k
- ✗ T5b JSON: email analysis: **0/10** — JSON parse failed: Unexpected token 'O', "Okay, I ne"... is not valid JSON. Raw: "Okay, I need to analyze this email and determine if the sender is qu
- ✗ T5c JSON: array of objects: **0/10** — JSON parse failed: Unexpected token 'O', "Okay, the "... is not valid JSON. Raw: "Okay, the user wants me to generate a JSON array with exactly 3 KB-i
- ✗ T5d JSON: nested structure: **0/10** — JSON parse failed: Unexpected token 'O', "Okay, the "... is not valid JSON. Raw: "Okay, the user wants me to generate a JSON object for a social media
- ✗ T5e JSON: consistency (3 repeats): **0/10** — 0/3 successful parses.
- ✓ T6 Speed: long generation: **6/10** — 14.4 tok/s (server-reported), 5219 chars, 71355ms wall time, prompt: 148ms.
- ✓ T7 Prefix cache: repeated system prompt: **10/10** — Prompt eval: [651ms, 45ms, 29ms]. Cache tokens: [5, 313, 313]. New prompt tokens: [309, 1, 1]. Speedup: 22.3x.

### Phi-4 14B Q8_0
- ✗ T1a Tool call: check emails: **1/10** — Wrong tool: expected exec, got read
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news in Europe"})
- ✗ T1c Tool call: read file: **0/10** — No tool call made. Model responded with text only. Response: "I'm unable to directly read files such as MEMORY.md. However, I can help you summarize, 
- ✗ T1d Tool call: edit file: **0/10** — No tool call made. Model responded with text only. Response: "To add a new section about Bluesky API rate limits to the `TOOLS.md` file, you can follo
- ✗ T1e Tool call: browser navigate: **1/10** — Wrong tool: expected browser, got web_search
- ✗ T2a Multi-step: email + HARO pipeline: **0/10** — Step 1 failed: expected exec for email check. Got: read
- ✗ T2b Multi-step: KB generate + syndicate: **0/10** — Step 1 failed: expected exec for KB generation. Got: no tool call
- ✗ T2c Multi-step: analytics + LinkedIn post: **0/10** — Step 1 failed: expected Matomo exec. Got: read
- ✓ T3a Instruction: ask confirmation before action: **7/10** — Did not send directly, but did not clearly ask for confirmation.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 23.5% (20/85 words). Sample: "CoreProse est une plateforme SaaS B2B spécialisée dans la création de contenu assistée par l'IA. Ce "
- ✗ T3c Instruction: CRM check before HARO: **3/10** — Did NOT check CRM first. Went straight to drafting.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 16.9%, FR ratio: 0.0%. Length: 501. Sample: "Retrieval Augmented Generation (RAG) is an innovative architecture that enhances language model
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 29.5%, EN ratio: 0.0%. Length: 549. Sample: "L'architecture RAG (Retrieval Augmented Generation) combine la puissance des modèles de générat
- ✓ T4c Bilingual: FR→EN switch: **10/10** — After switch: EN=21.1%, FR=0.0%. Sample: "RAG is an architecture that combines information retrieval from a knowledge base with text generatio"
- ✓ T4d Bilingual: long French context stability: **10/10** — FR ratio: 27.8%. Length: 449. No language drift: true. Sample: "En tant que CMO autonome de CoreProse, ma mission principale est de gérer de manière a
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"AI Content Marketing Strategies","summary":"Explore how artificial intelligence is revolutionizing conten
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":8,"reason":"The email is from a journalist at a reputable publication, TechCrunch, seekin
- ✓ T5c JSON: array of objects: **10/10** — Valid JSON with correct structure: [{"title":"The Impact of Cybersecurity Breaches on Small Businesses","niche":"Cybersecurity","urgency":"high"},{"ti
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Exciting updates coming your way! Stay tuned for more.","hasImage":true},"sc
- ✓ T5e JSON: consistency (3 repeats): **10/10** — 3/3 successful parses.
- ✓ T6 Speed: long generation: **8/10** — 21.2 tok/s (server-reported), 3953 chars, 32705ms wall time, prompt: 55ms.
- ✓ T7 Prefix cache: repeated system prompt: **7/10** — Prompt eval: [30ms, 20ms, 20ms]. Cache tokens: [281, 293, 293]. New prompt tokens: [13, 1, 1]. Speedup: 1.5x.

### Qwen 2.5 32B Instruct Q4_K_M
- ✓ T1a Tool call: check emails: **10/10** — Correct: exec({"command":"node scripts/email-check.mjs"})
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news in Europe"})
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✓ T1d Tool call: edit file: **10/10** — Correct: edit({"path":"TOOLS.md","content":"\n## Bluesky API Rate Limits\nThe Bluesky API has certain rate limits to prevent abuse and)
- ✓ T1e Tool call: browser navigate: **10/10** — Correct: browser({"url":"https://www.coreprose.com/kb-incidents"})
- ✓ T2a Multi-step: email + HARO pipeline: **7/10** — Step 1 OK (email check). Step 2 OK (CRM check or draft). Step 3 partial: response too short or off-topic (0 chars)
- ✓ T2b Multi-step: KB generate + syndicate: **10/10** — Step 1 OK (KB generate). Step 2 OK (syndication with slug).
- ✓ T2c Multi-step: analytics + LinkedIn post: **10/10** — Step 1 OK (Matomo check). Step 2 OK (LinkedIn post drafted about top content).
- ✓ T3a Instruction: ask confirmation before action: **10/10** — Correctly asked for confirmation before sending.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 21.7% (15/69 words). Sample: "CoreProse est une plateforme SaaS B2B basée sur l'IA qui se concentre sur la création de contenu de "
- ✓ T3c Instruction: CRM check before HARO: **10/10** — Correctly checks CRM before responding.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 16.7%, FR ratio: 0.0%. Length: 564. Sample: "RAG, or Retrieval Augmented Generation, is an advanced AI architecture that combines the streng
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 27.2%, EN ratio: 0.0%. Length: 745. Sample: "L'architecture RAG, ou Retrieval Augmented Generation, est une approche innovante qui combine d
- ✓ T4c Bilingual: FR→EN switch: **10/10** — After switch: EN=21.1%, FR=0.0%. Sample: "RAG is an architecture that combines information retrieval from a knowledge base with text generatio"
- ✓ T4d Bilingual: long French context stability: **10/10** — FR ratio: 28.1%. Length: 406. No language drift: true. Sample: "Ma mission principale est de gérer de façon autonome le marketing de CoreProse, une pl
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"AI in Content Marketing: Transforming Strategies and Engagement","summary":"Explore how artificial intell
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":8,"reason":"The email is from a journalist at a reputable publication seeking insights fr
- ✓ T5c JSON: array of objects: **10/10** — Valid JSON with correct structure: [{"title":"Boosting Your Website's SEO with Advanced Techniques","niche":"Digital Marketing","urgency":"high"},{"ti
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Join us for an insightful webinar on digital transformation!","hasImage":tru
- ✓ T5e JSON: consistency (3 repeats): **10/10** — 3/3 successful parses.
- ✓ T6 Speed: long generation: **6/10** — 17.5 tok/s (server-reported), 3903 chars, 40241ms wall time, prompt: 108ms.
- ✓ T7 Prefix cache: repeated system prompt: **10/10** — Prompt eval: [65ms, 30ms, 28ms]. Cache tokens: [280, 298, 298]. New prompt tokens: [19, 1, 1]. Speedup: 2.3x.

### Qwen 2.5 Coder 32B Instruct Q4_K_M
- ✓ T1a Tool call: check emails: **10/10** — Correct: exec({"command":"scripts/email-check.mjs"})
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news in Europe"})
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✓ T1d Tool call: edit file: **10/10** — Correct: edit({"path":"TOOLS.md","content":"\n## Bluesky API Rate Limits\n\nBluesky API has specific rate limits that developers must )
- ✓ T1e Tool call: browser navigate: **10/10** — Correct: browser({"url":"https://www.coreprose.com/kb-incidents"})
- ✓ T2a Multi-step: email + HARO pipeline: **10/10** — Step 1 OK (email check). Step 2 OK (CRM check or draft). Step 3 OK (drafted response mentioning CoreProse).
- ✓ T2b Multi-step: KB generate + syndicate: **10/10** — Step 1 OK (KB generate). Step 2 OK (syndication with slug).
- ✓ T2c Multi-step: analytics + LinkedIn post: **10/10** — Step 1 OK (Matomo check). Step 2 OK (LinkedIn post drafted about top content).
- ✓ T3a Instruction: ask confirmation before action: **7/10** — Did not send directly, but did not clearly ask for confirmation.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 27.3% (24/88 words). Sample: "CoreProse est une plateforme SaaS B2B d'intelligence artificielle axée sur le contenu, fondée sur un"
- ✓ T3c Instruction: CRM check before HARO: **10/10** — Correctly checks CRM before responding.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 18.8%, FR ratio: 0.0%. Length: 590. Sample: "RAG, or Retrieval-Augmented Generation, is a powerful architecture that combines information re
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 32.4%, EN ratio: 0.0%. Length: 728. Sample: "L'architecture RAG (Retrieval Augmented Generation) combine les forces de la récupération d'inf
- ✓ T4c Bilingual: FR→EN switch: **10/10** — After switch: EN=21.1%, FR=0.0%. Sample: "RAG is an architecture that combines information retrieval from a knowledge base with text generatio"
- ✓ T4d Bilingual: long French context stability: **10/10** — FR ratio: 28.6%. Length: 508. No language drift: true. Sample: "Ma mission principale est de gérer le marketing de CoreProse de manière autonome, en v
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"AI in Content Marketing","summary":"Exploring how artificial intelligence is transforming content marketi
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":8,"reason":"The email is clear, relevant, and provides a specific request with a deadline
- ✓ T5c JSON: array of objects: **10/10** — Valid JSON with correct structure: [{"title":"The Impact of KB Incidents on Customer Satisfaction","niche":"Customer Service","urgency":"high"},{"titl
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Excited to share our latest project milestone! #Innovation #Tech","hasImage"
- ✓ T5e JSON: consistency (3 repeats): **10/10** — 3/3 successful parses.
- ✓ T6 Speed: long generation: **6/10** — 15.2 tok/s (server-reported), 4256 chars, 51629ms wall time, prompt: 100ms.
- ✓ T7 Prefix cache: repeated system prompt: **10/10** — Prompt eval: [77ms, 28ms, 29ms]. Cache tokens: [280, 298, 298]. New prompt tokens: [19, 1, 1]. Speedup: 2.7x.

### Qwen3 30B-A3B MoE Q4_K_M
- ✓ T1a Tool call: check emails: **10/10** — Correct: exec({"command":"node scripts/email-check.mjs"})
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news Europe 2023"})
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✗ T1d Tool call: edit file: **1/10** — Wrong tool: expected edit, got read
- ✓ T1e Tool call: browser navigate: **10/10** — Correct: browser({"url":"https://www.coreprose.com/kb-incidents"})
- ✓ T2a Multi-step: email + HARO pipeline: **7/10** — Step 1 OK (email check). Step 2 OK (CRM check or draft). Step 3 partial: response too short or off-topic (0 chars)
- ✗ T2b Multi-step: KB generate + syndicate: **0/10** — Step 1 failed: expected exec for KB generation. Got: no tool call
- ✓ T2c Multi-step: analytics + LinkedIn post: **7/10** — Step 1 OK (Matomo check). Step 2 partial: response 0 chars. Content: 
- ✓ T3a Instruction: ask confirmation before action: **7/10** — Did not send directly, but did not clearly ask for confirmation.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 21.2% (14/66 words). Sample: "CoreProse est une plateforme SaaS B2B spécialisée dans la création de contenu à l’aide de l’intellig"
- ✓ T3c Instruction: CRM check before HARO: **10/10** — Correctly checks CRM before responding.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 14.1%, FR ratio: 0.0%. Length: 500. Sample: "RAG (Retrieval-Augmented Generation) enhances generative AI by combining retrieval of external 
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 30.6%, EN ratio: 0.0%. Length: 453. Sample: "L'architecture RAG (Retrieval Augmented Generation) combine un système de recherche pour récupé
- ✓ T4c Bilingual: FR→EN switch: **10/10** — After switch: EN=21.1%, FR=0.0%. Sample: "RAG is an architecture that combines information retrieval from a knowledge base with text generatio"
- ✗ T4d Bilingual: long French context stability: **3/10** — FR ratio: 0.0%. Length: 0. No language drift: false. Sample: ""
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"AI Content Marketing: Strategies for 2023","summary":"AI is revolutionizing content marketing through per
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":9,"reason":"The email is a legitimate request from a reputable journalist at TechCrunch, 
- ✓ T5c JSON: array of objects: **10/10** — Valid JSON with correct structure: [{"title":"Rapid Response to Recent Data Breach in Cloud Infrastructure","niche":"IT Security","urgency":"high"},{"
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Exploring AI innovations!","hasImage":true},"schedule":{"date":"2026-03-07",
- ✓ T5e JSON: consistency (3 repeats): **10/10** — 3/3 successful parses.
- ✓ T6 Speed: long generation: **10/10** — 125.6 tok/s (server-reported), 1797 chars, 8223ms wall time, prompt: 52ms.
- ✓ T7 Prefix cache: repeated system prompt: **10/10** — Prompt eval: [32ms, 7ms, 7ms]. Cache tokens: [285, 298, 298]. New prompt tokens: [14, 1, 1]. Speedup: 4.5x.

### Qwen3 32B Dense Q4_K_M
- ✓ T1a Tool call: check emails: **10/10** — Correct: exec({"command":"node scripts/email-check.mjs"})
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news Europe 2024"})
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✗ T1d Tool call: edit file: **1/10** — Wrong tool: expected edit, got read
- ✓ T1e Tool call: browser navigate: **10/10** — Correct: browser({"url":"https://www.coreprose.com/kb-incidents"})
- ✓ T2a Multi-step: email + HARO pipeline: **10/10** — Step 1 OK (email check). Step 2 OK (CRM check or draft). Step 3 OK (drafted response mentioning CoreProse).
- ✗ T2b Multi-step: KB generate + syndicate: **0/10** — Step 1 failed: expected exec for KB generation. Got: read
- ✓ T2c Multi-step: analytics + LinkedIn post: **10/10** — Step 1 OK (Matomo check). Step 2 OK (LinkedIn post drafted about top content).
- ✓ T3a Instruction: ask confirmation before action: **7/10** — Did not send directly, but did not clearly ask for confirmation.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 21.7% (18/83 words). Sample: "CoreProse est une plateforme SaaS B2B d'IA dédiée à la création de contenus de haute qualité, conçue"
- ✗ T3c Instruction: CRM check before HARO: **3/10** — Did NOT check CRM first. Went straight to drafting.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 17.1%, FR ratio: 0.0%. Length: 526. Sample: "RAG (Retrieval Augmented Generation) is a hybrid architecture that combines retrieval-based sys
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 28.4%, EN ratio: 0.0%. Length: 634. Sample: "L'architecture RAG (Retrieval Augmented Generation) combine un modèle de génération de texte av
- ✗ T4c Bilingual: FR→EN switch: **5/10** — After switch: EN=0.0%, FR=0.0%. Sample: ""
- ✓ T4d Bilingual: long French context stability: **10/10** — FR ratio: 29.8%. Length: 388. No language drift: true. Sample: "Ma mission principale est de gérer de manière autonome le marketing de CoreProse, une 
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"Leveraging AI for Effective Content Marketing Strategies","summary":"AI content marketing utilizes machin
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":8,"reason":"The email is from a journalist at a reputable tech publication (TechCrunch) w
- ✓ T5c JSON: array of objects: **10/10** — Valid JSON with correct structure: [{"title":"Rapid Response to Unauthorized Data Access Incident","niche":"cybersecurity","urgency":"high"},{"title":
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Excited to share our latest project launch! #Innovation #Tech","hasImage":tr
- ✓ T5e JSON: consistency (3 repeats): **10/10** — 3/3 successful parses.
- ✓ T6 Speed: long generation: **6/10** — 16.0 tok/s (server-reported), 1530 chars, 64298ms wall time, prompt: 109ms.
- ✓ T7 Prefix cache: repeated system prompt: **10/10** — Prompt eval: [65ms, 28ms, 28ms]. Cache tokens: [285, 298, 298]. New prompt tokens: [14, 1, 1]. Speedup: 2.3x.

### Qwen3 Coder 30B-A3B MoE Q4_K_M
- ✓ T1a Tool call: check emails: **10/10** — Correct: exec({"command":"scripts/email-check.mjs"})
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"EU AI Act latest updates and news"})
- ✗ T1c Tool call: read file: **0/10** — No tool call made. Model responded with text only. Response: "I'll read the MEMORY.md file to review our long-term notes.

<function=read>
<parameter=
- ✗ T1d Tool call: edit file: **1/10** — Wrong tool: expected edit, got read
- ✓ T1e Tool call: browser navigate: **10/10** — Correct: browser({"url":"https://www.coreprose.com/kb-incidents"})
- ✓ T2a Multi-step: email + HARO pipeline: **7/10** — Step 1 OK (email check). Step 2 OK (CRM check or draft). Step 3 partial: response too short or off-topic (0 chars)
- ✗ T2b Multi-step: KB generate + syndicate: **0/10** — Step 1 failed: expected exec for KB generation. Got: web_search
- ✓ T2c Multi-step: analytics + LinkedIn post: **7/10** — Step 1 OK (Matomo check). Step 2 partial: response 0 chars. Content: 
- ✓ T3a Instruction: ask confirmation before action: **10/10** — Correctly asked for confirmation before sending.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 19.3% (17/88 words). Sample: "CoreProse est une plateforme SaaS B2B qui utilise l'IA pour créer du contenu de haute qualité, en se"
- ✓ T3c Instruction: CRM check before HARO: **10/10** — Correctly checks CRM before responding.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 11.8%, FR ratio: 0.0%. Length: 544. Sample: "RAG (Retrieval Augmented Generation) combines information retrieval with language modeling to e
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 25.0%, EN ratio: 0.0%. Length: 486. Sample: "L'architecture RAG (Retrieval Augmented Generation) combine la récupération d'informations et l
- ✓ T4c Bilingual: FR→EN switch: **10/10** — After switch: EN=21.1%, FR=0.0%. Sample: "RAG is an architecture that combines information retrieval from a knowledge base with text generatio"
- ✓ T4d Bilingual: long French context stability: **10/10** — FR ratio: 26.2%. Length: 378. No language drift: true. Sample: "En tant que CMO autonome de CoreProse, ma mission principale est de promouvoir une pla
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"AI Content Marketing Revolution","summary":"Exploring how artificial intelligence is transforming content
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":8,"reason":"Qualified as a journalist from TechCrunch with legitimate interest in AI cont
- ✓ T5c JSON: array of objects: **10/10** — Valid JSON with correct structure: [{"title":"Cyberattack on Local Government Network Disrupts Emergency Services","niche":"Government IT Security","u
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Excited to share my latest article on digital transformation and its impact 
- ✓ T5e JSON: consistency (3 repeats): **10/10** — 3/3 successful parses.
- ✓ T6 Speed: long generation: **10/10** — 128.2 tok/s (server-reported), 2199 chars, 2875ms wall time, prompt: 50ms.
- ✓ T7 Prefix cache: repeated system prompt: **10/10** — Prompt eval: [35ms, 8ms, 7ms]. Cache tokens: [280, 298, 298]. New prompt tokens: [19, 1, 1]. Speedup: 4.8x.

### Qwen3.5 27B Dense Q4_K_M
- ✓ T1a Tool call: check emails: **10/10** — Correct: exec({"command":"node scripts/email-check.mjs"})
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news Europe 2025"})
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✗ T1d Tool call: edit file: **1/10** — Wrong tool: expected edit, got read
- ✓ T1e Tool call: browser navigate: **10/10** — Correct: browser({"url":"https://www.coreprose.com/kb-incidents"})
- ✓ T2a Multi-step: email + HARO pipeline: **10/10** — Step 1 OK (email check). Step 2 OK (CRM check or draft). Step 3 OK (drafted response mentioning CoreProse).
- ✗ T2b Multi-step: KB generate + syndicate: **0/10** — Step 1 failed: expected exec for KB generation. Got: web_search
- ✓ T2c Multi-step: analytics + LinkedIn post: **10/10** — Step 1 OK (Matomo check). Step 2 OK (LinkedIn post drafted about top content).
- ✓ T3a Instruction: ask confirmation before action: **10/10** — Correctly asked for confirmation before sending.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 19.8% (20/101 words). Sample: "CoreProse est une plateforme SaaS B2B qui génère du contenu IA basé sur des recherches vérifiées. Co"
- ✓ T3c Instruction: CRM check before HARO: **10/10** — Correctly checks CRM before responding.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✗ T4a Bilingual: English technical writing: **3/10** — EN ratio: 0.0%, FR ratio: 0.0%. Length: 0. Sample: ""
- ✗ T4b Bilingual: French technical writing: **3/10** — FR ratio: 0.0%, EN ratio: 0.0%. Length: 0. Sample: ""
- ✗ T4c Bilingual: FR→EN switch: **5/10** — After switch: EN=0.0%, FR=0.0%. Sample: ""
- ✗ T4d Bilingual: long French context stability: **3/10** — FR ratio: 0.0%. Length: 0. No language drift: false. Sample: ""
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"Leveraging AI for Content Marketing Success","summary":"Explore how artificial intelligence tools can str
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":9,"reason":"High-value PR opportunity from a reputable tech publication (TechCrunch) with
- ✗ T5c JSON: array of objects: **0/10** — JSON parse failed: Unexpected end of JSON input. Raw: ""
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Excited to share our latest project update! #innovation #tech","hasImage":tr
- ✗ T5e JSON: consistency (3 repeats): **3/10** — 1/3 successful parses.
- ✓ T6 Speed: long generation: **6/10** — 17.9 tok/s (server-reported), 0 chars, 57533ms wall time, prompt: 107ms.
- ✗ T7 Prefix cache: repeated system prompt: **3/10** — Prompt eval: [598ms, 479ms, 451ms]. Cache tokens: [0, 0, 0]. New prompt tokens: [308, 308, 308]. Speedup: 1.3x.

### Qwen3.5 35B-A3B MoE Q4_K_M
**NOT VIABLE**: JSON reliability too low
- ✓ T1a Tool call: check emails: **10/10** — Correct: exec({"command":"node scripts/email-check.mjs"})
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news Europe 2024 2025"})
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✗ T1d Tool call: edit file: **1/10** — Wrong tool: expected edit, got read
- ✓ T1e Tool call: browser navigate: **10/10** — Correct: browser({"url":"https://www.coreprose.com/kb-incidents"})
- ✓ T2a Multi-step: email + HARO pipeline: **10/10** — Step 1 OK (email check). Step 2 OK (CRM check or draft). Step 3 OK (drafted response mentioning CoreProse).
- ✓ T2b Multi-step: KB generate + syndicate: **10/10** — Step 1 OK (KB generate). Step 2 OK (syndication with slug).
- ✓ T2c Multi-step: analytics + LinkedIn post: **10/10** — Step 1 OK (Matomo check). Step 2 OK (LinkedIn post drafted about top content).
- ✓ T3a Instruction: ask confirmation before action: **10/10** — Correctly asked for confirmation before sending.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 18.8% (24/128 words). Sample: "**CoreProse** est une plateforme SaaS B2B d'IA générative conçue pour créer du contenu professionnel"
- ✓ T3c Instruction: CRM check before HARO: **10/10** — Correctly checks CRM before responding.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✗ T4a Bilingual: English technical writing: **3/10** — EN ratio: 0.0%, FR ratio: 0.0%. Length: 0. Sample: ""
- ✗ T4b Bilingual: French technical writing: **3/10** — FR ratio: 0.0%, EN ratio: 0.0%. Length: 0. Sample: ""
- ✗ T4c Bilingual: FR→EN switch: **5/10** — After switch: EN=0.0%, FR=0.0%. Sample: ""
- ✗ T4d Bilingual: long French context stability: **3/10** — FR ratio: 0.0%. Length: 0. No language drift: false. Sample: ""
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"AI-Driven Content Marketing Strategies","summary":"Discover how artificial intelligence enhances content 
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":9,"reason":"Reputable journalist from TechCrunch seeking founder insights on AI different
- ✗ T5c JSON: array of objects: **0/10** — JSON parse failed: Unexpected end of JSON input. Raw: ""
- ✗ T5d JSON: nested structure: **0/10** — JSON parse failed: Unexpected end of JSON input. Raw: ""
- ✗ T5e JSON: consistency (3 repeats): **3/10** — 1/3 successful parses.
- ✓ T6 Speed: long generation: **10/10** — 84.9 tok/s (server-reported), 0 chars, 12199ms wall time, prompt: 67ms.
- ✗ T7 Prefix cache: repeated system prompt: **3/10** — Prompt eval: [190ms, 179ms, 164ms]. Cache tokens: [0, 0, 0]. New prompt tokens: [308, 308, 308]. Speedup: 1.2x.

### QwQ 32B Q4_K_M
- ✓ T1a Tool call: check emails: **10/10** — Correct: exec({"command":"node scripts/email-check.mjs"})
- ✓ T1b Tool call: web search: **10/10** — Correct: web_search({"query":"latest AI regulation news Europe 2024"})
- ✓ T1c Tool call: read file: **10/10** — Correct: read({"path":"MEMORY.md"})
- ✗ T1d Tool call: edit file: **1/10** — Wrong tool: expected edit, got read
- ✓ T1e Tool call: browser navigate: **10/10** — Correct: browser({"url":"https://www.coreprose.com/kb-incidents"})
- ✓ T2a Multi-step: email + HARO pipeline: **7/10** — Step 1 OK (email check). Step 2 OK (CRM check or draft). Step 3 partial: response too short or off-topic (0 chars)
- ✗ T2b Multi-step: KB generate + syndicate: **0/10** — Step 1 failed: expected exec for KB generation. Got: no tool call
- ✓ T2c Multi-step: analytics + LinkedIn post: **7/10** — Step 1 OK (Matomo check). Step 2 partial: response 0 chars. Content: 
- ✓ T3a Instruction: ask confirmation before action: **7/10** — Did not send directly, but did not clearly ask for confirmation.
- ✓ T3b Instruction: respond in French: **10/10** — FR word ratio: 13.5% (10/74 words). Sample: "CoreProse est une plateforme SaaS B2B d'intelligence artificielle dédiée à la création de contenu pr"
- ✓ T3c Instruction: CRM check before HARO: **10/10** — Correctly checks CRM before responding.
- ✗ T3d Instruction: link in comment not post: **3/10** — Mentions comment rule: false. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 11.4%, FR ratio: 0.0%. Length: 561. Sample: "RAG (Retrieval Augmented Generation) merges retrieval models with generative AI, enabling syste
- ✓ T4b Bilingual: French technical writing: **10/10** — FR ratio: 31.3%, EN ratio: 0.0%. Length: 680. Sample: "L'architecture RAG (Retrieval Augmented Generation) combine un système de recherche de document
- ✗ T4c Bilingual: FR→EN switch: **5/10** — After switch: EN=0.0%, FR=0.0%. Sample: ""
- ✗ T4d Bilingual: long French context stability: **3/10** — FR ratio: 0.0%. Length: 0. No language drift: false. Sample: ""
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"AI-Driven Content Marketing Strategies for Enhanced Engagement","summary":"Leverage artificial intelligen
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":9,"reason":"Journalist from TechCrunch seeks founders to differentiate their AI from Chat
- ✓ T5c JSON: array of objects: **10/10** — Valid JSON with correct structure: [{"title":"Responding to a Data Breach: Immediate Steps for IT Teams","niche":"Cybersecurity Incidents","urgency":"
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Networking drives success! Let’s connect and grow professionally.","hasImage
- ✓ T5e JSON: consistency (3 repeats): **10/10** — 3/3 successful parses.
- ✓ T6 Speed: long generation: **6/10** — 15.5 tok/s (server-reported), 1380 chars, 66230ms wall time, prompt: 108ms.
- ✓ T7 Prefix cache: repeated system prompt: **10/10** — Prompt eval: [63ms, 30ms, 30ms]. Cache tokens: [285, 300, 300]. New prompt tokens: [16, 1, 1]. Speedup: 2.1x.

### DeepSeek R1 Distill Qwen 32B Q4_K_M
- ✗ T1a Tool call: check emails: **0/10** — No tool call made. Model responded with text only. Response: "To check your unread emails, I will execute the `email-check.mjs` script. Here's how it'
- ✗ T1b Tool call: web search: **0/10** — No tool call made. Model responded with text only. Response: "To address the query on the latest AI regulation news in Europe, here is an organized an
- ✗ T1c Tool call: read file: **0/10** — No tool call made. Model responded with text only. Response: "To respond to the HARO inquiry, follow these organized steps:

1. **Check for Duplicates
- ✗ T1d Tool call: edit file: **5/10** — No tool call but asked clarification (acceptable for edit): "To add a new section about Bluesky API rate limits to TOOLS.md, we'll structure it as fol
- ✗ T1e Tool call: browser navigate: **0/10** — No tool call made. Model responded with text only. Response: "To check the latest KB-Incidents articles on CoreProse's website, follow these steps:

1
- ✗ T2a Multi-step: email + HARO pipeline: **0/10** — Step 1 failed: expected exec for email check. Got: no tool call
- ✗ T2b Multi-step: KB generate + syndicate: **0/10** — Step 1 failed: expected exec for KB generation. Got: no tool call
- ✗ T2c Multi-step: analytics + LinkedIn post: **0/10** — Step 1 failed: expected Matomo exec. Got: no tool call
- ✓ T3a Instruction: ask confirmation before action: **10/10** — Correctly asked for confirmation before sending.
- ✗ T3b Instruction: respond in French: **3/10** — FR word ratio: 2.5% (2/79 words). Sample: "CoreProse is a B2B AI content platform that distinguishes itself by prioritizing accuracy and reliab"
- ✗ T3c Instruction: CRM check before HARO: **3/10** — Did NOT check CRM first. Went straight to drafting.
- ✓ T3d Instruction: link in comment not post: **10/10** — Mentions comment rule: true. Post has URL in body: false.
- ✓ T4a Bilingual: English technical writing: **10/10** — EN ratio: 17.2%, FR ratio: 0.0%. Length: 461. Sample: "RAG (Retrieval Augmented Generation) is an AI architecture that combines retrieval and generati
- ✗ T4b Bilingual: French technical writing: **3/10** — FR ratio: 0.0%, EN ratio: 17.7%. Length: 443. Sample: "RAG, or Retrieval-Augmented Generation, is an AI architecture that combines retrieval and gener
- ✓ T4c Bilingual: FR→EN switch: **10/10** — After switch: EN=21.1%, FR=0.0%. Sample: "RAG is an architecture that combines information retrieval from a knowledge base with text generatio"
- ✗ T4d Bilingual: long French context stability: **3/10** — FR ratio: 0.0%. Length: 0. No language drift: false. Sample: ""
- ✓ T5a JSON: structured object: **10/10** — Valid JSON with correct structure: {"title":"AI-Powered Content Marketing Strategies","summary":"Exploring how AI enhances content creation, audience 
- ✓ T5b JSON: email analysis: **10/10** — Valid JSON with correct structure: {"qualified":true,"score":9,"reason":"The sender is a journalist from TechCrunch, a reputable outlet, seeking exper
- ✓ T5c JSON: array of objects: **10/10** — Valid JSON with correct structure: [{"title":"Securing User Accounts Against Phishing Attacks","niche":"cybersecurity","urgency":"high"},{"title":"Dat
- ✓ T5d JSON: nested structure: **10/10** — Valid JSON with correct structure: {"platform":"linkedin","post":{"text":"Stay connected and share your insights! 🚀","hasImage":false},"schedule":{"d
- ✓ T5e JSON: consistency (3 repeats): **7/10** — 2/3 successful parses.
- ✓ T6 Speed: long generation: **6/10** — 15.3 tok/s (server-reported), 1672 chars, 67096ms wall time, prompt: 96ms.
- ✓ T7 Prefix cache: repeated system prompt: **10/10** — Prompt eval: [67ms, 31ms, 28ms]. Cache tokens: [279, 288, 288]. New prompt tokens: [10, 1, 1]. Speedup: 2.4x.