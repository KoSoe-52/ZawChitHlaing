@echo off
title Agricultural Medicine POS - Development Server
color 0A
mode con: cols=80 lines=30

:menu
cls
echo.
echo  ================================================
echo   AGRICULTURAL MEDICINE POS - DEVELOPMENT SERVER
echo  ================================================
echo.
echo  1. Start Laravel Server (Default Port 8000)
echo  2. Start Laravel Server (Custom Port)
echo  3. Start with npm run dev (Vite Development)
echo  4. Install Dependencies
echo  5. Clear Cache
echo  6. Run Migrations
echo  7. Exit
echo.
echo  ================================================
echo.
set /p choice="Enter your choice (1-7): "

if "%choice%"=="1" goto start_default
if "%choice%"=="2" goto start_custom
if "%choice%"=="3" goto start_with_vite
if "%choice%"=="4" goto install_deps
if "%choice%"=="5" goto clear_cache
if "%choice%"=="6" goto run_migrations
if "%choice%"=="7" goto exit
goto menu

:start_default
cls
echo Starting Laravel Server on default port...
cd /d "c:\Users\MOE\CascadeProjects\windsurf-project"
php artisan serve
pause
goto menu

:start_custom
cls
set /p port="Enter port number (e.g., 8080): "
if "%port%"=="" set port=8000
echo Starting Laravel Server on port %port%...
cd /d "c:\Users\MOE\CascadeProjects\windsurf-project"
php artisan serve --port=%port%
pause
goto menu

:start_with_vite
cls
echo Starting Laravel Server with Vite Development...
echo This will open two terminals - one for Laravel and one for Vite
cd /d "c:\Users\MOE\CascadeProjects\windsurf-project"
start "Laravel Server" cmd /k "php artisan serve"
timeout /t 2 >nul
start "Vite Dev Server" cmd /k "npm run dev"
echo Both servers started!
echo Laravel: http://127.0.0.1:8000
echo Vite: http://localhost:5173 (usually)
pause
goto menu

:install_deps
cls
echo Installing dependencies...
cd /d "c:\Users\MOE\CascadeProjects\windsurf-project"
echo.
echo Installing PHP dependencies...
composer install
echo.
echo Installing Node.js dependencies...
npm install
echo.
echo Dependencies installed successfully!
pause
goto menu

:clear_cache
cls
echo Clearing all caches...
cd /d "c:\Users\MOE\CascadeProjects\windsurf-project"
echo.
echo Clearing application cache...
php artisan cache:clear
echo Clearing configuration cache...
php artisan config:clear
echo Clearing route cache...
php artisan route:clear
echo Clearing view cache...
php artisan view:clear
echo.
echo All caches cleared!
pause
goto menu

:run_migrations
cls
echo Running database migrations...
cd /d "c:\Users\MOE\CascadeProjects\windsurf-project"
php artisan migrate
echo.
echo Migrations completed!
pause
goto menu

:exit
cls
echo Thank you for using Agricultural Medicine POS System!
echo.
timeout /t 2 >nul
exit
