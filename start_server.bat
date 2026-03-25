@echo off
echo Starting Laravel Development Server...
echo.
echo Project: Agricultural Medicine POS System
echo =====================================
echo.

REM Change to the project directory
cd /d "c:\Users\MOE\CascadeProjects\windsurf-project"

REM Check if PHP is available
php --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: PHP is not installed or not in PATH
    echo Please install PHP and add it to your system PATH
    pause
    exit /b 1
)

REM Check if Composer is available
composer --version >nul 2>&1
if %errorlevel% neq 0 (
    echo WARNING: Composer is not installed or not in PATH
    echo Some Laravel features may not work properly
    echo.
)

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing Node.js dependencies...
    npm install
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install Node.js dependencies
        echo Please make sure Node.js and npm are installed
        pause
        exit /b 1
    )
    echo.
)

REM Check if vendor directory exists
if not exist "vendor" (
    echo Installing PHP dependencies...
    composer install
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install PHP dependencies
        pause
        exit /b 1
    )
    echo.
)

REM Check if .env file exists
if not exist ".env" (
    echo Creating .env file from .env.example...
    copy .env.example .env
    echo.
    echo Please generate an application key by running:
    echo php artisan key:generate
    echo.
)

REM Start the development server
echo Starting PHP Artisan Serve...
echo Server will be available at: http://127.0.0.1:8000
echo.
echo Press Ctrl+C to stop the server
echo =====================================
echo.

php artisan serve

echo.
echo Server stopped.
pause
