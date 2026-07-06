Start-Sleep -Seconds 7
$port = $null
foreach ($p in @(5173, 5174, 5175)) {
  try {
    $null = Invoke-WebRequest -Uri "http://127.0.0.1:$p/" -UseBasicParsing -TimeoutSec 2 -ErrorAction Stop
    $port = $p
    break
  } catch {}
}
if (-not $port) {
  Write-Host "Servidor nao respondeu. Verifica a janela Vite."
  exit 1
}
$url = "http://localhost:$port/"
$c1 = Join-Path $env:ProgramFiles "Google\Chrome\Application\chrome.exe"
$c2 = Join-Path ${env:ProgramFiles(x86)} "Google\Chrome\Application\chrome.exe"
if (Test-Path $c1) {
  Start-Process $c1 -ArgumentList $url
} elseif (Test-Path $c2) {
  Start-Process $c2 -ArgumentList $url
} else {
  Start-Process $url
}
