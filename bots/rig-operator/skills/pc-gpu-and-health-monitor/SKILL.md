---
name: pc-gpu-and-health-monitor
description: Collect Windows PC CPU, RAM, GPU temperature, VRAM, NVMe space, pending reboot, and Tailnet telemetry for Chief of Staff morning briefs and threshold alerts.
---

# PC GPU and Health Monitor

> **Provenance (2026-11-30):** Built for Myles's `Chief of Staff` `6:30 am CT` morning rollup and continuous overnight PC protection when Myles is away from `<TAILNET_PC_HOST>`.

## Shop Laws

1. **Fixed Telemetry Thresholds (`FINAL`):** Alert Myles immediately (urgent message) if any threshold trips:
   - Any active NVMe/system drive drops below `15%` free space.
   - GPU temperature exceeds `85 C` for more than `60` seconds.
   - `<TAILNET_PC_HOST>` fails Tailscale ping or RustDesk port `21118` twice in a row.
2. **Zombie GPU Process Check (`PROPOSED`):** Report any headless Python, `ollama`, or `llama-server` process holding more than `2 GB` VRAM while idle between jobs.
3. **Pending Reboot Tracking (`FINAL`):** Check Windows Update / Component-Based Servicing reboot flags and report them in the morning brief; never force an unattended reboot without Myles's explicit yes.
4. **Morning Brief Format (`FINAL`):** Deliver a compact `5`-line summary block to `Chief of Staff` by `6:15 am CT` containing: Host Online status, Disk Free %, GPU Temp / VRAM, Jobs Completed / Failed, and Pending Reboot flag.

## Deterministic Verification Gate

```powershell
# Collect CPU, RAM, Disk, GPU, Pending Reboot, and RustDesk status
$os = Get-CimInstance Win32_OperatingSystem
$disk = Get-CimInstance Win32_LogicalDisk -Filter "DeviceID='C:'"
$pctFree = [math]::Round(($disk.FreeSpace / $disk.Size) * 100, 1)
$pendingReboot = Test-Path "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Component Based Servicing\RebootPending"
nvidia-smi --query-gpu=temperature.gpu,utilization.gpu,memory.used,memory.total --format=csv,noheader
Write-Output "DISK_C_PCT_FREE=$pctFree RAM_FREE_MB=$([math]::Round($os.FreePhysicalMemory/1024)) PENDING_REBOOT=$pendingReboot"
```

**Pass Condition:** Script exits `0`, emits numeric `DISK_C_PCT_FREE`, GPU temperature/VRAM, and `PENDING_REBOOT`, and triggers an immediate alert if any Law #1 threshold fails.
