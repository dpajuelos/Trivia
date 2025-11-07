import React, { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import MainLayout from '@/Components/Layouts/MainLayout';
import CyberCard from '@/Components/UI/CyberCard';
import NeonButton from '@/Components/UI/NeonButton';
import GlitchTitle from '@/Components/UI/GlitchTitle';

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
    nivelActual: {
        id: number;
        nombre: string;
        orden: number;
    };
}

interface Respuesta {
    id: number;
    es_correcta: boolean;
    puntos_obtenidos: number;
    question: {
        texto: string;
        explicacion?: string;
        level?: {
            nombre: string;
        };
    };
    answer: {
        texto: string;
    };
}

interface Estadisticas {
    total_preguntas: number;
    correctas: number;
    incorrectas: number;
    puntaje_total: number;
    multiplicador_final: number;
    nivel_alcanzado: string;
    respondio_bonus: boolean;
    porcentaje_acierto: number;
}

interface EstadisticasPorNivel {
    [key: string]: {
        total: number;
        correctas: number;
        puntos: number;
    };
}

interface UserRanking {
    position: number;
    score: number;
    correctAnswers: number;
    totalQuestions: number;
    timeElapsed: number;
    totalParticipants: number;
    percentile: number;
}

interface ResultProps {
    session: Session;
    respuestas: Respuesta[];
    estadisticas: Estadisticas;
    estadisticasPorNivel?: EstadisticasPorNivel;
    userRanking?: UserRanking;
}

