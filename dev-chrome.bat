@echo off
cd /d "%~dp0"
echo A iniciar Vite (mantem a janela "Vite - Expermento" aberta).
start "Vite - Expermento" cmd /k "cd /d "%~dp0" && npm.cmd run dev"

echo A aguardar o servidor e a abrir o Chrome...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\open-chrome-dev.ps1"
