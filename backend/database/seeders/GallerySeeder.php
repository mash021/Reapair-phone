<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class GallerySeeder extends Seeder
{
    public function run(): void
    {
        if (! Schema::hasTable('gallery_items')) {
            return;
        }

        DB::table('gallery_items')->delete();

        $now = now();

        DB::table('gallery_items')->insert([
            [
                'title' => 'iPhone 15 Pro Max — OLED display',
                'description' => 'Cracked Ceramic Shield and OLED panel replaced. True Tone and Face ID tested before handover.',
                'image_url' => 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&q=80',
                'category' => 'Apple',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'title' => 'Samsung Galaxy S24 Ultra — curved screen',
                'description' => 'Shattered curved AMOLED restored with a calibrated panel. S Pen slot and ultrasonic fingerprint checked.',
                'image_url' => 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&q=80',
                'category' => 'Samsung',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'title' => 'Google Pixel 8 Pro — battery service',
                'description' => 'Swollen cell removed and replaced. Battery health and fast-charge verified on the latest Pixel build.',
                'image_url' => 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&q=80',
                'category' => 'Google',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'title' => 'iPhone 14 — charging port repair',
                'description' => 'Intermittent USB-C charge fixed with port cleaning and flex replacement. Data sync confirmed.',
                'image_url' => 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&q=80',
                'category' => 'Apple',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'title' => 'Xiaomi 13 Pro — camera module',
                'description' => 'Scratched rear lens glass replaced and Leica camera stack realigned. Autofocus and OIS recalibrated.',
                'image_url' => 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=800&q=80',
                'category' => 'Xiaomi',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'title' => 'OnePlus 12 — liquid damage recovery',
                'description' => 'Water-exposed board cleaned under microscope. Power rails tested; display and speakers brought back online.',
                'image_url' => 'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800&q=80',
                'category' => 'OnePlus',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'title' => 'iPhone SE (3rd gen) — display swap',
                'description' => 'Compact 4.7" Retina HD panel replaced. Home button, Touch ID, and haptics checked after assembly.',
                'image_url' => 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80',
                'category' => 'Apple',
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'title' => 'Samsung Galaxy A54 — screen replacement',
                'description' => 'Mid-range Super AMOLED renewed with quality parts. Proximity sensor and earpiece tested for calls.',
                'image_url' => 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
                'category' => 'Samsung',
                'created_at' => $now,
                'updated_at' => $now,
            ],
        ]);
    }
}
