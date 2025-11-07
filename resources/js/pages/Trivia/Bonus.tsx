import React, { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import MainLayout from '@/Components/Layouts/MainLayout';
import CyberCard from '@/Components/UI/CyberCard';
import NeonButton from '@/Components/UI/NeonButton';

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

interface BonusProps {
    session: Session;
    pregunta: Question;
    esBonus: boolean;
}

export default function Bonus({ session, pregunta, esBonus }: BonusProps) {
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [timeLeft, setTimeLeft] = useState(30); // 30 segundos para pregunta bonus
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showWelcome, setShowWelcome] = useState(true);
    const [showExplanation, setShowExplanation] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);
    const [explanationTimer, setExplanationTimer] = useState(10);

    useEffect(() => {
        if (isSubmitting || showWelcome || showExplanation) return;

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    // Si se acaba el tiempo, enviar sin respuesta
                    if (!isSubmitting) {
                        router.get(`/trivia/result/${session.id}`);
                    }
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [isSubmitting, session.id, showWelcome, showExplanation]);

    // Timer para la explicación
    useEffect(() => {
        if (!showExplanation) return;

        const timer = setInterval(() => {
            setExplanationTimer((prev) => {
                if (prev <= 1) {
                    // Auto continuar cuando se acaba el tiempo de explicación
                    confirmAnswer();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [showExplanation]);

    // Configuración de colores para pregunta bonus
    const levelConfig = {
        color: 'purple',
        bgGradient: 'from-purple-900/20 via-violet-800/10 to-purple-900/20',
        accent: 'text-purple-400',
        border: 'border-purple-400',
        glow: 'shadow-purple-400/50',
        button: 'bg-purple-400',
        label: 'BONUS'
    };

    const handleAnswerSelect = (answerId: number) => {
        if (showWelcome || showExplanation) return; // No permitir selección durante bienvenida o explicación
        setSelectedAnswer(answerId);
    };

    const startBonus = () => {
        setShowWelcome(false);
    };

    const confirmAnswer = () => {
        if (!selectedAnswer) return;

        setIsSubmitting(true);
        router.post(`/trivia/answer-bonus/${session.id}`, {
            question_id: pregunta.id,
            answer_id: selectedAnswer,
        }, {
            onFinish: () => {
                setIsSubmitting(false);
                setShowExplanation(false);
            }
        });
    };

    const submitAnswer = () => {
        if (!selectedAnswer || showWelcome || showExplanation) return;

        setIsSubmitting(true);

        // Determinar si la respuesta es correcta
        const selectedAnswerObj = pregunta.answers.find(a => a.id === selectedAnswer);
        const correct = selectedAnswerObj?.is_correct || false;
        setIsCorrect(correct);

        // Mostrar explicación tanto para correctas como incorrectas
        setShowExplanation(true);
        setExplanationTimer(10);
        setIsSubmitting(false);
    };

    return (
        <MainLayout hideFooter={true}>
            {/* Background overlay with bonus gradient */}
            <div className={`absolute inset-0 bg-linear-to-br ${levelConfig.bgGradient} z-0`}></div>

            {/* Bonus themed background elements */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
                        <defs>
                            <linearGradient id="bonusGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.8" />
                                <stop offset="50%" stopColor="#a78bfa" stopOpacity="0.6" />
                                <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.4" />
                            </linearGradient>
                        </defs>

                        <path d="M0,100 L200,100 L220,120 L300,120 L320,100 L500,100 L520,80 L700,80 L720,100 L1200,100"
                            stroke="url(#bonusGlow)" strokeWidth="3" fill="none" className="animate-pulse" />

                        <circle cx="200" cy="100" r="6" fill="#8b5cf6" className="animate-ping" />
                        <circle cx="320" cy="100" r="5" fill="#a78bfa" className="animate-ping" style={{ animationDelay: '1s' }} />
                        <circle cx="520" cy="80" r="5.5" fill="#7c3aed" className="animate-ping" style={{ animationDelay: '1.5s' }} />
                    </svg>
                </div>

                <div className="absolute top-1/4 right-20 text-purple-400 text-6xl animate-float opacity-40">
                    💎
                </div>
                <div className="absolute bottom-1/4 left-20 text-purple-300 text-4xl animate-bounce opacity-30">
                    ⭐
                </div>
            </div>

            <div className="relative z-10 space-y-6">
                {/* Header */}
                <div className="text-center space-y-4">
                    <div className="flex items-center justify-between mb-6">
                        <div className="text-left">
                            <h1 className="text-xl font-bold text-purple-400">
                                {session.user.nombres} {session.user.apellidos}
                            </h1>
                            <p className="text-purple-400 text-sm opacity-80">PARTICIPANTE</p>
                            <p className="text-white text-xs">{session.user.universidad}</p>
                        </div>

                        <div className="text-right">
                            <div className="text-3xl font-bold text-purple-400">
                                {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                            </div>
                            <p className="text-white text-sm">TIEMPO RESTANTE</p>
                        </div>
                    </div>

                    {/* Bonus Stats */}
                    <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
                        <CyberCard variant="default" className="text-center p-3">
                            <div className="text-2xl font-bold text-green-400">10</div>
                            <div className="text-white text-xs">CORRECTAS</div>
                        </CyberCard>
                        <CyberCard variant="default" className="text-center p-3">
                            <div className="text-2xl font-bold text-purple-400">x{session.multiplicador}</div>
                            <div className="text-white text-xs">MULTIPLICADOR</div>
                        </CyberCard>
                        <CyberCard variant="default" className="text-center p-3">
                            <div className="text-2xl font-bold text-yellow-400">{session.puntaje_total}</div>
                            <div className="text-white text-xs">PUNTOS</div>
                        </CyberCard>
                    </div>
                </div>

                {/* Question Card */}
                <div className="space-y-4 w-full mx-auto" style={{
                    maxHeight: 'calc(100vh - 300px)',
                    backgroundColor: 'rgba(17, 24, 39, 0.95)',
                    border: '2px solid #8b5cf6',
                    borderRadius: '12px',
                    padding: '24px',
                    backdropFilter: 'blur(8px)',
                    boxShadow: '0 8px 32px rgba(139, 92, 246, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                }}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="text-black px-4 py-2 rounded-lg font-bold shadow-lg bg-purple-400">
                                PREGUNTA BONUS
                            </div>
                            <div className="bg-gray-800 text-purple-400 px-3 py-1 rounded-lg text-sm border border-purple-400">
                                CIBERSEGURIDAD AVANZADA
                            </div>
                        </div>

                        <div className="font-bold text-lg text-purple-400 px-3 py-1 rounded-lg border border-purple-400">
                            💎 BONUS
                        </div>
                    </div>

                    <div className="text-center py-4">
                        <h2 className="text-xl md:text-2xl font-bold text-white leading-relaxed flex items-center justify-center min-h-20">
                            {pregunta.texto}
                        </h2>
                    </div>

                    <div className="grid gap-3 flex-1 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 480px)' }}>
                        {pregunta.answers.map((answer, index) => (
                            <button
                                key={answer.id}
                                onClick={() => handleAnswerSelect(answer.id)}
                                disabled={isSubmitting || showWelcome || showExplanation}
                                className={`
                                    p-4 rounded-lg border-2 border-solid text-left transition-all duration-300 transform min-h-14
                                    ${selectedAnswer === answer.id
                                        ? 'border-purple-400 text-white scale-105 bg-purple-400/20 shadow-purple-400/30'
                                        : 'border-purple-400/50 bg-black/40 text-purple-100 hover:border-purple-400 hover:bg-purple-400/10'
                                    }
                                    ${isSubmitting || showWelcome || showExplanation ? 'opacity-50 cursor-not-allowed' : 'hover:scale-102'}
                                `}
                                style={selectedAnswer === answer.id ? {
                                    boxShadow: '0 0 20px rgba(139, 92, 246, 0.3)'
                                } : undefined}
                            >
                                <div className="flex items-center space-x-3">
                                    <div className={`
                                        w-8 h-8 rounded-full border-2 border-solid flex items-center justify-center font-bold text-sm shrink-0
                                        ${selectedAnswer === answer.id
                                            ? 'border-purple-400 text-black bg-purple-400'
                                            : 'border-purple-400 text-purple-400'
                                        }
                                    `}>
                                        {String.fromCharCode(65 + index)}
                                    </div>
                                    <span className="text-sm md:text-base flex-1 leading-relaxed">{answer.texto}</span>
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-col space-y-3 pt-4 border-t border-purple-400/30">
                        <div className="flex items-center justify-between text-sm text-purple-300">
                            <span>⏱️ {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}</span>
                            <span>💎 +{50 * session.multiplicador} puntos</span>
                        </div>

                        <button
                            onClick={submitAnswer}
                            disabled={!selectedAnswer || isSubmitting || showWelcome || showExplanation}
                            className={`
                                w-full py-3 px-6 rounded-lg font-bold text-lg transition-all duration-300 transform
                                ${selectedAnswer && !isSubmitting && !showWelcome && !showExplanation
                                    ? 'bg-purple-600 hover:bg-purple-700 text-white border-2 border-purple-400 hover:scale-105 shadow-lg hover:shadow-purple-400/50'
                                    : 'bg-gray-700 text-gray-400 border-2 border-gray-600 cursor-not-allowed'
                                }
                            `}
                        >
                            {isSubmitting ? 'ENVIANDO...' : 'CONFIRMAR RESPUESTA BONUS'}
                        </button>
                    </div>
                </div>                {/* Progress Info */}
                <div className="text-center text-purple-400 text-sm">
                    Pregunta Bonus •
                    Puntos potenciales: +{50 * session.multiplicador} •
                    Tiempo: {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                </div>

                {/* Welcome Popup */}
                {showWelcome && (
                    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
                        <CyberCard variant="default" className="max-w-2xl w-full space-y-6 border-purple-400 bg-purple-900/20">
                            <div className="text-center space-y-4">
                                <div className="text-6xl">🎉</div>
                                <h2 className="text-3xl font-bold text-purple-400">¡FELICITACIONES!</h2>
                                <p className="text-white text-lg">
                                    Has respondido correctamente 10 preguntas.<br />
                                    ¡Ahora tienes la oportunidad de ganar puntos extra!
                                </p>
                                <div className="bg-black/40 p-4 rounded-lg border border-purple-400/30">
                                    <div className="text-yellow-400 font-bold text-xl mb-2">
                                        Pregunta Bonus: +50 puntos base × {session.multiplicador} = {50 * session.multiplicador} puntos
                                    </div>
                                    <p className="text-purple-300">
                                        Tienes 30 segundos para responder esta pregunta de nivel avanzado.
                                    </p>
                                </div>
                                <NeonButton
                                    onClick={startBonus}
                                    className="px-8 py-4 text-lg"
                                    style={{
                                        backgroundColor: '#8b5cf6',
                                        borderColor: '#8b5cf6',
                                        color: 'black'
                                    }}
                                >
                                    COMENZAR PREGUNTA BONUS
                                </NeonButton>
                            </div>
                        </CyberCard>
                    </div>
                )}

                {/* Popup de explicación */}
                {showExplanation && (
                    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
                        <div className={`
                            bg-gray-900 p-8 rounded-lg max-w-2xl mx-4 text-center border-2
                            ${isCorrect ? 'border-green-500' : 'border-red-500'}
                        `}>
                            <div className={`
                                text-3xl font-bold mb-4
                                ${isCorrect ? 'text-green-400' : 'text-red-400'}
                            `}>
                                {isCorrect ? '¡Correcto!' : '¡Incorrecto!'}
                            </div>

                            <div className="text-white mb-4">
                                {isCorrect ? (
                                    <div>
                                        <div className="text-xl mb-2">
                                            Puntos: <span className="font-bold text-purple-400">+{50 * session.multiplicador}</span>
                                        </div>
                                        <div className="text-sm">
                                            Total: {session.puntaje_total + (50 * session.multiplicador)} puntos
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-xl">
                                        Puntos: <span className="font-bold text-red-400">+0</span>
                                    </div>
                                )}
                            </div>

                            {pregunta.explicacion && (
                                <div className="text-gray-300 mb-6">
                                    <div className="font-semibold mb-2">Explicación:</div>
                                    <div className="text-sm">{pregunta.explicacion}</div>
                                </div>
                            )}

                            <div className="text-sm text-gray-400 mb-4">
                                Continuando en {explanationTimer} segundos...
                            </div>

                            <button
                                onClick={confirmAnswer}
                                className={`
                                    px-6 py-2 rounded-lg font-semibold transition-colors
                                    ${isCorrect
                                        ? `bg-green-600 hover:bg-green-700 text-white`
                                        : `bg-red-600 hover:bg-red-700 text-white`
                                    }
                                `}
                            >
                                Continuar
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </MainLayout>
    );
}