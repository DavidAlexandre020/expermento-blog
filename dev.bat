@echo off
cd /d "%~dp0"
echo.
echo  Usa npm.cmd para contornar a politica do PowerShell.
echo  Servidor: http://localhost:5173
echo.
call npm.cmd run dev
if errorlevel 1 pause
