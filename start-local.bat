@echo off
cd /d "%~dp0"
start "AL-HASAD API" cmd /k "cd server && npm run dev"
start "AL-HASAD Client" cmd /k "cd client && npm run dev"
timeout /t 8 >nul
start "" http://localhost:5173