export default function Result({ session, respuestas, estadisticas, estadisticasPorNivel, userRanking }: ResultProps) {
    const [showDetails, setShowDetails] = useState(false);
    const [animatedScore, setAnimatedScore] = useState(0);

    // Animación del puntaje
    useEffect(() => {
        const duration = 2000; // 2 segundos
        const steps = 60;
        const increment = estadisticas.puntaje_total / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= estadisticas.puntaje_total) {
                setAnimatedScore(estadisticas.puntaje_total);
                clearInterval(timer);
            } else {
                setAnimatedScore(Math.floor(current));
            }
        }, duration / steps);

        return () => clearInterval(timer);
    }, [estadisticas.puntaje_total]);

    const getPerformanceRating = (percentage: number) => {
        if (percentage >= 90) return {
            rating: 'ELITE HACKER',
            color: 'text-purple-400',
            icon: '👑',
            message: 'Dominaste la matriz como un verdadero cyber-warrior'
        };
        if (percentage >= 80) return {
            rating: 'SECURITY EXPERT',
            color: 'text-green-400',
            icon: '🛡️',
            message: 'Defensas sólidas, tus conocimientos son impresionantes'
        };
        if (percentage >= 70) return {
            rating: 'CYBER DEFENDER',
            color: 'text-blue-400',
            icon: '🔐',
            message: 'Buenas defensas, pero siempre hay más que aprender'
        };
        if (percentage >= 60) return {
            rating: 'ROOKIE ANALYST',
            color: 'text-yellow-400',
            icon: '🔍',
            message: 'Fundamentos establecidos, continúa fortaleciendo tus skills'
        };
        return {
            rating: 'SCRIPT KIDDIE',
            color: 'text-red-400',
            icon: '⚠️',
            message: 'Necesitas más training en el dojo de la ciberseguridad'
        };
    };

    const performance = getPerformanceRating(estadisticas.porcentaje_acierto);

    const getLevelColor = (levelName: string) => {
        switch (levelName.toLowerCase()) {
            case 'fácil': return 'text-green-400';
            case 'medio': return 'text-yellow-400';
            case 'difícil': return 'text-red-400';
            default: return 'text-cyan-400';
        }
    };

    const handlePlayAgain = () => {
        router.get('/trivia');
    };

    const handleViewRanking = () => {
        router.get('/trivia/leaderboard');
    };

    return (
        <MainLayout>
            {/* Cyberpunk Background */}
            <div className="absolute inset-0 bg-linear-to-br from-black via-gray-900 to-black z-0">
                <div className="absolute inset-0 opacity-10">
                    <div className="grid grid-cols-20 gap-1 h-full">
                        {Array.from({ length: 400 }).map((_, i) => (
                            <div
                                key={i}
                                className={`bg-cyan-400 animate-pulse`}
                                style={{
                                    animationDelay: `${Math.random() * 3}s`,
                                    animationDuration: `${2 + Math.random() * 2}s`
                                }}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <div className="relative z-10 space-y-8">
                {/* Header */}
                <div className="text-center space-y-4">
                    <GlitchTitle text="MISSION COMPLETE" />
                    <div className="space-y-2">
                        <div className="flex items-center justify-center space-x-2">
                            <span className="text-cyan-400 text-lg">AGENT:</span>
                            <span className="text-white text-xl font-bold">
                                {session.user.nombres} {session.user.apellidos}
                            </span>
                        </div>
                        <div className={`text-sm ${performance.color}`}>
                            {performance.icon} {performance.rating}
                        </div>
                        <div className="text-gray-400 text-sm">
                            {session.user.carrera} • {session.user.universidad}
                        </div>
                    </div>
                </div>

                {/* Main Score */}
                <CyberCard variant="highlighted" className="text-center space-y-6">
                    <div className="space-y-4">
                        <div className="text-6xl font-bold text-cyan-400 font-mono">
                            {animatedScore.toLocaleString()}
                        </div>
                        <div className="text-xl text-white">PUNTOS TOTALES</div>

                        <div className={`text-lg ${performance.color} font-bold`}>
                            {performance.message}
                        </div>

                        {/* Performance Metrics */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                            <div className="bg-black/60 p-4 rounded-lg border border-cyan-400/30">
                                <div className="text-2xl font-bold text-green-400">
                                    {estadisticas.correctas}
                                </div>
                                <div className="text-xs text-green-300 uppercase tracking-wider">ACIERTOS</div>
                            </div>

                            <div className="bg-black/60 p-4 rounded-lg border border-cyan-400/30">
                                <div className="text-2xl font-bold text-red-400">
                                    {estadisticas.incorrectas}
                                </div>
                                <div className="text-xs text-red-300 uppercase tracking-wider">FALLOS</div>
                            </div>

                            <div className="bg-black/60 p-4 rounded-lg border border-cyan-400/30">
                                <div className="text-2xl font-bold text-yellow-400">
                                    {estadisticas.porcentaje_acierto}%
                                </div>
                                <div className="text-xs text-yellow-300 uppercase tracking-wider">PRECISIÓN</div>
                            </div>

                            <div className="bg-black/60 p-4 rounded-lg border border-cyan-400/30">
                                <div className="text-2xl font-bold text-purple-400">
                                    x{estadisticas.multiplicador_final}
                                </div>
                                <div className="text-xs text-purple-300 uppercase tracking-wider">COMBO FINAL</div>
                            </div>
                        </div>
                    </div>
                </CyberCard>

                {/* Bonus Achievement */}
                {estadisticas.respondio_bonus && (
                    <CyberCard variant="highlighted" className="text-center space-y-4">
                        <div className="text-4xl">🏆</div>
                        <div className="text-xl font-bold text-yellow-400">
                            BONUS MISSION COMPLETED
                        </div>
                        <div className="text-yellow-200">
                            Desbloqueaste el nivel élite de la trivia
                        </div>
                    </CyberCard>
                )}

                {/* Detailed Results Toggle */}
                <div className="text-center">
                    <NeonButton
                        onClick={() => setShowDetails(!showDetails)}
                        className="px-6 py-2"
                    >
                        {showDetails ? 'OCULTAR DETALLES' : 'MOSTRAR RESPUESTAS DETALLADAS'}
                    </NeonButton>
                </div>

                {/* Detailed Results Section */}
                {showDetails && (
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-cyan-400 text-center mb-6">
                            📋 RESPUESTAS DETALLADAS
                        </h3>

                        <div className="space-y-4 max-h-96 overflow-y-auto">
                            {respuestas.filter(respuesta => respuesta.question && respuesta.answer).length > 0 ? (
                                respuestas.filter(respuesta => respuesta.question && respuesta.answer).map((respuesta, index) => (
                                    <CyberCard key={respuesta.id} variant="default" className={`
                                        border-2 transition-all duration-300
                                        ${respuesta.es_correcta
                                            ? 'border-green-500 bg-green-900/10'
                                            : 'border-red-500 bg-red-900/10'
                                        }
                                    `}>
                                        <div className="space-y-3">
                                            {/* Header */}
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center space-x-3">
                                                    <span className={`
                                                        px-3 py-1 rounded-full text-sm font-bold
                                                        ${respuesta.es_correcta
                                                            ? 'bg-green-600 text-white'
                                                            : 'bg-red-600 text-white'
                                                        }
                                                    `}>
                                                        #{index + 1}
                                                    </span>
                                                    {respuesta.question.level && (
                                                        <span className={`
                                                            px-3 py-1 rounded-lg text-xs font-semibold
                                                            ${getLevelColor(respuesta.question.level.nombre)}
                                                            border border-current border-opacity-50
                                                        `}>
                                                            {respuesta.question.level.nombre.toUpperCase()}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <span className={`
                                                        text-2xl
                                                        ${respuesta.es_correcta ? 'text-green-400' : 'text-red-400'}
                                                    `}>
                                                        {respuesta.es_correcta ? '✅' : '❌'}
                                                    </span>
                                                    <span className={`
                                                        font-bold text-lg
                                                        ${respuesta.es_correcta ? 'text-green-400' : 'text-red-400'}
                                                    `}>
                                                        +{respuesta.puntos_obtenidos} pts
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Question */}
                                            <div className="bg-black/30 p-4 rounded-lg border border-gray-600">
                                                <p className="text-white font-medium mb-2">❓ PREGUNTA:</p>
                                                <p className="text-gray-300 text-sm leading-relaxed">
                                                    {respuesta.question.texto}
                                                </p>
                                            </div>

                                            {/* Answer */}
                                            <div className={`
                                                p-4 rounded-lg border-2
                                                ${respuesta.es_correcta
                                                    ? 'border-green-500/50 bg-green-900/20'
                                                    : 'border-red-500/50 bg-red-900/20'
                                                }
                                            `}>
                                                <p className={`
                                                    font-medium mb-2
                                                    ${respuesta.es_correcta ? 'text-green-400' : 'text-red-400'}
                                                `}>
                                                    {respuesta.es_correcta ? '✅ TU RESPUESTA (CORRECTA):' : '❌ TU RESPUESTA (INCORRECTA):'}
                                                </p>
                                                <p className="text-gray-300 text-sm">
                                                    {respuesta.answer.texto}
                                                </p>
                                            </div>

                                            {/* Explanation */}
                                            {respuesta.question.explicacion && (
                                                <div className="bg-blue-900/20 p-4 rounded-lg border border-blue-500/30">
                                                    <p className="text-blue-400 font-medium mb-2">💡 EXPLICACIÓN:</p>
                                                    <p className="text-gray-300 text-sm leading-relaxed">
                                                        {respuesta.question.explicacion}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </CyberCard>
                                ))
                            ) : (
                                <div className="text-center py-8">
                                    <div className="text-gray-400 text-lg mb-2">📝</div>
                                    <p className="text-gray-400">No hay respuestas detalladas disponibles</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Ranking del Usuario */}
                {userRanking && (
                    <CyberCard variant="highlighted" className="space-y-4">
                        <h3 className="text-2xl font-bold text-cyan-400 text-center mb-6 flex items-center justify-center">
                            <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            🏆 TU POSICIÓN EN EL RANKING
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-linear-to-br from-cyan-900/50 to-cyan-800/30 border border-cyan-400/30 rounded-lg p-4 text-center">
                                <div className="text-3xl font-bold text-cyan-400 font-mono">#{userRanking.position}</div>
                                <div className="text-sm text-cyan-200">de {userRanking.totalParticipants} participantes</div>
                                <div className="text-xs text-gray-400 mt-1">Posición Global</div>
                            </div>

                            <div className="bg-linear-to-br from-purple-900/50 to-purple-800/30 border border-purple-400/30 rounded-lg p-4 text-center">
                                <div className="text-3xl font-bold text-purple-400 font-mono">{userRanking.percentile}%</div>
                                <div className="text-sm text-purple-200">Percentil alcanzado</div>
                                <div className="text-xs text-gray-400 mt-1">Mejor que el {100 - userRanking.percentile}%</div>
                            </div>

                            <div className="bg-linear-to-br from-pink-900/50 to-pink-800/30 border border-pink-400/30 rounded-lg p-4 text-center">
                                <div className="text-3xl font-bold text-pink-400 font-mono">{userRanking.score}</div>
                                <div className="text-sm text-pink-200">Puntuación final</div>
                                <div className="text-xs text-gray-400 mt-1">{userRanking.correctAnswers}/{userRanking.totalQuestions} correctas</div>
                            </div>
                        </div>

                        <div className="text-center pt-4">
                            <div className="text-sm text-gray-400 mb-3">
                                Tiempo total: <span className="text-cyan-400 font-mono">{Math.floor(userRanking.timeElapsed / 60)}:{(userRanking.timeElapsed % 60).toString().padStart(2, '0')}</span>
                            </div>
                        </div>
                    </CyberCard>
                )}

                {/* Actions */}
                <div className="flex flex-col md:flex-row gap-4 justify-center">
                    <NeonButton onClick={handleViewRanking} className="px-8 py-3">
                        VER RANKING GLOBAL
                    </NeonButton>

                    <NeonButton onClick={handlePlayAgain} className="px-8 py-3">
                        NUEVA MISIÓN
                    </NeonButton>
                </div>

                {/* Conference Footer */}
                <div className="text-center space-y-2 pt-8">
                    <div className="text-cyan-400 font-bold text-lg">
                        HUARAZ 404 NOT FOUND
                    </div>
                    <div className="text-gray-400 text-sm">
                        CYBERSECURITY CONFERENCE 2025
                    </div>
                    <div className="text-gray-500 text-xs">
                        6-7 DE NOVIEMBRE • UNASAM
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
