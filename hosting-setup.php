<?php
/**
 * Hosting Setup Helper for public_html
 * Run this file once after uploading to your hosting: yourdomain.com/hosting-setup.php
 */

echo "<h2>Laravel Hosting Setup Helper</h2>";

// 1. Create Storage Link
echo "Creating storage link... ";
$target = __DIR__ . '/storage/app/public';
$link = __DIR__ . '/storage_link';

if (file_exists($link)) {
    echo "Link already exists. <br>";
} else {
    if (symlink($target, $link)) {
        echo "<span style='color:green'>Success!</span> Created 'storage_link'.<br>";
        echo "<b>Note:</b> Please update your STORAGE_URL in portfolio.blade.php to use '/storage_link' instead of '/storage'.<br>";
    } else {
        echo "<span style='color:red'>Failed!</span> Try manual link or contact support.<br>";
    }
}

// 2. Set Permissions
echo "Setting permissions... ";
$paths = [
    'storage',
    'bootstrap/cache',
];

foreach ($paths as $path) {
    $fullPath = __DIR__ . '/' . $path;
    if (file_exists($fullPath)) {
        chmod($fullPath, 0775);
        echo "Set 775 for $path. ";
    }
}
echo "<br>";

// 3. Clear Cache
echo "Clearing cache... ";
try {
    // We need to bootstrap laravel for this, or just delete files
    function deleteFiles($dir) {
        if (!is_dir($dir)) return;
        $files = glob($dir . '/*');
        foreach ($files as $file) {
            if (is_file($file) && basename($file) != '.gitignore') unlink($file);
        }
    }
    
    deleteFiles(__DIR__ . '/storage/framework/cache/data');
    deleteFiles(__DIR__ . '/storage/framework/views');
    deleteFiles(__DIR__ . '/storage/framework/sessions');
    echo "<span style='color:green'>Success!</span><br>";
} catch (Exception $e) {
    echo "<span style='color:red'>Failed!</span> " . $e->getMessage() . "<br>";
}

echo "<br><b>Setup Complete!</b> Please delete this file for security.";
