@echo off
title EventFlow - Import Database to XAMPP MySQL
echo ============================================================
echo   Importing EventFlow Database into XAMPP MySQL...
echo ============================================================
echo.

if not exist "C:\xampp\mysql\bin\mysql.exe" (
    echo [ERROR] XAMPP MySQL was not found at C:\xampp\mysql\bin\mysql.exe
    echo Please make sure XAMPP is installed in C:\xampp
    pause
    exit /b 1
)

echo Checking if MySQL server is running...
"C:\xampp\mysql\bin\mysql.exe" -u root -e "SELECT 1;" >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo [NOTICE] MySQL is not currently running.
    echo Please open XAMPP Control Panel and click "Start" on MySQL,
    echo or run C:\xampp\mysql_start.bat, then run this script again.
    echo.
    pause
    exit /b 1
)

echo Importing eventflow_xampp.sql into MySQL...
"C:\xampp\mysql\bin\mysql.exe" -u root < "%~dp0eventflow_xampp.sql"

if %errorlevel% equ 0 (
    echo.
    echo ============================================================
    echo   [SUCCESS] Database 'eventflow_db' imported successfully!
    echo ============================================================
    echo   You can view it in phpMyAdmin at:
    echo   http://localhost/phpmyadmin/index.php?route=/database/structure^&db=eventflow_db
    echo ============================================================
) else (
    echo.
    echo [ERROR] Failed to import database. Check if a password is set for root user.
)

echo.
pause
