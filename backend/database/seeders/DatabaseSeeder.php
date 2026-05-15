<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        if (Schema::hasTable('services') && DB::table('services')->count() === 0) {
            DB::table('services')->insert([
                [
                    'title' => 'Screen replacement',
                    'description' => 'OEM-grade parts, same-day when parts are in stock.',
                    'price_estimate' => 'From 89 €',
                    'category' => 'Display',
                    'is_active' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'title' => 'Battery replacement',
                    'description' => 'Restore full-day battery life with a new cell.',
                    'price_estimate' => 'From 59 €',
                    'category' => 'Power',
                    'is_active' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'title' => 'Charging port repair',
                    'description' => 'Clean, repair, or replace the charge flex / port.',
                    'price_estimate' => 'From 49 €',
                    'category' => 'Connectivity',
                    'is_active' => true,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
            ]);
        }

        if (Schema::hasTable('gallery_items') && DB::table('gallery_items')->count() === 0) {
            DB::table('gallery_items')->insert([
                [
                    'title' => 'Before / after — cracked iPhone',
                    'description' => 'Example repair outcome.',
                    'image_url' => 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
                    'category' => 'Display',
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
            ]);
        }

        if (Schema::hasTable('faqs') && DB::table('faqs')->count() === 0) {
            DB::table('faqs')->insert([
                [
                    'question' => 'How long does a repair take?',
                    'answer' => 'Many common repairs are done the same day. We will confirm timing when you book.',
                    'sort_order' => 1,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'question' => 'Do you offer a warranty?',
                    'answer' => 'Yes — parts and workmanship are covered for a limited period. Ask in store for details.',
                    'sort_order' => 2,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
            ]);
        }
    }
}
