<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('levels', function (Blueprint $table) {
            $table->id();
            $table->enum('nombre', ['fácil', 'medio', 'difícil']);
            $table->tinyInteger('orden')->unique();
            $table->timestamps();
        });

        // Insertar los niveles por defecto
        DB::table('levels')->insert([
            ['nombre' => 'fácil', 'orden' => 1, 'created_at' => now(), 'updated_at' => now()],
            ['nombre' => 'medio', 'orden' => 2, 'created_at' => now(), 'updated_at' => now()],
            ['nombre' => 'difícil', 'orden' => 3, 'created_at' => now(), 'updated_at' => now()],
        ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('levels');
    }
};