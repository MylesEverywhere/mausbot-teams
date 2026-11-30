---
name: pc-tailnet-file-bridge
description: Transfer logs, Daymark-named screenshots, benchmarks, and artifacts cleanly between the Windows PC, Mac mini, and NAS over Tailscale without copying multi-GB model weights.
---

# PC Tailnet File Bridge

> **Provenance (2026-11-30):** Built to keep `<NAS_ROOT>` organized with Daymark naming while transferring screenshots, logs, and benchmarks over the encrypted Tailnet without saturating NAS space.

## Shop Laws

1. **Tailnet Transport Only (`FINAL`):** Move files strictly over Tailscale (`scp`, SMB over Tailnet, or Tailscale `file cp`), never via public cloud dropboxes or unencrypted LAN shares.
2. **Exclude Model Weights From NAS (`FINAL`):** Never copy `.gguf`, `.safetensors`, `.bin`, or Ollama blob directories to `<NAS_ROOT>` or `<LOCAL_HOST>` unless Myles explicitly asks for an archive copy.
3. **Daymark Naming Required (`FINAL`):** Every screenshot, report, or media artifact saved into `<NAS_ROOT>` uses Daymark naming (`What-Category-Business-Kind-[Date]`). Route uncertain names to `Keeper` rather than guessing.
4. **No Secret Transfers (`FINAL`):** Never transfer `.env`, SSH private keys, Keychain exports, browser cookie databases, or Bitwarden dumps across hosts.

## Deterministic Verification Gate

```bash
# Verify Tailnet transfer and checksum match (Mac mini <-> Windows PC)
SRC_HASH=$(ssh <TAILNET_PC_USER>@<TAILNET_PC_HOST> "powershell -NoProfile -Command \"(Get-FileHash '<REMOTE_FILE>' -Algorithm SHA256).Hash\"" | tr -d '\r')
scp "<TAILNET_PC_USER>@<TAILNET_PC_HOST>:<REMOTE_FILE>" "<NAS_ROOT>/<DAYMARK_FILENAME>"
DST_HASH=$(shasum -a 256 "<NAS_ROOT>/<DAYMARK_FILENAME>" | awk '{print toupper($1)}')
test "$SRC_HASH" = "$DST_HASH" && echo "TRANSFER_SHA256_OK"
```

**Pass Condition:** Source and destination SHA-256 hashes match (`TRANSFER_SHA256_OK`), filename follows Daymark rules, and file size is within expected artifact bounds.
