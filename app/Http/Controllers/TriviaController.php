<?php

namespace App\Http\Controllers;

use App\Models\Answer;
use App\Models\Level;
use App\Models\Question;
use App\Models\TriviaSession;
use App\Models\User;
use App\Models\UserAnswer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class TriviaController extends Controller
{
    /**
     * Página inicial de la trivia
     */
    public function index()
    {
        return Inertia::render('Trivia/Start');
    }

    /**
     * Inicia una nueva trivia (crea usuario y sesión)
     */
    public function start(Request $request)
    {
        $validated = $request->validate([
            'nombres' => 'required|string|max:100',
            'apellidos' => 'required|string|max:100',
            'carrera' => 'required|string|max:100',
            'universidad' => 'required|string|max:150',
        ]);

        DB::beginTransaction();
        try {
            // Crear usuario
            $user = User::create($validated);

            // Nivel inicial
            $nivelFacil = Level::where('orden', 1)->first();

            if (!$nivelFacil) {
                throw new \Exception('No se encontró el nivel inicial');
            }

            // Crear sesión
            $session = TriviaSession::create([
                'user_id' => $user->id,
                'nivel_actual_id' => $nivelFacil->id,
                'puntaje_total' => 0,
                'multiplicador' => 1.0,
                'estado' => 'en curso',
            ]);

            DB::commit();

            return redirect()->route('trivia.play', ['session' => $session->id]);
        } catch (\Exception $e) {
            DB::rollBack();
            \Log::error('Error en trivia start: ' . $e->getMessage());
            return back()->withErrors(['error' => 'Error al iniciar la trivia: ' . $e->getMessage()]);
        }
    }

    /**
     * Jugar una sesión existente
     */
    public function play(TriviaSession $session)
    {
        // Validación básica de sesión activa (sin validaciones restrictivas de referer)
        if (!$session || $session->estado === 'finalizada') {
            return redirect()->route('trivia.result', ['session' => $session->id]);
        }

        $totalRespondidas = $session->userAnswers()->count();
        $totalCorrectas = $session->userAnswers()->where('es_correcta', true)->count();

        // Si ya contestó 10 correctas, ir a bonus
        if ($totalCorrectas >= 10) {
            return redirect()->route('trivia.bonus', ['session' => $session->id]);
        }

        // Si respondió 10 preguntas sin llegar a 10 correctas, finalizar
        if ($totalRespondidas >= 10) {
            $session->update(['estado' => 'finalizada']);
            return redirect()->route('trivia.result', ['session' => $session->id]);
        }

        // Verificar si hay preguntas por timeout (cuando se accede sin responder)
        $preguntasVistas = $session->preguntasVistas ?? [];
        if (request()->has('timeout') && request()->get('timeout') === '1') {
            // Marcar la pregunta anterior como perdida por tiempo si no fue respondida
            $ultimaPreguntaId = session('ultima_pregunta_id');
            if ($ultimaPreguntaId && !in_array($ultimaPreguntaId, $session->userAnswers->pluck('question_id')->toArray())) {
                // Crear registro de respuesta perdida por tiempo
                UserAnswer::create([
                    'trivia_session_id' => $session->id,
                    'question_id' => $ultimaPreguntaId,
                    'answer_id' => null,  // Sin respuesta
                    'es_correcta' => false,
                    'puntos_obtenidos' => 0,
                ]);

                // Resetear multiplicador por fallar
                $session->update(['multiplicador' => 1.0]);

                // Recalcular contadores
                $totalRespondidas = $session->userAnswers()->count();
                if ($totalRespondidas >= 10) {
                    $session->update(['estado' => 'finalizada']);
                    return redirect()->route('trivia.result', ['session' => $session->id]);
                }
            }
        }

        $respondidas = $session->userAnswers->pluck('question_id');
        $preguntasDisponibles = Question::where('level_id', $session->nivel_actual_id)
            ->whereNotIn('id', $respondidas)
            ->inRandomOrder()
            ->limit(5)
            ->get();

        $pregunta = $preguntasDisponibles->random() ?? null;

        // Si no hay más preguntas en el nivel actual, buscar en otros niveles
        // pero priorizar niveles adyacentes con mejor selección aleatoria
        if (!$pregunta) {
            $nivelActual = $session->nivelActual;

            // Intentar nivel siguiente
            if ($nivelActual->orden < 3) {
                $nivelSiguiente = Level::where('orden', $nivelActual->orden + 1)->first();
                if ($nivelSiguiente) {
                    $preguntasDisponibles = Question::where('level_id', $nivelSiguiente->id)
                        ->whereNotIn('id', $respondidas)
                        ->inRandomOrder()
                        ->limit(5)
                        ->get();
                    $pregunta = $preguntasDisponibles->random() ?? null;
                }
            }

            // Si aún no encuentra, intentar nivel anterior
            if (!$pregunta && $nivelActual->orden > 1) {
                $nivelAnterior = Level::where('orden', $nivelActual->orden - 1)->first();
                if ($nivelAnterior) {
                    $preguntasDisponibles = Question::where('level_id', $nivelAnterior->id)
                        ->whereNotIn('id', $respondidas)
                        ->inRandomOrder()
                        ->limit(5)
                        ->get();
                    $pregunta = $preguntasDisponibles->random() ?? null;
                }
            }

            // Como último recurso, buscar en cualquier nivel
            if (!$pregunta) {
                $preguntasDisponibles = Question::whereNotIn('id', $respondidas)
                    ->inRandomOrder()
                    ->limit(10)
                    ->get();
                $pregunta = $preguntasDisponibles->random() ?? null;
            }
        }

        // Si no hay más preguntas disponibles, finalizar
        if (!$pregunta) {
            $session->update(['estado' => 'finalizada']);
            return redirect()->route('trivia.result', ['session' => $session->id]);
        }

        // Guardar ID de la pregunta actual en sesión para control de timeout
        session(['ultima_pregunta_id' => $pregunta->id]);

        return Inertia::render('Trivia/Question', [
            'session' => $session->load('user', 'nivelActual'),
            'pregunta' => $pregunta->load('answers', 'level'),
            'progreso' => [
                'respondidas' => $totalRespondidas,
                'correctas' => $totalCorrectas,
                'nivel_actual' => $session->nivelActual->nombre,
                'multiplicador' => $session->multiplicador,
                'puntaje' => $session->puntaje_total,
            ]
        ]);
    }

    /**
     * Procesar una respuesta
     */
    public function answer(Request $request, TriviaSession $session)
    {
        // Verificar que la sesión esté activa
        if ($session->estado === 'finalizada') {
            return redirect()->route('trivia.result', ['session' => $session->id]);
        }

        $validated = $request->validate([
            'question_id' => 'required|exists:questions,id',
            'answer_id' => 'required|exists:answers,id',
        ]);

        DB::beginTransaction();
        try {
            // Verificar que no haya respondido ya esta pregunta
            $yaRespondio = UserAnswer::where('trivia_session_id', $session->id)
                ->where('question_id', $validated['question_id'])
                ->exists();

            if ($yaRespondio) {
                DB::rollBack();
                return redirect()->route('trivia.play', ['session' => $session->id]);
            }

            // Verificar que la pregunta corresponde a la última mostrada
            $ultimaPreguntaId = session('ultima_pregunta_id');
            if ($ultimaPreguntaId && $ultimaPreguntaId != $validated['question_id']) {
                DB::rollBack();
                return redirect()->route('trivia.play', ['session' => $session->id]);
            }

            $question = Question::find($validated['question_id']);
            $answer = Answer::find($validated['answer_id']);

            $esCorrecta = $answer->is_correct;
            $puntos = $esCorrecta ? 10 : 0;  // Puntuación base

            // LÓGICA DEL MULTIPLICADOR
            $nuevoMultiplicador = $session->multiplicador;

            if ($esCorrecta) {
                // Contar respuestas correctas consecutivas (incluyendo esta)
                $respuestasConsecutivas = $this->contarRespuestasCorrectasConsecutivas($session->id);

                // Si tiene 2 o más correctas consecutivas, aumentar multiplicador
                if ($respuestasConsecutivas >= 1 && $nuevoMultiplicador < 3.0) {
                    $nuevoMultiplicador = min(3.0, $nuevoMultiplicador + 0.5);
                }
            } else {
                // Si falla, multiplicador vuelve a x1
                $nuevoMultiplicador = 1.0;
            }

            // Guardar respuesta del usuario
            UserAnswer::create([
                'trivia_session_id' => $session->id,
                'question_id' => $question->id,
                'answer_id' => $answer->id,
                'es_correcta' => $esCorrecta,
                'puntos_obtenidos' => $puntos * $nuevoMultiplicador,
            ]);

            // LÓGICA DE NIVELES
            $nivelActualId = $session->nivel_actual_id;
            $nivelActual = $session->nivelActual;

            // Contar preguntas respondidas correctamente en el nivel actual
            $correctasEnNivelActual = UserAnswer::where('trivia_session_id', $session->id)
                ->whereHas('question', fn($q) => $q->where('level_id', $nivelActualId))
                ->where('es_correcta', true)
                ->count();

            // Determinar cambio de nivel
            if ($esCorrecta && $correctasEnNivelActual >= 3) {
                // Subir de nivel si contestó 3 correctas en el nivel actual
                $nivelSiguiente = Level::where('orden', '>', $nivelActual->orden)
                    ->orderBy('orden')
                    ->first();

                if ($nivelSiguiente) {
                    $nivelActualId = $nivelSiguiente->id;
                }
            } elseif (!$esCorrecta && $nivelActual->orden > 1) {
                // Bajar de nivel si falló (excepto si está en nivel 1)
                $nivelAnterior = Level::where('orden', '<', $nivelActual->orden)
                    ->orderByDesc('orden')
                    ->first();

                if ($nivelAnterior) {
                    $nivelActualId = $nivelAnterior->id;
                }
            }

            // Actualizar sesión
            $nuevoPuntaje = $session->puntaje_total + ($puntos * $nuevoMultiplicador);
            $session->update([
                'puntaje_total' => $nuevoPuntaje,
                'multiplicador' => $nuevoMultiplicador,
                'nivel_actual_id' => $nivelActualId,
            ]);

            // Verificar si completó las 10 preguntas correctas
            $totalCorrectas = UserAnswer::where('trivia_session_id', $session->id)
                ->where('es_correcta', true)
                ->count();

            // Verificar total de preguntas respondidas
            $totalRespondidas = UserAnswer::where('trivia_session_id', $session->id)->count();

            DB::commit();

            // Si respondió 10 correctas, ir a pregunta bonus
            if ($totalCorrectas >= 10) {
                return redirect()->route('trivia.bonus', ['session' => $session->id]);
            }

            // Si respondió 10 preguntas en total sin llegar a 10 correctas, finalizar
            if ($totalRespondidas >= 10) {
                $session->update(['estado' => 'finalizada']);
                return redirect()->route('trivia.result', ['session' => $session->id]);
            }

            return redirect()->route('trivia.play', ['session' => $session->id]);
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->withErrors(['error' => 'Error al procesar respuesta: ' . $e->getMessage()]);
        }
    }

    /**
     * Contar respuestas correctas consecutivas desde la última incorrecta
     */
    private function contarRespuestasCorrectasConsecutivas($sessionId)
    {
        $respuestas = UserAnswer::where('trivia_session_id', $sessionId)
            ->orderByDesc('id')
            ->get();

        $consecutivas = 0;
        foreach ($respuestas as $respuesta) {
            if ($respuesta->es_correcta) {
                $consecutivas++;
            } else {
                break;  // Se detiene en la primera incorrecta
            }
        }

        return $consecutivas;
    }

    /**
     * Validar que la sesión pertenece al usuario correcto (opcional)
     */
    private function validarSesion(TriviaSession $session, $userId = null)
    {
        if ($session->estado === 'finalizada') {
            return false;
        }

        // Aquí puedes agregar validaciones adicionales si implementas autenticación
        return true;
    }

    /**
     * Calcular estadísticas globales de la trivia
     */
    public function estadisticas()
    {
        $totalSesiones = TriviaSession::count();
        $sesionesCompletadas = TriviaSession::where('estado', 'finalizada')->count();
        $promedioCorrectas = UserAnswer::where('es_correcta', true)->count() / max($totalSesiones, 1);
        $mejorPuntaje = TriviaSession::max('puntaje_total') ?? 0;

        $estadisticasPorUniversidad = TriviaSession::with('user')
            ->where('estado', 'finalizada')
            ->get()
            ->groupBy('user.universidad')
            ->map(function ($sesiones) {
                return [
                    'participantes' => $sesiones->count(),
                    'promedio_puntaje' => $sesiones->avg('puntaje_total'),
                    'mejor_puntaje' => $sesiones->max('puntaje_total'),
                ];
            });

        return Inertia::render('Trivia/Estadisticas', [
            'totalSesiones' => $totalSesiones,
            'sesionesCompletadas' => $sesionesCompletadas,
            'promedioCorrectas' => round($promedioCorrectas, 1),
            'mejorPuntaje' => $mejorPuntaje,
            'estadisticasPorUniversidad' => $estadisticasPorUniversidad,
        ]);
    }

    /**
     * Mostrar la pregunta bonus (si aplica)
     */
    public function bonus(TriviaSession $session)
    {
        // Verificar que efectivamente merece la pregunta bonus
        $totalCorrectas = UserAnswer::where('trivia_session_id', $session->id)
            ->where('es_correcta', true)
            ->count();

        if ($totalCorrectas < 10) {
            return redirect()->route('trivia.play', ['session' => $session->id]);
        }

        // Verificar si ya respondió una pregunta bonus
        $yaRespondioBonus = UserAnswer::where('trivia_session_id', $session->id)
            ->whereHas('question.bonusQuestion')
            ->exists();

        if ($yaRespondioBonus) {
            $session->update(['estado' => 'finalizada']);
            return redirect()->route('trivia.result', ['session' => $session->id]);
        }

        // Buscar pregunta bonus usando la tabla bonus_questions
        $bonusQuestions = Question::whereHas('bonusQuestion')
            ->inRandomOrder()
            ->limit(5)
            ->get();

        $bonus = $bonusQuestions->random() ?? null;

        // Si no hay preguntas bonus, usar una pregunta difícil
        if (!$bonus) {
            $bonus = Question::whereHas('level', fn($q) => $q->where('nombre', 'difícil'))
                ->inRandomOrder()
                ->first();
        }

        if (!$bonus) {
            // Si no hay preguntas bonus ni difíciles, finalizar
            $session->update(['estado' => 'finalizada']);
            return redirect()->route('trivia.result', ['session' => $session->id]);
        }

        return Inertia::render('Trivia/Bonus', [
            'session' => $session->load('user', 'nivelActual'),
            'pregunta' => $bonus->load('answers', 'level'),
            'esBonus' => true,
        ]);
    }

    /**
     * Procesar respuesta bonus
     */
    public function answerBonus(Request $request, TriviaSession $session)
    {
        $validated = $request->validate([
            'question_id' => 'required|exists:questions,id',
            'answer_id' => 'required|exists:answers,id',
        ]);

        DB::beginTransaction();
        try {
            $question = Question::find($validated['question_id']);
            $answer = Answer::find($validated['answer_id']);

            $esCorrecta = $answer->is_correct;
            $puntos = $esCorrecta ? 50 : 0;  // Puntos bonus más altos

            // Para pregunta bonus, usar multiplicador actual
            $puntosConMultiplicador = $puntos * $session->multiplicador;

            // Guardar respuesta bonus
            UserAnswer::create([
                'trivia_session_id' => $session->id,
                'question_id' => $question->id,
                'answer_id' => $answer->id,
                'es_correcta' => $esCorrecta,
                'puntos_obtenidos' => $puntosConMultiplicador,
            ]);

            // Actualizar puntaje final
            $session->update([
                'puntaje_total' => $session->puntaje_total + $puntosConMultiplicador,
                'estado' => 'finalizada'
            ]);

            DB::commit();

            return redirect()->route('trivia.result', ['session' => $session->id]);
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->withErrors(['error' => 'Error al procesar respuesta bonus: ' . $e->getMessage()]);
        }
    }

    /**
     * Mostrar resultados finales
     */
    public function result(TriviaSession $session)
    {
        $respuestas = $session
            ->userAnswers()
            ->whereNotNull('question_id')
            ->whereNotNull('answer_id')
            ->with([
                'question' => function ($query) {
                    $query->with('level');
                },
                'answer'
            ])
            ->orderBy('id')
            ->get()
            ->filter(function ($respuesta) {
                // Filtrar respuestas que tienen pregunta y respuesta completas
                return $respuesta->question && $respuesta->answer;
            });

        $estadisticas = [
            'total_preguntas' => $respuestas->count(),
            'correctas' => $respuestas->where('es_correcta', true)->count(),
            'incorrectas' => $respuestas->where('es_correcta', false)->count(),
            'puntaje_total' => $session->puntaje_total,
            'multiplicador_final' => $session->multiplicador,
            'nivel_alcanzado' => $session->nivelActual->nombre,
            'respondio_bonus' => $respuestas->filter(function ($respuesta) {
                return $respuesta->question &&
                    $respuesta->question->level &&
                    $respuesta->question->level->nombre === 'bonus';
            })->isNotEmpty(),
            'porcentaje_acierto' => $respuestas->count() > 0 ? round(($respuestas->where('es_correcta', true)->count() / $respuestas->count()) * 100, 1) : 0,
        ];

        // Obtener información del ranking del usuario
        $userRanking = $this->getUserRanking($session->user_id);

        return Inertia::render('Trivia/Result', [
            'session' => $session->load('user', 'nivelActual'),
            'respuestas' => $respuestas->values(),  // Reindexar array después del filtro
            'estadisticas' => $estadisticas,
            'userRanking' => $userRanking,
        ]);
    }

    /**
     * Obtener ranking general (top jugadores)
     */
    public function ranking()
    {
        $topJugadores = TriviaSession::with('user')
            ->where('estado', 'finalizada')
            ->orderByDesc('puntaje_total')
            ->limit(10)
            ->get()
            ->map(function ($session) {
                return [
                    'nombre' => $session->user->nombres . ' ' . $session->user->apellidos,
                    'universidad' => $session->user->universidad,
                    'carrera' => $session->user->carrera,
                    'puntaje' => $session->puntaje_total,
                    'fecha' => $session->created_at->format('d/m/Y H:i'),
                ];
            });

        return Inertia::render('Trivia/Ranking', [
            'topJugadores' => $topJugadores
        ]);
    }

    /**
     * Obtener leaderboard completo
     */
    public function leaderboard()
    {
        // Obtener todas las sesiones finalizadas con estadísticas
        $sessions = TriviaSession::with(['user', 'userAnswers'])
            ->where('estado', 'finalizada')
            ->orderByDesc('puntaje_total')
            ->orderByDesc('created_at')  // En caso de empate, el más reciente primero
            ->get();

        $leaderboard = $sessions->map(function ($session, $index) {
            $totalAnswers = $session->userAnswers->count();
            $correctAnswers = $session->userAnswers->where('es_correcta', true)->count();

            // Calcular tiempo correctamente (desde el inicio hasta la finalización)
            $timeElapsed = $session->created_at->diffInSeconds($session->updated_at);

            return [
                'id' => $session->user_id,
                'nombres' => $session->user->nombres,
                'apellidos' => $session->user->apellidos,
                'carrera' => $session->user->carrera,
                'universidad' => $session->user->universidad,
                'score' => $session->puntaje_total,
                'correctAnswers' => $correctAnswers,
                'totalQuestions' => $totalAnswers,
                'timeElapsed' => $timeElapsed,
                'completedAt' => $session->updated_at->format('d/m/Y H:i'),
            ];
        });

        $totalParticipants = TriviaSession::where('estado', 'finalizada')->count();

        return Inertia::render('Trivia/Leaderboard', [
            'leaderboard' => $leaderboard,
            'totalParticipants' => $totalParticipants,
        ]);
    }

    /**
     * Obtener posición específica de un usuario en el ranking
     */
    public function getUserRanking($userId)
    {
        // Obtener todas las sesiones ordenadas por puntaje
        $allSessions = TriviaSession::with(['user', 'userAnswers'])
            ->where('estado', 'finalizada')
            ->orderByDesc('puntaje_total')
            ->orderByDesc('created_at')
            ->get();

        // Encontrar la posición del usuario
        $userPosition = null;
        $userStats = null;

        foreach ($allSessions as $index => $session) {
            if ($session->user_id == $userId) {
                $totalAnswers = $session->userAnswers->count();
                $correctAnswers = $session->userAnswers->where('es_correcta', true)->count();
                $timeElapsed = $session->created_at->diffInSeconds($session->updated_at);

                $userPosition = $index + 1;
                $userStats = [
                    'position' => $userPosition,
                    'score' => $session->puntaje_total,
                    'correctAnswers' => $correctAnswers,
                    'totalQuestions' => $totalAnswers,
                    'timeElapsed' => $timeElapsed,
                    'totalParticipants' => $allSessions->count(),
                    'percentile' => round((($allSessions->count() - $userPosition + 1) / $allSessions->count()) * 100, 1),
                ];
                break;
            }
        }

        return $userStats;
    }
}
