<?php

namespace Database\Seeders;

use App\Models\Level;
use Illuminate\Database\Seeder;

class LevelsSeeder extends Seeder
{
    public function run(): void
    {
        $niveles = [
            ['nombre' => 'Fácil', 'orden' => 1],
            ['nombre' => 'Medio', 'orden' => 2],
            ['nombre' => 'Difícil', 'orden' => 3],
        ];

        foreach ($niveles as $nivel) {
            Level::firstOrCreate($nivel);
        }
    }
}
