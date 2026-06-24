# Admin Middleware Documentation

## Overview
Middleware untuk proteksi halaman admin dan API endpoints yang memerlukan autentikasi admin.

## Features
✅ Session-based authentication
✅ Protected admin routes
✅ Protected API endpoints
✅ Login/Logout functionality
✅ Automatic redirect untuk unauthorized access

## Configuration

### 1. Admin Password
Set password admin di file `.env`:
```env
ADMIN_PASSWORD=admin123
```

### 2. Middleware Registration
Middleware sudah terdaftar di `bootstrap/app.php` dengan alias `admin`.

## Routes

### Public Routes
- `GET /` - Homepage
- `POST /admin/login` - Admin login
- `GET /api/portfolio/{type}` - Get portfolio items (public)
- `GET /api/testimonials` - Get approved testimonials (public)
- `POST /api/testimonials` - Submit new testimonial (public)

### Protected Routes (Require Admin Auth)
- `GET /admin` - Admin dashboard
- `POST /admin/logout` - Admin logout
- `POST /api/portfolio` - Create portfolio item
- `POST /api/portfolio/{id}` - Update portfolio item
- `DELETE /api/portfolio/{id}` - Delete portfolio item
- `GET /api/testimonials/all` - Get all testimonials (including pending)
- `POST /api/testimonials/{id}/approve` - Approve testimonial
- `DELETE /api/testimonials/{id}` - Delete testimonial

## Usage

### Login Flow
1. User clicks admin button on homepage
2. Modal appears with password input
3. User enters password
4. JavaScript sends POST request to `/admin/login`
5. Server validates password
6. If valid: session created, redirect to `/admin`
7. If invalid: error message shown

### Logout Flow
1. User clicks logout button in admin panel
2. Confirmation dialog appears
3. JavaScript sends POST request to `/admin/logout`
4. Server destroys session
5. Redirect to homepage

### Middleware Protection
```php
// In routes/web.php
Route::middleware(['admin'])->group(function () {
    Route::get('/admin', function () {
        return view('admin');
    });
});
```

## Security Notes
- Password stored in `.env` file (not in code)
- Session-based authentication
- CSRF protection enabled
- Automatic redirect for unauthorized access
- API returns 401 for unauthorized requests

## Files Modified
1. `app/Http/Middleware/AdminAccess.php` - Middleware logic
2. `app/Http/Controllers/AdminAuthController.php` - Auth controller
3. `bootstrap/app.php` - Middleware registration
4. `routes/web.php` - Protected routes
5. `public/js/script.js` - Login functionality
6. `public/js/admin.js` - Logout functionality
7. `.env` - Admin password configuration

## Testing
1. Try accessing `/admin` without login → Should redirect to homepage
2. Login with correct password → Should access admin panel
3. Try API endpoints without auth → Should return 401
4. Logout → Should destroy session and redirect

## Default Credentials
- Password: `admin123` (changeable in `.env`)
