@echo off
cd /d "%~dp0"
where node >nul 2>&1 || (echo Node.js 22 or later is required. & pause & exit /b 1)
node app\browser.js
pause
