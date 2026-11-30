# RustDesk UAC, Display, and Unattended Checklist

Use this reference when setting up or troubleshooting `<TAILNET_PC_HOST>` for unattended RustDesk sessions from `<LOCAL_HOST>`.

## 1. Windows Service & UAC Elevation

- Install RustDesk using the full installer (not portable-only mode) and verify **Install Service** is active.
- Check via SSH:
  ```powershell
  Get-Service -Name RustDesk | Format-Table Name, Status, StartType
  ```
  Expected: `Status = Running`, `StartType = Automatic`.
- In RustDesk on `<TAILNET_PC_HOST>`:
  - **Settings -> Security -> Unlock security settings -> Password:** Set a strong permanent password and store it in Bitwarden.
  - **Settings -> Security -> Unattended Access:** Enable permanent password access (or "Both" so unattended sessions connect without remote mouse approval).
  - **Settings -> Network -> Direct IP Access:** Enable direct IP access (`21118/TCP`) so `<LOCAL_HOST>` connects strictly over `<TAILNET_PC_IP>`.

## 2. Virtual Display & Black-Screen Prevention

- Headless Windows machines without an active display output drop to blank capture or low resolution.
- Confirm either a hardware HDMI/DisplayPort dummy plug OR an active WDDM Virtual Display Driver is attached.
- Verify active display adapter and resolution over SSH:
  ```powershell
  Get-CimInstance Win32_VideoController | Select-Object Name, Status, CurrentHorizontalResolution, CurrentVerticalResolution
  ```
  Expected: Non-null resolution (e.g. `1920 x 1080`) and `Status = OK`.

## 3. Power & Sleep Settings

- Prevent unattended sleep/hibernation while plugged in:
  ```powershell
  powercfg /query SCHEME_CURRENT SUB_SLEEP
  ```
- Recommended AC timeouts: `0` (Never) for Sleep (`STANDBYIDLE`) and Hibernate (`HIBERNATEIDLE`).
