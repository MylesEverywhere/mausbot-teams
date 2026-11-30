---
name: local-llm-installer
description: Pre-flight GPU VRAM and NVMe disk space, install Ollama, LM Studio, or llama.cpp models sized to hardware, run a live inference smoke test, and log the model inventory.
---

# Local LLM Installer

> **Provenance (2026-11-30):** Built from Myles's directive: *"download and install cli's local language models, software etc"* with zero-spend defaults. Prevents out-of-VRAM swaps, NVMe disk exhaustion, and broken unverified model pulls.

## Shop Laws

1. **VRAM & Disk Pre-Flight First (`FINAL`):** Never pull or download a model until GPU VRAM, system RAM, and free NVMe GB are measured. Require at least `20%` (or `25 GB` minimum) free NVMe after the planned download and `1.5 GB` VRAM headroom for KV cache.
2. **Free & Legal Weights Only (`FINAL`):** Pull only open-weight / free models from official Ollama library, Hugging Face, or official GitHub releases. Zero paid model gateways or gated keys without Myles's explicit yes.
3. **Quantization Sizing Rule (`PROPOSED`):** Select quantization (`Q4_K_M`, `Q5_K_M`, `Q8_0`) so total model + KV footprint stays within physical VRAM when GPU-offloaded, unless Myles explicitly requests CPU-hybrid offload.
4. **Mandatory Smoke Test (`FINAL`):** Every installed model must pass a live local inference prompt returning non-empty output and tokens/sec measurement before marking the job done.
5. **Single Model Ledger (`FINAL`):** Update `<NAS_ROOT>/Ledger/Installed-Models.md` immediately after install or removal (model tag, engine, disk GB, VRAM fit, tokens/sec, date).

## Deterministic Verification Gate

```powershell
# 1. Pre-flight GPU + NVMe check
nvidia-smi --query-gpu=name,memory.total,memory.free --format=csv,noheader
Get-PSDrive C | Select-Object Used,Free

# 2. Pull and verify model (Ollama example)
ollama pull <MODEL_TAG>
ollama list | Select-String "<MODEL_TAG>"

# 3. Live inference smoke test (must exit 0 with non-empty text)
ollama run <MODEL_TAG> "Reply with exactly: MODEL_READY" --verbose
```

**Pass Condition:** Pre-flight headroom passes, `ollama list` shows `<MODEL_TAG>`, and smoke test prints `MODEL_READY` with `eval rate` logged to `<NAS_ROOT>/Ledger/Installed-Models.md`.
