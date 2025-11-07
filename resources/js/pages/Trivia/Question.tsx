import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import MainLayout from '@/Components/Layouts/MainLayout';
import CyberCard from '@/Components/UI/CyberCard';
import NeonButton from '@/Components/UI/NeonButton';
import CountdownTimer from '@/Components/UI/CountdownTimer';
import ProgressBar from '@/Components/UI/ProgressBar';

interface Answer {
    id: number;
    texto: string;
    is_correct: boolean;
}

interface Level {
    id: number;
    nombre: string;
    orden: number;
}

interface Question {
    id: number;
    texto: string;
    explicacion: string;
    level: Level;
    answers: Answer[];
}

interface Session {
    id: number;
    puntaje_total: number;
    multiplicador: number;
    estado: string;
    user: {
        nombres: string;
        apellidos: string;
        carrera: string;
        universidad: string;
    };
    nivelActual: Level;
}

interface Progreso {
    respondidas: number;
    correctas: number;
    nivel_actual: string;
    multiplicador: number;
    puntaje: number;
}

interface QuestionProps {
    session: Session;
    pregunta: Question;
    progreso: Progreso;
}

export default function Question({ session, pregunta, progreso }: QuestionProps) {
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [timeLeft, setTimeLeft] = useState(20); // 20 segundos por pregunta
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [timeExpired, setTimeExpired] = useState(false); // Nueva bandera para evitar múltiples timeouts
    const [showExplanation, setShowExplanation] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);
    const [explanationTimer, setExplanationTimer] = useState(10);

    // Reiniciar estados cuando cambia la pregunta
    useEffect(() => {
        setSelectedAnswer(null);
        setTimeLeft(20);
        setIsSubmitting(false);
        setTimeExpired(false);
        setShowExplanation(false);
        setIsCorrect(false);
        setExplanationTimer(10);
    }, [pregunta.id]); // Se ejecuta cada vez que cambia la pregunta

    // Prevenir navegación hacia atrás
    useEffect(() => {
        const handlePopstate = (event: PopStateEvent) => {
            event.preventDefault();
            // Redirigir inmediatamente a la pregunta actual
            window.history.pushState(null, '', window.location.href);
            return false;
        };

        const handleKeyDown = (event: KeyboardEvent) => {
            // Prevenir F5, Ctrl+R, Alt+Left, Alt+Right, Backspace
            if (
                event.key === 'F5' ||
                (event.ctrlKey && event.key === 'r') ||
                (event.altKey && event.key === 'ArrowLeft') ||
                (event.altKey && event.key === 'ArrowRight') ||
                (event.key === 'Backspace' && !event.target)
            ) {
                event.preventDefault();
                return false;
            }
        };

        window.history.pushState(null, '', window.location.href);
        window.addEventListener('popstate', handlePopstate);
        window.addEventListener('keydown', handleKeyDown);

        const handleContextMenu = (event: MouseEvent) => {
            event.preventDefault();
        };
        document.addEventListener('contextmenu', handleContextMenu);

        return () => {
            window.removeEventListener('popstate', handlePopstate);
            window.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('contextmenu', handleContextMenu);
        };
    }, []);

    // Configuración de colores por nivel
    const getLevelConfig = (levelName: string) => {
        switch (levelName.toLowerCase()) {
            case 'fácil':
                return {
                    color: 'green',
                    bgGradient: 'from-green-900/20 via-emerald-800/10 to-green-900/20',
                    accent: 'text-green-400',
                    border: 'border-green-400',
                    glow: 'shadow-green-400/50',
                    button: 'bg-green-400',
                    label: 'FÁCIL'
                };
            case 'medio':
                return {
                    color: 'yellow',
                    bgGradient: 'from-yellow-900/20 via-amber-800/10 to-yellow-900/20',
                    accent: 'text-yellow-400',
                    border: 'border-yellow-400',
                    glow: 'shadow-yellow-400/50',
                    button: 'bg-yellow-400',
                    label: 'INTERMEDIO'
                };
            case 'difícil':
                return {
                    color: 'red',
                    bgGradient: 'from-red-900/20 via-rose-800/10 to-red-900/20',
                    accent: 'text-red-400',
                    border: 'border-red-400',
                    glow: 'shadow-red-400/50',
                    button: 'bg-red-400',
                    label: 'DIFÍCIL'
                };
            case 'bonus':
                return {
                    color: 'purple',
                    bgGradient: 'from-purple-900/20 via-violet-800/10 to-purple-900/20',
                    accent: 'text-purple-400',
                    border: 'border-purple-400',
                    glow: 'shadow-purple-400/50',
                    button: 'bg-purple-400',
                    label: 'BONUS'
                };
            default:
                return {
                    color: 'cyan',
                    bgGradient: 'from-cyan-900/20 via-blue-800/10 to-cyan-900/20',
                    accent: 'text-cyan-400',
                    border: 'border-cyan-400',
                    glow: 'shadow-cyan-400/50',
                    button: 'bg-cyan-400',
                    label: 'NIVEL'
                };
        }
    };

    const levelConfig = getLevelConfig(pregunta.level.nombre);

    useEffect(() => {
        if (isSubmitting || timeExpired || showExplanation) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    setTimeExpired(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [isSubmitting, timeExpired, showExplanation]);

    // Timer para la explicación
    useEffect(() => {
        if (!showExplanation) return;

        const timer = setInterval(() => {
            setExplanationTimer((prev) => {
                if (prev <= 1) {
                    // Auto continuar cuando se acaba el tiempo de explicación
                    continueToNext();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [showExplanation]);

    // useEffect separado para manejar cuando el tiempo se agota
    useEffect(() => {
        if (timeExpired && !isSubmitting) {
            handleTimeUp();
        }
    }, [timeExpired, isSubmitting]);

    const handleTimeUp = () => {
        if (!isSubmitting && timeExpired) {
            // Solo navegar a la siguiente pregunta sin registrar respuesta
            setIsSubmitting(true);
            router.get(`/trivia/play/${session.id}?timeout=1`, {}, {
                onFinish: () => setIsSubmitting(false)
            });
        }
    };

    const handleAnswerSelect = (answerId: number) => {
        if (showExplanation) return; // No permitir cambio si está mostrando explicación
        setSelectedAnswer(answerId);
    };

    const continueToNext = () => {
        setIsSubmitting(true);
        router.get(`/trivia/play/${session.id}`, {}, {
            onFinish: () => setIsSubmitting(false)
        });
    };

    const submitAnswer = (answerId?: number) => {
        const answerToSubmit = answerId || selectedAnswer;
        if (!answerToSubmit || showExplanation) return;

        setIsSubmitting(true);

        // Determinar si la respuesta es correcta
        const selectedAnswerObj = pregunta.answers.find(a => a.id === answerToSubmit);
        const correct = selectedAnswerObj?.is_correct || false;
        setIsCorrect(correct);

        // Mostrar explicación tanto para correctas como incorrectas
        setShowExplanation(true);
        setExplanationTimer(10);
        setIsSubmitting(false);
    };

    const confirmAnswer = () => {
        if (!selectedAnswer) return;

        setIsSubmitting(true);
        router.post(`/trivia/answer/${session.id}`, {
            question_id: pregunta.id,
            answer_id: selectedAnswer,
        }, {
            onFinish: () => {
                setIsSubmitting(false);
                setShowExplanation(false);
            }
        });
    };

    return (
        <MainLayout hideFooter={true}>
            {/* Background overlay with level-specific gradient */}
            <div className={`absolute inset-0 bg-linear-to-br ${levelConfig.bgGradient} z-0`}></div>

            {/* Cybersecurity themed background elements */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                {/* Circuit board background pattern */}
                <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
                        <defs>
                            <linearGradient id="circuitGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor={levelConfig.color === 'green' ? '#10b981' : levelConfig.color === 'yellow' ? '#f59e0b' : levelConfig.color === 'red' ? '#ef4444' : '#8b5cf6'} stopOpacity="0.8" />
                                <stop offset="50%" stopColor={levelConfig.color === 'green' ? '#34d399' : levelConfig.color === 'yellow' ? '#fbbf24' : levelConfig.color === 'red' ? '#f87171' : '#a78bfa'} stopOpacity="0.6" />
                                <stop offset="100%" stopColor={levelConfig.color === 'green' ? '#059669' : levelConfig.color === 'yellow' ? '#d97706' : levelConfig.color === 'red' ? '#dc2626' : '#7c3aed'} stopOpacity="0.4" />
                            </linearGradient>
                        </defs>

                        {/* Horizontal circuit lines */}
                        <path d="M0,100 L200,100 L220,120 L300,120 L320,100 L500,100 L520,80 L700,80 L720,100 L1200,100"
                            stroke="url(#circuitGlow)" strokeWidth="2" fill="none" className="animate-pulse" />
                        <path d="M0,200 L150,200 L170,180 L400,180 L420,200 L600,200 L620,220 L800,220 L820,200 L1200,200"
                            stroke={levelConfig.color === 'green' ? '#10b981' : levelConfig.color === 'yellow' ? '#f59e0b' : levelConfig.color === 'red' ? '#ef4444' : '#8b5cf6'} strokeWidth="1.5" fill="none" opacity="0.7" />

                        {/* Circuit nodes */}
                        <circle cx="200" cy="100" r="4" fill={levelConfig.color === 'green' ? '#10b981' : levelConfig.color === 'yellow' ? '#f59e0b' : levelConfig.color === 'red' ? '#ef4444' : '#8b5cf6'} className="animate-ping" />
                        <circle cx="320" cy="100" r="3" fill={levelConfig.color === 'green' ? '#34d399' : levelConfig.color === 'yellow' ? '#fbbf24' : levelConfig.color === 'red' ? '#f87171' : '#a78bfa'} className="animate-ping" style={{ animationDelay: '1s' }} />
                        <circle cx="520" cy="80" r="3.5" fill={levelConfig.color === 'green' ? '#059669' : levelConfig.color === 'yellow' ? '#d97706' : levelConfig.color === 'red' ? '#dc2626' : '#7c3aed'} className="animate-ping" style={{ animationDelay: '1.5s' }} />
                    </svg>
                </div>

                {/* Level-specific floating elements */}
                <div className={`absolute top-1/4 right-20 ${levelConfig.accent} text-4xl animate-float opacity-30`}>
                    {pregunta.level.nombre === 'fácil' && '🛡️'}
                    {pregunta.level.nombre === 'medio' && '⚡'}
                    {pregunta.level.nombre === 'difícil' && '🔥'}
                    {pregunta.level.nombre === 'bonus' && '💎'}
                </div>
            </div>

            <div className="relative z-10 space-y-6">
                {/* Header */}
                <div className="text-center space-y-4">
                    <div className="flex items-center justify-between mb-6">
                        <div className="text-left">
                            <h1 className={`text-xl font-bold ${levelConfig.accent}`}>
                                {session.user.nombres} {session.user.apellidos}
                            </h1>
                            <p className={`${levelConfig.accent} text-sm opacity-80`}>PARTICIPANTE</p>
                            <p className="text-white text-xs">{session.user.universidad}</p>
                        </div>

                        <div className="text-right">
                            <div className={`text-3xl font-bold ${levelConfig.accent}`}>
                                {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                            </div>
                            <p className="text-white text-sm">TIEMPO RESTANTE</p>
                        </div>
                    </div>

                    {/* Progress and Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className={`text-center p-3 border-2 border-solid ${levelConfig.border} rounded-lg bg-black/60 backdrop-blur-sm`}
                            style={{
                                backgroundColor: levelConfig.color === 'green' ? 'rgba(16, 185, 129, 0.1)' :
                                    levelConfig.color === 'yellow' ? 'rgba(245, 158, 11, 0.1)' :
                                        levelConfig.color === 'red' ? 'rgba(239, 68, 68, 0.1)' :
                                            'rgba(139, 92, 246, 0.1)',
                                boxShadow: `0 0 15px ${levelConfig.color === 'green' ? 'rgba(16, 185, 129, 0.15)' :
                                    levelConfig.color === 'yellow' ? 'rgba(245, 158, 11, 0.15)' :
                                        levelConfig.color === 'red' ? 'rgba(239, 68, 68, 0.15)' :
                                            'rgba(139, 92, 246, 0.15)'}`
                            }}>
                            <div className={`text-2xl font-bold ${levelConfig.accent}`}>{progreso.respondidas}</div>
                            <div className="text-white text-xs">RESPONDIDAS</div>
                        </div>
                        <div className={`text-center p-3 border-2 border-solid ${levelConfig.border} rounded-lg bg-black/60 backdrop-blur-sm`}
                            style={{
                                backgroundColor: levelConfig.color === 'green' ? 'rgba(16, 185, 129, 0.1)' :
                                    levelConfig.color === 'yellow' ? 'rgba(245, 158, 11, 0.1)' :
                                        levelConfig.color === 'red' ? 'rgba(239, 68, 68, 0.1)' :
                                            'rgba(139, 92, 246, 0.1)',
                                boxShadow: `0 0 15px ${levelConfig.color === 'green' ? 'rgba(16, 185, 129, 0.15)' :
                                    levelConfig.color === 'yellow' ? 'rgba(245, 158, 11, 0.15)' :
                                        levelConfig.color === 'red' ? 'rgba(239, 68, 68, 0.15)' :
                                            'rgba(139, 92, 246, 0.15)'}`
                            }}>
                            <div className="text-2xl font-bold text-green-400">{progreso.correctas}</div>
                            <div className="text-white text-xs">CORRECTAS</div>
                        </div>
                        <div className={`text-center p-3 border-2 border-solid ${levelConfig.border} rounded-lg bg-black/60 backdrop-blur-sm`}
                            style={{
                                backgroundColor: levelConfig.color === 'green' ? 'rgba(16, 185, 129, 0.1)' :
                                    levelConfig.color === 'yellow' ? 'rgba(245, 158, 11, 0.1)' :
                                        levelConfig.color === 'red' ? 'rgba(239, 68, 68, 0.1)' :
                                            'rgba(139, 92, 246, 0.1)',
                                boxShadow: `0 0 15px ${levelConfig.color === 'green' ? 'rgba(16, 185, 129, 0.15)' :
                                    levelConfig.color === 'yellow' ? 'rgba(245, 158, 11, 0.15)' :
                                        levelConfig.color === 'red' ? 'rgba(239, 68, 68, 0.15)' :
                                            'rgba(139, 92, 246, 0.15)'}`
                            }}>
                            <div className={`text-2xl font-bold ${levelConfig.accent}`}>x{progreso.multiplicador}</div>
                            <div className="text-white text-xs">MULTIPLICADOR</div>
                        </div>
                        <div className={`text-center p-3 border-2 border-solid ${levelConfig.border} rounded-lg bg-black/60 backdrop-blur-sm`}
                            style={{
                                backgroundColor: levelConfig.color === 'green' ? 'rgba(16, 185, 129, 0.1)' :
                                    levelConfig.color === 'yellow' ? 'rgba(245, 158, 11, 0.1)' :
                                        levelConfig.color === 'red' ? 'rgba(239, 68, 68, 0.1)' :
                                            'rgba(139, 92, 246, 0.1)',
                                boxShadow: `0 0 15px ${levelConfig.color === 'green' ? 'rgba(16, 185, 129, 0.15)' :
                                    levelConfig.color === 'yellow' ? 'rgba(245, 158, 11, 0.15)' :
                                        levelConfig.color === 'red' ? 'rgba(239, 68, 68, 0.15)' :
                                            'rgba(139, 92, 246, 0.15)'}`
                            }}>
                            <div className="text-2xl font-bold text-yellow-400">{progreso.puntaje}</div>
                            <div className="text-white text-xs">PUNTOS</div>
                        </div>
                    </div>
                </div>

                {/* Question Card */}
                <div className={`space-y-6 w-full mx-auto max-h-[calc(100vh-300px)] border-2 border-solid ${levelConfig.border} rounded-lg p-6 bg-black/40 backdrop-blur-sm overflow-auto`}
                    style={{
                        backgroundColor: levelConfig.color === 'green' ? 'rgba(16, 185, 129, 0.05)' :
                            levelConfig.color === 'yellow' ? 'rgba(245, 158, 11, 0.05)' :
                                levelConfig.color === 'red' ? 'rgba(239, 68, 68, 0.05)' :
                                    'rgba(139, 92, 246, 0.05)',
                        boxShadow: `0 0 30px ${levelConfig.color === 'green' ? 'rgba(16, 185, 129, 0.2)' :
                            levelConfig.color === 'yellow' ? 'rgba(245, 158, 11, 0.2)' :
                                levelConfig.color === 'red' ? 'rgba(239, 68, 68, 0.2)' :
                                    'rgba(139, 92, 246, 0.2)'}`
                    }}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="text-black px-4 py-2 rounded-lg font-bold shadow-lg"
                                style={{ backgroundColor: levelConfig.color === 'green' ? '#10b981' : levelConfig.color === 'yellow' ? '#f59e0b' : levelConfig.color === 'red' ? '#ef4444' : '#8b5cf6' }}>
                                PREGUNTA {progreso.respondidas + 1}
                            </div>
                            <div className={`bg-gray-800 ${levelConfig.accent} px-3 py-1 rounded-lg text-sm border ${levelConfig.border}`}>
                                CIBERSEGURIDAD
                            </div>
                        </div>

                        <div className={`font-bold text-lg ${levelConfig.accent} px-3 py-1 rounded-lg border ${levelConfig.border}`}>
                            {levelConfig.label}
                        </div>
                    </div>

                    <div className="text-center py-6">
                        <h2 className="text-2xl md:text-3xl font-bold text-white leading-relaxed flex items-center justify-center">
                            {pregunta.texto}
                        </h2>
                    </div>

                    <div className="grid gap-4 flex-1">
                        {pregunta.answers.map((answer, index) => (
                            <button
                                key={answer.id}
                                onClick={() => handleAnswerSelect(answer.id)}
                                disabled={isSubmitting || showExplanation}
                                className={`
                                    p-4 rounded-lg border-2 text-left transition-all duration-300 transform
                                    ${selectedAnswer === answer.id
                                        ? `border-solid ${levelConfig.border} text-white scale-105`
                                        : `border-solid border-${levelConfig.color}-400/50 bg-black/40 text-${levelConfig.color}-100 hover:border-${levelConfig.color}-400 hover:bg-${levelConfig.color}-400/10`
                                    }
                                    ${isSubmitting || showExplanation ? 'opacity-50 cursor-not-allowed' : 'hover:scale-102'}
                                `}
                                style={selectedAnswer === answer.id ? {
                                    backgroundColor: levelConfig.color === 'green' ? 'rgba(16, 185, 129, 0.2)' :
                                        levelConfig.color === 'yellow' ? 'rgba(245, 158, 11, 0.2)' :
                                            levelConfig.color === 'red' ? 'rgba(239, 68, 68, 0.2)' :
                                                'rgba(139, 92, 246, 0.2)',
                                    boxShadow: `0 0 20px ${levelConfig.color === 'green' ? 'rgba(16, 185, 129, 0.3)' :
                                        levelConfig.color === 'yellow' ? 'rgba(245, 158, 11, 0.3)' :
                                            levelConfig.color === 'red' ? 'rgba(239, 68, 68, 0.3)' :
                                                'rgba(139, 92, 246, 0.3)'}`
                                } : undefined}
                            >
                                <div className="flex items-center space-x-4">
                                    <div className={`
                                        w-8 h-8 rounded-full border-2 border-solid flex items-center justify-center font-bold text-sm shrink-0
                                        ${selectedAnswer === answer.id
                                            ? `${levelConfig.border} text-black`
                                            : `${levelConfig.border} ${levelConfig.accent}`
                                        }
                                    `}
                                        style={selectedAnswer === answer.id ? {
                                            backgroundColor: levelConfig.color === 'green' ? '#10b981' :
                                                levelConfig.color === 'yellow' ? '#f59e0b' :
                                                    levelConfig.color === 'red' ? '#ef4444' :
                                                        '#8b5cf6'
                                        } : undefined}
                                    >
                                        {String.fromCharCode(65 + index)}
                                    </div>
                                    <span className="text-base flex-1 leading-relaxed">{answer.texto}</span>
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className="flex justify-center pt-6">
                        <NeonButton
                            onClick={showExplanation ? confirmAnswer : () => submitAnswer()}
                            disabled={selectedAnswer === null || isSubmitting}
                            className="px-8 py-4 text-lg"
                            style={selectedAnswer ? {
                                backgroundColor: levelConfig.color === 'green' ? '#10b981' :
                                    levelConfig.color === 'yellow' ? '#f59e0b' :
                                        levelConfig.color === 'red' ? '#ef4444' :
                                            '#8b5cf6',
                                borderColor: levelConfig.color === 'green' ? '#10b981' :
                                    levelConfig.color === 'yellow' ? '#f59e0b' :
                                        levelConfig.color === 'red' ? '#ef4444' :
                                            '#8b5cf6',
                                color: 'black'
                            } : {
                                borderColor: levelConfig.color === 'green' ? '#10b981' :
                                    levelConfig.color === 'yellow' ? '#f59e0b' :
                                        levelConfig.color === 'red' ? '#ef4444' :
                                            '#8b5cf6',
                                color: levelConfig.color === 'green' ? '#10b981' :
                                    levelConfig.color === 'yellow' ? '#f59e0b' :
                                        levelConfig.color === 'red' ? '#ef4444' :
                                            '#8b5cf6'
                            }}
                        >
                            {isSubmitting ? 'ENVIANDO...' :
                                showExplanation ? 'CONTINUAR' : 'CONFIRMAR RESPUESTA'}
                        </NeonButton>
                    </div>
                </div>

                {/* Progress Info */}
                <div className={`text-center ${levelConfig.accent} text-sm`}>
                    Pregunta {progreso.respondidas + 1} de 10 •
                    Nivel: {levelConfig.label} •
                    Tiempo: {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                </div>

                {/* Explanation Popup */}
                {showExplanation && (
                    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
                        <CyberCard variant="default" className={`max-w-2xl w-full space-y-6 ${isCorrect ? 'border-green-400 bg-green-900/20' : 'border-red-400 bg-red-900/20'}`}>
                            <div className="text-center space-y-4">
                                <div className="text-6xl">{isCorrect ? '✅' : '❌'}</div>
                                <h3 className={`text-2xl font-bold ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                                    {isCorrect ? '¡RESPUESTA CORRECTA!' : '¡RESPUESTA INCORRECTA!'}
                                </h3>

                                <div className={`bg-black/40 p-4 rounded-lg border ${isCorrect ? 'border-green-400/30' : 'border-red-400/30'}`}>
                                    <h4 className={`text-lg font-semibold ${isCorrect ? 'text-green-300' : 'text-red-300'} mb-2`}>Explicación:</h4>
                                    <p className="text-white leading-relaxed">{pregunta.explicacion}</p>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className={isCorrect ? 'text-green-400' : 'text-red-400'}>
                                        <span className="text-sm">Puntos ganados: </span>
                                        <span className="text-xl font-bold">+{isCorrect ? (10 * progreso.multiplicador) : 0}</span>
                                    </div>

                                    <div className={isCorrect ? 'text-green-400' : 'text-red-400'}>
                                        <span className="text-sm">Tiempo para continuar: </span>
                                        <span className="text-xl font-bold">{explanationTimer}s</span>
                                    </div>
                                </div>

                                <div className="flex justify-center space-x-4">
                                    <NeonButton
                                        onClick={confirmAnswer}
                                        className="px-6 py-3"
                                        style={isCorrect ? {
                                            backgroundColor: '#10b981',
                                            borderColor: '#10b981',
                                            color: 'black'
                                        } : {
                                            backgroundColor: '#ef4444',
                                            borderColor: '#ef4444',
                                            color: 'black'
                                        }}
                                    >
                                        CONTINUAR
                                    </NeonButton>
                                </div>
                            </div>
                        </CyberCard>
                    </div>
                )}
            </div>
        </MainLayout>
    );
}
