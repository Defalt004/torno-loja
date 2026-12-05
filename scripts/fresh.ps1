# Recompila e reinicia o servidor local de produção (porta 3000). Uso: powershell -File scripts/fresh.ps1
Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue | ForEach-Object { Stop-Process -Id $_.OwningProcess -Force -Confirm:$false }
npx next build
if ($LASTEXITCODE -ne 0) { exit 1 }
$env:PORT = '3000'
Start-Process -WindowStyle Hidden -FilePath 'cmd.exe' -ArgumentList '/c', 'npx next start -H 127.0.0.1 -p 3000 > .next\start.log 2>&1'
for ($i = 0; $i -lt 60; $i++) { try { Invoke-WebRequest -UseBasicParsing http://127.0.0.1:3000/ -TimeoutSec 2 | Out-Null; 'pronto'; exit 0 } catch { Start-Sleep -Milliseconds 500 } }
exit 1
