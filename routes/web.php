<?php

use App\Http\Controllers\PortfolioItemController;
use App\Http\Controllers\TestimonialController;
use App\Http\Controllers\AdminAuthController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('portfolio');
});

// Admin Authentication Routes
Route::post('/admin/login', [AdminAuthController::class, 'login'])->name('admin.login');
Route::post('/admin/logout', [AdminAuthController::class, 'logout'])->name('admin.logout');
Route::get('/admin/check', [AdminAuthController::class, 'check'])->name('admin.check');

// Protected Admin Route
Route::middleware(['admin'])->group(function () {
    Route::get('/admin', function () {
        return view('admin');
    })->name('admin.dashboard');
});

// API Routes
Route::prefix('api')->group(function () {
    // Public routes
    Route::get('/portfolio/{type?}', [PortfolioItemController::class, 'index']);
    Route::get('/testimonials', [TestimonialController::class, 'index']);
    Route::post('/testimonials', [TestimonialController::class, 'store']);
    
    // Protected admin routes
    Route::middleware(['admin'])->group(function () {
        Route::post('/portfolio', [PortfolioItemController::class, 'store']);
        Route::post('/portfolio/{id}', [PortfolioItemController::class, 'update']);
        Route::delete('/portfolio/{id}', [PortfolioItemController::class, 'destroy']);
        
        Route::get('/testimonials/all', [TestimonialController::class, 'all']);
        Route::post('/testimonials/{id}/approve', [TestimonialController::class, 'approve']);
        Route::delete('/testimonials/{id}', [TestimonialController::class, 'destroy']);
    });
});
