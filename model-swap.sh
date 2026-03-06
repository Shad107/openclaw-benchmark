#!/bin/bash
# model-swap.sh — Download a model (if needed) and swap llama-server to it
# Usage: ./model-swap.sh <model-id>
# Reads models.json for configuration
# No sudo required — kills/starts llama-server directly (runs as olivier)

set -euo pipefail

MODELS_DIR="/home/olivier/models"
LLAMA_BIN="/home/olivier/llama.cpp/build/bin/llama-server"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
MODELS_JSON="$SCRIPT_DIR/models.json"
PID_FILE="/tmp/benchmark-llama-server.pid"

if [ -z "${1:-}" ]; then
  echo "Usage: $0 <model-id>"
  echo "Available models:"
  node -e "const m=JSON.parse(require('fs').readFileSync('$MODELS_JSON','utf8'));m.models.forEach(x=>console.log('  '+x.id+' — '+x.name))"
  exit 1
fi

MODEL_ID="$1"

# Parse model config from models.json
MODEL_CONFIG=$(node -e "
  const m = JSON.parse(require('fs').readFileSync('$MODELS_JSON', 'utf8'));
  const model = m.models.find(x => x.id === '$MODEL_ID');
  if (!model) { console.error('Model not found: $MODEL_ID'); process.exit(1); }
  console.log(JSON.stringify(model));
")

FILENAME=$(echo "$MODEL_CONFIG" | node -e "const d=JSON.parse(require('fs').readFileSync('/dev/stdin','utf8'));console.log(d.filename)")
DOWNLOAD=$(echo "$MODEL_CONFIG" | node -e "const d=JSON.parse(require('fs').readFileSync('/dev/stdin','utf8'));console.log(JSON.stringify(d.download))")
CTX_SIZE=$(echo "$MODEL_CONFIG" | node -e "const d=JSON.parse(require('fs').readFileSync('/dev/stdin','utf8'));console.log(d.ctxSize)")
EXTRA_FLAGS=$(echo "$MODEL_CONFIG" | node -e "const d=JSON.parse(require('fs').readFileSync('/dev/stdin','utf8'));console.log(d.extraFlags||'')")
CACHE_TYPE=$(echo "$MODEL_CONFIG" | node -e "const d=JSON.parse(require('fs').readFileSync('/dev/stdin','utf8'));console.log(d.cacheType||'q4_0')")
MODEL_NAME=$(echo "$MODEL_CONFIG" | node -e "const d=JSON.parse(require('fs').readFileSync('/dev/stdin','utf8'));console.log(d.name)")
SPLIT_COUNT=$(echo "$MODEL_CONFIG" | node -e "const d=JSON.parse(require('fs').readFileSync('/dev/stdin','utf8'));console.log(d.download&&d.download.splitCount?d.download.splitCount:0)")

echo "=== Model: $MODEL_NAME ==="
echo "    File: $FILENAME"
echo "    Context: $CTX_SIZE"

# Step 1: Download if needed
MODEL_PATH="$MODELS_DIR/$FILENAME"
if [ ! -f "$MODEL_PATH" ]; then
  if [ "$DOWNLOAD" = "null" ]; then
    echo "ERROR: Model file not found and no download URL configured"
    exit 1
  fi

  REPO=$(echo "$DOWNLOAD" | node -e "const d=JSON.parse(require('fs').readFileSync('/dev/stdin','utf8'));console.log(d.repo)")
  REMOTE_FILE=$(echo "$DOWNLOAD" | node -e "const d=JSON.parse(require('fs').readFileSync('/dev/stdin','utf8'));console.log(d.file)")

  if [ "$SPLIT_COUNT" -gt 0 ] 2>/dev/null; then
    # Split GGUF — download all parts
    echo ">>> Downloading split GGUF ($SPLIT_COUNT parts) from $REPO..."
    for i in $(seq -w 1 "$SPLIT_COUNT"); do
      PADDED=$(printf "%05d" "$i")
      PART_FILE="${REMOTE_FILE%.gguf}-${PADDED}-of-$(printf "%05d" "$SPLIT_COUNT").gguf"
      echo "    Part $i/$SPLIT_COUNT: $PART_FILE"
      huggingface-cli download "$REPO" "$PART_FILE" --local-dir "$MODELS_DIR" 2>&1 | tail -1
    done
    # Rename first part to expected filename if needed
    FIRST_PART="${REMOTE_FILE%.gguf}-00001-of-$(printf "%05d" "$SPLIT_COUNT").gguf"
    if [ -f "$MODELS_DIR/$FIRST_PART" ] && [ "$FIRST_PART" != "$FILENAME" ]; then
      # For split GGUFs, the model path points to the first shard
      ln -sf "$MODELS_DIR/$FIRST_PART" "$MODEL_PATH" 2>/dev/null || true
    fi
  else
    # Single file download
    echo ">>> Downloading $REMOTE_FILE from $REPO..."
    huggingface-cli download "$REPO" "$REMOTE_FILE" --local-dir "$MODELS_DIR"

    # HuggingFace CLI may save with the remote filename, rename if different
    if [ -f "$MODELS_DIR/$REMOTE_FILE" ] && [ "$REMOTE_FILE" != "$FILENAME" ]; then
      mv "$MODELS_DIR/$REMOTE_FILE" "$MODEL_PATH"
    fi
  fi

  if [ ! -f "$MODEL_PATH" ]; then
    echo "ERROR: Download succeeded but file not found at $MODEL_PATH"
    echo "Files in $MODELS_DIR:"
    ls -la "$MODELS_DIR"/*.gguf 2>/dev/null || true
    exit 1
  fi

  echo ">>> Download complete: $(du -h "$MODEL_PATH" | cut -f1)"
else
  echo ">>> Model already present: $(du -h "$MODEL_PATH" | cut -f1)"
fi

# Step 2: Kill existing llama-server
echo ">>> Stopping llama-server..."

# Kill any benchmark-started instance
if [ -f "$PID_FILE" ]; then
  OLD_PID=$(cat "$PID_FILE")
  if kill -0 "$OLD_PID" 2>/dev/null; then
    kill -INT "$OLD_PID" 2>/dev/null || true
    sleep 2
    kill -9 "$OLD_PID" 2>/dev/null || true
  fi
  rm -f "$PID_FILE"
fi

# Also kill any llama-server on port 8080 (systemd or otherwise)
PIDS=$(lsof -ti :8080 2>/dev/null || true)
if [ -n "$PIDS" ]; then
  echo "    Killing processes on port 8080: $PIDS"
  kill -INT $PIDS 2>/dev/null || true
  sleep 2
  # Force kill if still alive
  PIDS=$(lsof -ti :8080 2>/dev/null || true)
  if [ -n "$PIDS" ]; then
    kill -9 $PIDS 2>/dev/null || true
    sleep 1
  fi
fi

# Step 3: Start llama-server with new model
echo ">>> Starting llama-server with $MODEL_NAME..."
EXEC_CMD="$LLAMA_BIN --model $MODEL_PATH --host 0.0.0.0 --port 8080 --ctx-size $CTX_SIZE --parallel 1 --flash-attn on --jinja --cache-type-k $CACHE_TYPE --cache-type-v $CACHE_TYPE -ngl 99"
if [ -n "$EXTRA_FLAGS" ]; then
  EXEC_CMD="$EXEC_CMD $EXTRA_FLAGS"
fi

LOG_FILE="/tmp/llama-server-benchmark.log"
nohup bash -c "$EXEC_CMD" > "$LOG_FILE" 2>&1 &
NEW_PID=$!
echo "$NEW_PID" > "$PID_FILE"
echo "    PID: $NEW_PID"

# Step 4: Wait for health check
echo ">>> Waiting for llama-server to be ready..."
TIMEOUT=300
ELAPSED=0
while [ $ELAPSED -lt $TIMEOUT ]; do
  # Check if process is still alive
  if ! kill -0 "$NEW_PID" 2>/dev/null; then
    echo "ERROR: llama-server process died"
    tail -20 "$LOG_FILE"
    exit 1
  fi

  if curl -s http://127.0.0.1:8080/health 2>/dev/null | grep -q '"status"'; then
    STATUS=$(curl -s http://127.0.0.1:8080/health | node -e "const d=JSON.parse(require('fs').readFileSync('/dev/stdin','utf8'));console.log(d.status)")
    if [ "$STATUS" = "ok" ]; then
      echo ">>> llama-server ready! (${ELAPSED}s)"
      exit 0
    fi
  fi
  sleep 2
  ELAPSED=$((ELAPSED + 2))
  if [ $((ELAPSED % 20)) -eq 0 ]; then
    echo "    Still loading... (${ELAPSED}s)"
  fi
done

echo "ERROR: llama-server did not become ready within ${TIMEOUT}s"
tail -20 "$LOG_FILE"
exit 1
