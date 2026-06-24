@echo off
echo ==========================================
echo Preparing Laravel for public_html hosting
echo ==========================================
echo.

REM 1. Optimize for production
echo Optimizing for production...
call composer install --optimize-autoloader --no-dev
echo [OK] Composer dependencies installed
echo.

REM 2. Clear cache
echo Clearing cache...
call php artisan config:clear
call php artisan cache:clear
call php artisan route:clear
call php artisan view:clear
echo [OK] Cache cleared
echo.

REM 3. Generate key if needed
echo Checking APP_KEY...
call php artisan key:generate --force
echo [OK] APP_KEY checked
echo.

REM 4. Cache for production
echo Creating production cache...
call php artisan config:cache
call php artisan route:cache
call php artisan view:cache
echo [OK] Production cache created
echo.

REM 5. Create modified index.php
echo Creating modified index.php...
(
echo ^<?php
echo.
echo use Illuminate\Http\Request;
echo.
echo define^('LARAVEL_START', microtime^(true^)^);
echo.
echo // Determine if the application is in maintenance mode...
echo if ^(file_exists^($maintenance = __DIR__.'/../laravel-app/storage/framework/maintenance.php'^)^) {
echo     require $maintenance;
echo }
echo.
echo // Register the Composer autoloader...
echo require __DIR__.'/../laravel-app/vendor/autoload.php';
echo.
echo // Bootstrap Laravel and handle the request...
echo ^(require_once __DIR__.'/../laravel-app/bootstrap/app.php'^)
echo     -^>handleRequest^(Request::capture^(^)^);
) > public\index.php.hosting
echo [OK] Modified index.php created
echo.

REM 6. Create deployment instructions
echo Creating deployment instructions...
(
echo DEPLOYMENT INSTRUCTIONS
echo =======================
echo.
echo 1. UPLOAD STRUCTURE:
echo    - Upload ALL files EXCEPT 'public' folder to: /home/username/laravel-app/
echo    - Upload ONLY contents of 'public' folder to: /home/username/public_html/
echo.
echo 2. REPLACE index.php:
echo    - Delete public_html/index.php
echo    - Rename public_html/index.php.hosting to index.php
echo.
echo 3. CONFIGURE .env:
echo    - Edit laravel-app/.env
echo    - Set APP_ENV=production
echo    - Set APP_DEBUG=false
echo    - Set APP_URL=https://yourdomain.com
echo    - Configure database credentials
echo.
echo 4. RUN COMMANDS via SSH:
echo    cd /home/username/laravel-app
echo    php artisan key:generate
echo    php artisan migrate --force
echo    php artisan storage:link
echo    php artisan config:cache
echo.
echo 5. SET PERMISSIONS:
echo    chmod -R 755 storage
echo    chmod -R 755 bootstrap/cache
echo.
echo 6. CREATE DATABASE:
echo    - Create MySQL database via cPanel
echo    - Update credentials in .env
echo.
echo FILES READY FOR UPLOAD!
echo.
echo Read HOSTING_SETUP_GUIDE.md for detailed instructions.
) > DEPLOYMENT_INSTRUCTIONS.txt
echo [OK] Instructions created
echo.

echo ==========================================
echo [SUCCESS] Project ready for hosting!
echo ==========================================
echo.
echo Next steps:
echo 1. Read DEPLOYMENT_INSTRUCTIONS.txt
echo 2. Read HOSTING_SETUP_GUIDE.md for detailed guide
echo 3. Upload files to hosting
echo 4. Configure .env
echo 5. Run post-deployment commands
echo.
pause
