@echo off
cd /d "%~dp0"

REM Kill only the process on port 5173 to preserve save data
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":5173.*LISTENING" 2^>nul') do (
    taskkill /f /pid %%a >nul 2>&1
)

echo Starting Clash of Pantheons...
echo Saves stored at localhost:5173
echo.
npx vite --port 5173 --strictPort --open
pause
