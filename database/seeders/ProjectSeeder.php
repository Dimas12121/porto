<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\PortfolioItem;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        $projects = [
            [
                'title' => 'Absensi System',
                'desc' => 'Employee Attendance Management System',
                'type' => 'project',
                'link' => 'https://absensi.brodims.my.id',
                'image' => 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop'
            ],
            [
                'title' => 'Brodims Portfolio',
                'desc' => 'Personal Portfolio Website',
                'type' => 'project',
                'link' => 'https://brodims.my.id',
                'image' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop'
            ],
            [
                'title' => 'Drone Management',
                'desc' => 'Drone Fleet Management System',
                'type' => 'project',
                'link' => 'https://drone.brodims.my.id',
                'image' => 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&h=600&fit=crop'
            ],
            [
                'title' => 'Escape Road Game',
                'desc' => 'Interactive Racing Game',
                'type' => 'project',
                'link' => 'https://escaperoad.brodims.my.id',
                'image' => 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop'
            ],
            [
                'title' => 'Food Ordering',
                'desc' => 'Online Food Delivery Platform',
                'type' => 'project',
                'link' => 'https://food.brodims.my.id',
                'image' => 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop'
            ],
            [
                'title' => 'Games Portal',
                'desc' => 'Online Gaming Platform',
                'type' => 'project',
                'link' => 'https://games.brodims.my.id',
                'image' => 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=600&fit=crop'
            ],
            [
                'title' => 'Halaqah System',
                'desc' => 'Islamic Study Circle Management',
                'type' => 'project',
                'link' => 'https://halaqah.brodims.my.id',
                'image' => 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=800&h=600&fit=crop'
            ],
            [
                'title' => 'H-Nutrion',
                'desc' => 'Health & Nutrition Tracking App',
                'type' => 'project',
                'link' => 'https://hnutrion.brodims.my.id',
                'image' => 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=600&fit=crop'
            ],
            [
                'title' => 'Kakulator',
                'desc' => 'Advanced Calculator Application',
                'type' => 'project',
                'link' => 'https://kakulator.brodims.my.id',
                'image' => 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=800&h=600&fit=crop'
            ],
            [
                'title' => 'Numnum Game',
                'desc' => 'Number Puzzle Game',
                'type' => 'project',
                'link' => 'https://numnum.brodims.my.id',
                'image' => 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=800&h=600&fit=crop'
            ],
            [
                'title' => 'Thorper',
                'desc' => 'Project Management Tool',
                'type' => 'project',
                'link' => 'https://thorper.brodims.my.id',
                'image' => 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop'
            ]
        ];

        foreach ($projects as $project) {
            PortfolioItem::create($project);
        }
    }
}
