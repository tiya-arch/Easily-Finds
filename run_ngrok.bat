@echo off
where ngrok >nul 2>&1
if errorlevel 1 (
    echo ngrok not found in PATH.
    echo Download from https://ngrok.com/download and add to PATH, or run ngrok.exe from this folder.
    pause
    exit /b 1
)
echo Starting ngrok tunnel on port 5000...
ngrok http 5000
