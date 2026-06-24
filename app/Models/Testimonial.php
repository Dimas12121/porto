<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
    protected $fillable = ['name', 'position', 'rating', 'text', 'approved'];
    
    protected $casts = [
        'approved' => 'boolean',
    ];
}
