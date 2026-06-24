<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\PortfolioItem;

class CertificateSeeder extends Seeder
{
    public function run(): void
    {
        $certificates = [
            [
                'title' => 'Certificate 1',
                'desc' => 'Professional Certificate',
                'type' => 'certificate',
                'link' => 'https://drive.google.com/file/d/1xp9DGlubRbiwn12d9YcIuymeU9IlRpFd/view',
                'image' => 'https://drive.google.com/uc?export=view&id=1xp9DGlubRbiwn12d9YcIuymeU9IlRpFd'
            ],
            [
                'title' => 'Certificate 2',
                'desc' => 'Professional Certificate',
                'type' => 'certificate',
                'link' => 'https://drive.google.com/file/d/1N12kJRo9rOqxJugaXr1AhUnEyBX44wrr/view',
                'image' => 'https://drive.google.com/uc?export=view&id=1N12kJRo9rOqxJugaXr1AhUnEyBX44wrr'
            ],
            [
                'title' => 'Certificate 3',
                'desc' => 'Professional Certificate',
                'type' => 'certificate',
                'link' => 'https://drive.google.com/file/d/1gNwQBXkMuimopvTOiIuDm-qjiMVKQscP/view',
                'image' => 'https://drive.google.com/uc?export=view&id=1gNwQBXkMuimopvTOiIuDm-qjiMVKQscP'
            ],
            [
                'title' => 'Certificate 4',
                'desc' => 'Professional Certificate',
                'type' => 'certificate',
                'link' => 'https://drive.google.com/file/d/1kdwfF9b21YiZQcACS9dmXbRPDrEITOW1/view',
                'image' => 'https://drive.google.com/uc?export=view&id=1kdwfF9b21YiZQcACS9dmXbRPDrEITOW1'
            ]
        ];

        foreach ($certificates as $cert) {
            PortfolioItem::create($cert);
        }
    }
}
