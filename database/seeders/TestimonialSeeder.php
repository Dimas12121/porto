<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TestimonialSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $testimonials = [
            [
                'name' => 'Budi Santoso',
                'position' => 'CEO, PT Digital Nusantara',
                'rating' => 5,
                'text' => 'Dimas sangat profesional dalam mengerjakan website perusahaan kami. Hasil kerjanya melampaui ekspektasi dan tepat waktu. Highly recommended!',
                'approved' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Rina Wijaya',
                'position' => 'Marketing Manager, Tokopedia',
                'rating' => 5,
                'text' => 'Bekerja dengan Dimas sangat menyenangkan. Dia memahami kebutuhan bisnis kami dan memberikan solusi yang tepat. Website yang dibuatnya sangat user-friendly.',
                'approved' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Ahmad Fauzi',
                'position' => 'Product Owner, Gojek',
                'rating' => 5,
                'text' => 'Developer yang sangat kompeten! Dimas berhasil mengimplementasikan fitur-fitur kompleks dengan clean code. Pasti akan bekerja sama lagi di project berikutnya.',
                'approved' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        \App\Models\Testimonial::insert($testimonials);
    }
}
