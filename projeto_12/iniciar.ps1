Set-Location -LiteralPath $PSScriptRoot
if (Get-Command py -ErrorAction SilentlyContinue) { py -3 servidor.py }
elseif (Get-Command python -ErrorAction SilentlyContinue) { python servidor.py }
else { Write-Host 'Instale Python 3.10 ou superior e tente novamente.'; Read-Host 'Enter para sair' }
