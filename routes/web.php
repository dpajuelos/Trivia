<?php
use App\Http\Controllers\TriviaController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

// Trivia
Route::get('/', [TriviaController::class, 'index'])->name('trivia.index');
Route::get('/trivia', [TriviaController::class, 'index'])->name('trivia.index');
Route::post('/trivia/start', [TriviaController::class, 'start'])->name('trivia.start');
Route::get('/trivia/play/{session}', [TriviaController::class, 'play'])->name('trivia.play');
Route::post('/trivia/answer/{session}', [TriviaController::class, 'answer'])->name('trivia.answer');
Route::get('/trivia/bonus/{session}', [TriviaController::class, 'bonus'])->name('trivia.bonus');
Route::post('/trivia/answer-bonus/{session}', [TriviaController::class, 'answerBonus'])->name('trivia.answer.bonus');
Route::get('/trivia/result/{session}', [TriviaController::class, 'result'])->name('trivia.result');
Route::get('/trivia/ranking', [TriviaController::class, 'ranking'])->name('trivia.ranking');
Route::get('/trivia/leaderboard', [TriviaController::class, 'leaderboard'])->name('trivia.leaderboard');
Route::get('/trivia/estadisticas', [TriviaController::class, 'estadisticas'])->name('trivia.estadisticas');
