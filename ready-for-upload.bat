@echo off
echo ==========================================
echo Preparing Laravel for Root public_html
echo ==========================================
echo.

REM 1. Move public contents to root
echo Moving public contents to root...
xcopy /E /Y public\* .
echo [OK] Public contents copied to root.

REM 2. Instructions
echo.
echo READY! 
echo.
echo Panduan Upload:
echo 1. Upload SEMUA file di folder ini ke public_html.
echo 2. Edit .env di hosting (set APP_URL, DB, dll).
echo 3. Buka domainanda.com/hosting-setup.php untuk setup awal.
echo 4. Hapus hosting-setup.php setelah selesai.
echo.
pause
