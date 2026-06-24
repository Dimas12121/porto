#!/bin/bash

# Script untuk menyiapkan Laravel project untuk hosting di public_html
# Struktur: /home/username/laravel-app (core files)
#          /home/username/public_html (public files only)

echo "=========================================="
echo "Preparing Laravel for public_html hosting"
echo "=========================================="

# 1. Create backup
echo "Creating backup..."
timestamp=$(date +%Y%m%d_%H%M%S)
mkdir -p ../backups
tar -czf ../backups/portfolio_backup_$timestamp.tar.gz .
echo "✓ Backup created: ../backups/portfolio_backup_$timestamp.tar.gz"

# 2. Optimize for production
echo ""
echo "Optimizing for production..."

# Install dependencies
composer install --optimize-autoloader --no-dev
echo "✓ Composer dependencies installed"

# Clear and cache config
php artisan config:clear
php artisan cache:clear
php artisan route:clear
php artisan view:clear
echo "✓ Cache cleared"

# Generate key if not exists
if ! grep -q "APP_KEY=base64:" .env; then
    php artisan key:generate
    echo "✓ APP_KEY generated"
fi

# Cache for production
php artisan config:cache
php artisan route:cache
php artisan view:cache
echo "✓ Production cache created"

# 3. Set proper permissions
echo ""
echo "Setting permissions..."
chmod -R 755 storage
chmod -R 755 bootstrap/cache
find storage -type f -exec chmod 644 {} \;
find bootstrap/cache -type f -exec chmod 644 {} \;
echo "✓ Permissions set"

# 4. Create storage link
php artisan storage:link
echo "✓ Storage link created"

# 5. Create deployment info file
echo ""
echo "Creating deployment info..."
cat > DEPLOYMENT_INFO.txt << EOF
Laravel Project Deployment Information
======================================

Deployment Date: $(date)
Laravel Version: $(php artisan --version)
PHP Version: $(php -v | head -n 1)

IMPORTANT NOTES:
===============

1. Upload Structure:
   - Upload ALL files EXCEPT 'public' folder to: /home/username/laravel-app/
   - Upload ONLY contents of 'public' folder to: /home/username/public_html/

2. After Upload, Edit public_html/index.php:
   Change these lines:
   
   FROM:
   require __DIR__.'/../vendor/autoload.php';
   \$app = require_once __DIR__.'/../bootstrap/app.php';
   
   TO:
   require __DIR__.'/../laravel-app/vendor/autoload.php';
   \$app = require_once __DIR__.'/../laravel-app/bootstrap/app.php';

3. Run these commands via SSH:
   cd /home/username/laravel-app
   php artisan key:generate
   php artisan migrate --force
   php artisan storage:link
   php artisan config:cache

4. Set Environment:
   - Edit /home/username/laravel-app/.env
   - Set APP_ENV=production
   - Set APP_DEBUG=false
   - Set APP_URL=https://yourdomain.com
   - Configure database credentials

5. File Permissions:
   chmod -R 755 /home/username/laravel-app/storage
   chmod -R 755 /home/username/laravel-app/bootstrap/cache

Files Ready for Upload!
======================
EOF

echo "✓ Deployment info created"

# 6. Create modified index.php for public_html
echo ""
echo "Creating modified index.php..."
cat > public/index.php.hosting << 'EOF'
<?php

use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

// Determine if the application is in maintenance mode...
if (file_exists($maintenance = __DIR__.'/../laravel-app/storage/framework/maintenance.php')) {
    require $maintenance;
}

// Register the Composer autoloader...
require __DIR__.'/../laravel-app/vendor/autoload.php';

// Bootstrap Laravel and handle the request...
(require_once __DIR__.'/../laravel-app/bootstrap/app.php')
    ->handleRequest(Request::capture());
EOF

echo "✓ Modified index.php created (public/index.php.hosting)"

echo ""
echo "=========================================="
echo "✓ Project ready for hosting!"
echo "=========================================="
echo ""
echo "Next steps:"
echo "1. Read DEPLOYMENT_INFO.txt for instructions"
echo "2. Upload files to hosting"
echo "3. Configure .env file"
echo "4. Run post-deployment commands"
echo ""
