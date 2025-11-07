<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('trivia_sessions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('nivel_actual_id')->constrained('levels');
            $table->integer('puntaje_total')->default(0);
            $table->decimal('multiplicador', 2, 1)->default(1.0);
            $table->enum('estado', ['en curso', 'finalizada'])->default('en curso');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('trivia_sessions');
    }
};