<?php

namespace App\Http\Controllers;

use App\Models\Testimonial;
use Illuminate\Http\Request;

class TestimonialController extends Controller
{
    public function index()
    {
        // Only return approved testimonials for public view
        return response()->json(Testimonial::where('approved', true)->latest()->get());
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'position' => 'required|string|max:255',
            'rating' => 'required|integer|min:1|max:5',
            'text' => 'required|string|max:1000'
        ]);

        $testimonial = Testimonial::create([
            'name' => $request->name,
            'position' => $request->position,
            'rating' => $request->rating,
            'text' => $request->text,
            'approved' => false // Requires admin approval
        ]);

        return response()->json([
            'message' => 'Testimonial submitted successfully! It will be visible after admin approval.',
            'testimonial' => $testimonial
        ], 201);
    }

    public function approve($id)
    {
        $testimonial = Testimonial::findOrFail($id);
        $testimonial->approved = true;
        $testimonial->save();

        return response()->json([
            'message' => 'Testimonial approved successfully',
            'testimonial' => $testimonial
        ]);
    }

    public function destroy($id)
    {
        $testimonial = Testimonial::findOrFail($id);
        $testimonial->delete();

        return response()->json(['message' => 'Testimonial deleted successfully']);
    }
    
    public function all()
    {
        // For admin panel - return all testimonials
        return response()->json(Testimonial::latest()->get());
    }
}

