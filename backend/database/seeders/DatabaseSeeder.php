<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->create(['name' => 'Admin Grafista', 'email' => 'admin@grafista.id', 'password' => 'password']);

        $products = [
            ['Netflix', 'Streaming film dan serial favorit tanpa batas.', 35000, 12],
            ['Spotify', 'Musik bebas iklan dengan kualitas audio tinggi.', 25000, 8],
            ['Canva Pro', 'Buat desain profesional lebih cepat dan mudah.', 30000, 0],
            ['YouTube Premium', 'Nikmati video tanpa iklan dan YouTube Music.', 40000, 5],
            ['Claude API', 'Akses AI cerdas untuk pekerjaan sehari-hari.', 45000, 9],
            ['ChatGPT AI', 'Asisten AI untuk ide, tulisan, dan analisis.', 50000, 7],
            ['ElevenLabs', 'Suara AI realistis untuk setiap kebutuhan.', 55000, 3],
            ['Disney+ Premium', 'Cerita ikonik untuk semua anggota keluarga.', 38000, 0],
        ];

        foreach ($products as [$name, $description, $price, $stock]) {
            $product = Product::create(['name' => $name, 'slug' => Str::slug($name), 'description' => $description, 'status' => 'ACTIVE']);
            $product->packages()->create(['name' => '1 Bulan', 'duration_label' => '1 bulan', 'duration_value' => 1, 'duration_unit' => 'MONTH', 'price' => $price, 'stock' => $stock, 'status' => 'ACTIVE']);
        }
    }
}
