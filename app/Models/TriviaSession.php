<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Model;

class TriviaSession extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'nivel_actual_id',
        'puntaje_total',
        'multiplicador',
        'estado',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function nivelActual(): BelongsTo
    {
        return $this->belongsTo(Level::class, 'nivel_actual_id');
    }

    public function userAnswers(): HasMany
    {
        return $this->hasMany(UserAnswer::class);
    }
}