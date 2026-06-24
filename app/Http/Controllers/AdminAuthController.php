<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AdminAuthController extends Controller
{
    /**
     * Handle admin login
     */
    public function login(Request $request)
    {
        $request->validate([
            'password' => 'required|string'
        ]);

        // Simple password check (you can enhance this with hashing)
        $adminPassword = env('ADMIN_PASSWORD', 'admin123');

        if ($request->password === $adminPassword) {
            // Set admin session
            session(['admin_authenticated' => true]);
            
            return response()->json([
                'success' => true,
                'message' => 'Login successful',
                'redirect' => '/admin'
            ]);
        }

        return response()->json([
            'success' => false,
            'message' => 'Invalid password'
        ], 401);
    }

    /**
     * Handle admin logout
     */
    public function logout(Request $request)
    {
        session()->forget('admin_authenticated');
        
        return redirect('/')->with('success', 'Logged out successfully');
    }

    /**
     * Check if admin is authenticated
     */
    public function check()
    {
        return response()->json([
            'authenticated' => session()->has('admin_authenticated')
        ]);
    }
}
