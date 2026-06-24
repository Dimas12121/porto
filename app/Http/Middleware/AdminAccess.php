<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminAccess
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        // Check if admin session exists
        if (!session()->has('admin_authenticated')) {
            // If it's an API request, return JSON
            if ($request->expectsJson()) {
                return response()->json([
                    'message' => 'Unauthorized. Admin access required.'
                ], 401);
            }
            
            // Otherwise redirect to home with error
            return redirect('/')->with('error', 'Unauthorized access. Please login as admin.');
        }
        
        return $next($request);
    }
}
