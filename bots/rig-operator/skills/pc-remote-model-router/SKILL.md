---
name: pc-remote-model-router
description: Expose installed Windows PC local LLMs exclusively on the Tailscale IP for Mac mini and OpenMausBot consumption, benchmark throughput, and publish Model-Endpoints.md.
---

# PC Remote Model Router

> **Provenance (2026-11-30):** Built so `<LOCAL_HOST>` (Mac mini) and OpenMausBot bots can use `<TAILNET_PC_HOST>` as a private zero-cost GPU inference server over Tailscale.

## Shop Laws

1. **Bind Tailnet IP Only (`FINAL`):** Configure `OLLAMA_HOST` or `llama-server --host` strictly to `<TAILNET_PC_IP>:<PORT>` (never `0.0.0.0` or public LAN/WAN interfaces) so endpoints are reachable only over encrypted Tailscale.
2. **Single-Model VRAM Fit (`PROPOSED`):** Unload idle models (`ollama stop <model>`) before loading a larger model so total VRAM stays inside physical GPU memory without silent CPU fallback.
3. **End-to-End Smoke Test From Mac Mini (`FINAL`):** Verify every published endpoint from `<LOCAL_HOST>` (not only `localhost` on the PC) before marking it live.
4. **Publish Endpoint Registry (`FINAL`):** Record active base URL, model tag, context window, and measured tokens/sec in `<NAS_ROOT>/Ledger/Model-Endpoints.md`.

## Deterministic Verification Gate

```bash
# 1. Confirm Windows listener is bound ONLY to <TAILNET_PC_IP> (not 0.0.0.0)
ssh <TAILNET_PC_USER>@<TAILNET_PC_HOST> "powershell -NoProfile -Command \"Get-NetTCPConnection -LocalPort 11434 -State Listen | Select-Object LocalAddress,LocalPort\""

# 2. Verify live API reachability from <LOCAL_HOST> over Tailnet
curl -sf "http://<TAILNET_PC_IP>:11434/api/tags" | head -c 300
```

**Pass Condition:** `LocalAddress` equals `<TAILNET_PC_IP>` (not `0.0.0.0`), `curl` from `<LOCAL_HOST>` returns HTTP `200` with loaded model JSON, and `<NAS_ROOT>/Ledger/Model-Endpoints.md` is updated.
