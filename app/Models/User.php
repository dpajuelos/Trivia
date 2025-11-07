<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Model;

class User extends Model
{
    use HasFactory;

    protected $fillable = [
        'nombres',
        'apellidos',
        'carrera',
        'universidad',
    ];

    public function triviaSessions(): HasMany
    {
        return $this->hasMany(TriviaSession::class);
    }
}