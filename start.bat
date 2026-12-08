@echo off
title EventFlow - Minimalist Event Management System
echo   EventFlow Web Application Launching...
echo   Opening in your default browser at http://localhost:3000
timeout /t 1 >nul
start "" "http://localhost:3000"
node server.js
pause
