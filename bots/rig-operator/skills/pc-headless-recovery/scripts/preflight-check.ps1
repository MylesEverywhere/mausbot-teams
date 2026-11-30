$ErrorActionPreference = "Stop"

$ts = & tailscale status --json | ConvertFrom-Json
$tsState = $ts.BackendState
$rd = Get-Service -Name RustDesk -ErrorAction SilentlyContinue
$rdStatus = if ($rd) { $rd.Status.ToString() } else { "MISSING" }
$displays = Get-CimInstance Win32_VideoController | Select-Object Name, Status, CurrentHorizontalResolution, CurrentVerticalResolution
$disk = Get-PSDrive C
$freeGb = [math]::Round($disk.Free / 1GB, 2)

Write-Output "TAILSCALE_STATE=$tsState"
Write-Output "RUSTDESK_SERVICE=$rdStatus"
Write-Output "DISK_C_FREE_GB=$freeGb"
$displays | ForEach-Object {
  Write-Output ("DISPLAY=" + $_.Name + "|" + $_.Status + "|" + $_.CurrentHorizontalResolution + "x" + $_.CurrentVerticalResolution)
}

if ($tsState -ne "Running" -or $rdStatus -ne "Running") {
  Write-Output "PREFLIGHT_FAIL"
  exit 1
}

Write-Output "PREFLIGHT_OK"
