#!/bin/bash
# run-benchmark.sh — Run the full OpenClaw LLM benchmark across all models
# Usage:
#   ./run-benchmark.sh              # All models
#   ./run-benchmark.sh model1 model2  # Specific models only
#   ./run-benchmark.sh --skip-swap   # Benchmark only (don't swap models)

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
MODELS_JSON="$SCRIPT_DIR/models.json"
RESULTS_DIR="$SCRIPT_DIR/results/$(date +%Y-%m-%d_%H%M)"
BASELINE_ID="mistral-small-3.2-24b-q6k"

# Parse flags
SKIP_SWAP=false
MODELS=()
for arg in "$@"; do
  if [ "$arg" = "--skip-swap" ]; then
    SKIP_SWAP=true
  else
    MODELS+=("$arg")
  fi
done

# If no models specified, get all from models.json
if [ ${#MODELS[@]} -eq 0 ]; then
  MODELS=($(node -e "
    const m = JSON.parse(require('fs').readFileSync('$MODELS_JSON', 'utf8'));
    m.models.forEach(x => console.log(x.id));
  "))
fi

echo "╔══════════════════════════════════════════════════════════╗"
echo "║          OpenClaw CMO Agent — LLM Benchmark             ║"
echo "╚══════════════════════════════════════════════════════════╝"
echo ""
echo "Models to test: ${#MODELS[@]}"
for m in "${MODELS[@]}"; do
  echo "  - $m"
done
echo "Results dir: $RESULTS_DIR"
echo ""

mkdir -p "$RESULTS_DIR"

# Track timing
TOTAL_START=$(date +%s)
PASSED=0
FAILED=0

for MODEL_ID in "${MODELS[@]}"; do
  echo ""
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo "  MODEL: $MODEL_ID"
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  MODEL_START=$(date +%s)

  # Step 1: Swap model (unless --skip-swap)
  if [ "$SKIP_SWAP" = false ]; then
    echo ""
    echo ">>> Swapping to $MODEL_ID..."
    if ! bash "$SCRIPT_DIR/model-swap.sh" "$MODEL_ID"; then
      echo "ERROR: Failed to swap to $MODEL_ID — skipping"
      FAILED=$((FAILED + 1))
      continue
    fi
    # Extra wait for model to stabilize
    sleep 3
  fi

  # Step 2: Run benchmark
  echo ""
  echo ">>> Running benchmark..."
  OUTPUT_FILE="$RESULTS_DIR/${MODEL_ID}.json"

  if node "$SCRIPT_DIR/benchmark.mjs" --model-id "$MODEL_ID" --output "$OUTPUT_FILE"; then
    PASSED=$((PASSED + 1))
  else
    echo "WARNING: Benchmark had errors for $MODEL_ID"
    FAILED=$((FAILED + 1))
  fi

  MODEL_END=$(date +%s)
  ELAPSED=$((MODEL_END - MODEL_START))
  echo ""
  echo ">>> $MODEL_ID completed in ${ELAPSED}s"
done

# Step 3: Restore baseline (kill benchmark process, restart systemd service)
if [ "$SKIP_SWAP" = false ]; then
  echo ""
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo "  Restoring baseline service: $BASELINE_ID"
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  # Kill any benchmark-launched llama-server
  PID_FILE="/tmp/benchmark-llama-server.pid"
  if [ -f "$PID_FILE" ]; then
    OLD_PID=$(cat "$PID_FILE")
    kill -INT "$OLD_PID" 2>/dev/null || true
    sleep 2
    kill -9 "$OLD_PID" 2>/dev/null || true
    rm -f "$PID_FILE"
  fi
  PIDS=$(lsof -ti :8080 2>/dev/null || true)
  if [ -n "$PIDS" ]; then
    kill -9 $PIDS 2>/dev/null || true
    sleep 1
  fi
  # Remove any systemd override and restart original service
  sudo rm -f /etc/systemd/system/llama-server.service.d/benchmark.conf 2>/dev/null || true
  sudo systemctl daemon-reload 2>/dev/null || true
  sudo systemctl restart llama-server 2>/dev/null || {
    echo "WARNING: Could not restart systemd service (no sudo). Start manually:"
    echo "  sudo systemctl restart llama-server"
  }
fi

# Step 4: Generate scorecard
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  SCORECARD"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
node "$SCRIPT_DIR/benchmark.mjs" --scorecard "$RESULTS_DIR"

TOTAL_END=$(date +%s)
TOTAL_ELAPSED=$((TOTAL_END - TOTAL_START))

echo ""
echo "╔══════════════════════════════════════════════════════════╗"
echo "  Done! $PASSED passed, $FAILED failed"
echo "  Total time: $((TOTAL_ELAPSED / 60))m $((TOTAL_ELAPSED % 60))s"
echo "  Results: $RESULTS_DIR"
echo "╚══════════════════════════════════════════════════════════╝"
