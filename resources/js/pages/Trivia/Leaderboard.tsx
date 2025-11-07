import React, { useState } from 'react';
import { router } from '@inertiajs/react';
import MainLayout from '@/Components/Layouts/MainLayout';
import CyberCard from '@/Components/UI/CyberCard';
import NeonButton from '@/Components/UI/NeonButton';
import GlitchTitle from '@/Components/UI/GlitchTitle';

interface LeaderboardEntry {
    id: number;
    nombres: string;
    apellidos: string;
    carrera: string;
    universidad: string;
    score: number;
    correctAnswers: number;
    totalQuestions: number;
    timeElapsed: number;
    completedAt: string;
}

interface LeaderboardProps {
    leaderboard: LeaderboardEntry[];
    totalParticipants: number;
}

export default function Leaderboard({ leaderboard, totalParticipants }: LeaderboardProps) {
    const [filter, setFilter] = useState<'all' | 'top10' | 'university'>('all');
    const [selectedUniversity, setSelectedUniversity] = useState<string>('');

    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
    };

    const getPositionColor = (position: number) => {
        if (position === 1) return 'text-yellow-400';
        if (position === 2) return 'text-gray-300';
        if (position === 3) return 'text-amber-600';
        return 'text-cyan-400';
    };

    const getPositionIcon = (position: number) => {
        if (position === 1) return '🥇';
        if (position === 2) return '🥈';
        if (position === 3) return '🥉';
        return `#${position}`;
    };

    const getScoreColor = (percentage: number) => {
        if (percentage >= 90) return 'text-purple-400';
        if (percentage >= 80) return 'text-green-400';
        if (percentage >= 70) return 'text-blue-400';
        if (percentage >= 60) return 'text-yellow-400';
        return 'text-red-400';
    };

    // Obtener universidades únicas
    const universities = [...new Set(leaderboard.map(entry => entry.universidad))].sort();

    const filteredData = () => {
        switch (filter) {
            case 'top10':
                return leaderboard.slice(0, 10);
            case 'university':
                return selectedUniversity
                    ? leaderboard.filter(entry => entry.universidad === selectedUniversity)
                    : leaderboard;
            default:
                return leaderboard;
        }
    };

    const handleBackToStart = () => {
        router.get('/trivia');
    };

    const handleViewRanking = () => {
        router.get('/trivia/ranking');
    };

    return (
        <MainLayout hideFooter={true}>
            <div className="space-y-8">
                {/* Header */}
                <div className="text-center">
                    <GlitchTitle text="LEADERBOARD" />
                    <div className="mt-4 space-y-2">
                        <p className="text-cyan-300 text-lg">
                            🏆 TABLA DE POSICIONES GLOBAL
                        </p>
                        <p className="text-cyan-400 text-sm">
                            {totalParticipants} participantes registrados
                        </p>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-4">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-4 py-2 rounded-lg border-2 transition-all duration-300 ${filter === 'all'
                            ? 'border-cyan-400 bg-cyan-400/20 text-cyan-100'
                            : 'border-cyan-400/50 text-cyan-300 hover:border-cyan-400'
                            }`}
                    >
                        Todos los Participantes
                    </button>

                    <button
                        onClick={() => setFilter('top10')}
                        className={`px-4 py-2 rounded-lg border-2 transition-all duration-300 ${filter === 'top10'
                            ? 'border-cyan-400 bg-cyan-400/20 text-cyan-100'
                            : 'border-cyan-400/50 text-cyan-300 hover:border-cyan-400'
                            }`}
                    >
                        🏅 Top 10
                    </button>

                    <button
                        onClick={() => setFilter('university')}
                        className={`px-4 py-2 rounded-lg border-2 transition-all duration-300 ${filter === 'university'
                            ? 'border-cyan-400 bg-cyan-400/20 text-cyan-100'
                            : 'border-cyan-400/50 text-cyan-300 hover:border-cyan-400'
                            }`}
                    >
                        🎓 Por Universidad
                    </button>
                </div>

                {/* University Selector */}
                {filter === 'university' && (
                    <div className="flex justify-center">
                        <select
                            value={selectedUniversity}
                            onChange={(e) => setSelectedUniversity(e.target.value)}
                            className="bg-black/60 border-2 border-cyan-400/50 text-cyan-100 px-4 py-2 rounded-lg focus:border-cyan-400 focus:outline-none"
                        >
                            <option value="">Seleccionar Universidad</option>
                            {universities.map(university => (
                                <option key={university} value={university}>
                                    {university}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                {/* Top 3 Podium */}
                {filteredData().length >= 3 && filter !== 'university' && (
                    <div className="flex justify-center items-end space-x-4 mb-8">
                        {/* Second Place */}
                        <div className="text-center">
                            <CyberCard variant="default" className="bg-gray-400/10 border-gray-400">
                                <div className="p-4 space-y-2">
                                    <div className="text-4xl">🥈</div>
                                    <div className="text-gray-300 font-bold">
                                        {filteredData()[1].nombres} {filteredData()[1].apellidos}
                                    </div>
                                    <div className="text-gray-400 text-sm">{filteredData()[1].universidad}</div>
                                    <div className="text-2xl font-bold text-gray-300">
                                        {filteredData()[1].score} pts
                                    </div>
                                </div>
                            </CyberCard>
                        </div>

                        {/* First Place */}
                        <div className="text-center">
                            <CyberCard variant="highlighted" className="bg-yellow-400/10 border-yellow-400 transform scale-110">
                                <div className="p-6 space-y-2">
                                    <div className="text-6xl">🥇</div>
                                    <div className="text-yellow-400 font-bold text-lg">
                                        {filteredData()[0].nombres} {filteredData()[0].apellidos}
                                    </div>
                                    <div className="text-yellow-300 text-sm">{filteredData()[0].universidad}</div>
                                    <div className="text-3xl font-bold text-yellow-400">
                                        {filteredData()[0].score} pts
                                    </div>
                                </div>
                            </CyberCard>
                        </div>

                        {/* Third Place */}
                        <div className="text-center">
                            <CyberCard variant="default" className="bg-amber-600/10 border-amber-600">
                                <div className="p-4 space-y-2">
                                    <div className="text-4xl">🥉</div>
                                    <div className="text-amber-400 font-bold">
                                        {filteredData()[2].nombres} {filteredData()[2].apellidos}
                                    </div>
                                    <div className="text-amber-300 text-sm">{filteredData()[2].universidad}</div>
                                    <div className="text-2xl font-bold text-amber-400">
                                        {filteredData()[2].score} pts
                                    </div>
                                </div>
                            </CyberCard>
                        </div>
                    </div>
                )}

                {/* Leaderboard Table */}
                <CyberCard variant="default">
                    <div className="space-y-2">
                        {/* Header */}
                        <div className="grid grid-cols-12 gap-4 p-3 bg-cyan-400/10 rounded-lg text-sm font-bold text-cyan-300 uppercase">
                            <div className="col-span-1 text-center">Pos</div>
                            <div className="col-span-4">Participante</div>
                            <div className="col-span-3 hidden md:block">Universidad</div>
                            <div className="col-span-2 text-center">Puntaje</div>
                            <div className="col-span-2 text-center">Tiempo</div>
                        </div>

                        {/* Entries */}
                        <div className="space-y-1 max-h-96 overflow-y-auto">
                            {filteredData().map((entry, index) => {
                                const globalPosition = leaderboard.findIndex(item => item.id === entry.id) + 1;
                                const percentage = entry.totalQuestions > 0
                                    ? Math.round((entry.correctAnswers / entry.totalQuestions) * 100)
                                    : 0;

                                return (
                                    <div
                                        key={entry.id}
                                        className="grid grid-cols-12 gap-4 p-3 rounded-lg transition-all duration-300 bg-black/40 hover:bg-black/60 border border-transparent hover:border-cyan-400/30"
                                    >
                                        {/* Position */}
                                        <div className={`col-span-1 text-center font-bold ${getPositionColor(globalPosition)}`}>
                                            {getPositionIcon(globalPosition)}
                                        </div>

                                        {/* Name */}
                                        <div className="col-span-4">
                                            <div className="font-bold text-cyan-100">
                                                {entry.nombres} {entry.apellidos}
                                            </div>
                                            <div className="text-xs text-cyan-300">
                                                {entry.carrera}
                                            </div>
                                        </div>

                                        {/* University */}
                                        <div className="col-span-3 hidden md:block text-sm text-cyan-300">
                                            {entry.universidad}
                                        </div>

                                        {/* Score */}
                                        <div className="col-span-2 text-center">
                                            <div className="font-bold text-lg text-cyan-100">
                                                {entry.score}
                                            </div>
                                            <div className={`text-xs font-bold ${getScoreColor(percentage)}`}>
                                                {percentage}% ({entry.correctAnswers}/{entry.totalQuestions})
                                            </div>
                                        </div>

                                        {/* Time */}
                                        <div className="col-span-2 text-center">
                                            <div className="font-mono text-cyan-100">
                                                {formatTime(entry.timeElapsed)}
                                            </div>
                                            <div className="text-xs text-cyan-300">
                                                {entry.completedAt}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {filteredData().length === 0 && (
                            <div className="text-center py-8 text-cyan-300">
                                📊 No hay datos para mostrar con el filtro seleccionado
                            </div>
                        )}
                    </div>
                </CyberCard>

                {/* Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <CyberCard variant="default" className="text-center">
                        <div className="text-3xl font-bold text-cyan-400">
                            {totalParticipants}
                        </div>
                        <div className="text-cyan-300 text-sm">PARTICIPANTES TOTALES</div>
                    </CyberCard>

                    <CyberCard variant="default" className="text-center">
                        <div className="text-3xl font-bold text-green-400">
                            {leaderboard.length > 0 ? Math.round(
                                leaderboard.reduce((acc, entry) =>
                                    acc + (entry.totalQuestions > 0 ? (entry.correctAnswers / entry.totalQuestions) * 100 : 0), 0
                                ) / leaderboard.length
                            ) : 0}%
                        </div>
                        <div className="text-green-300 text-sm">PROMEDIO GENERAL</div>
                    </CyberCard>

                    <CyberCard variant="default" className="text-center">
                        <div className="text-3xl font-bold text-purple-400">
                            {leaderboard.length > 0 ? Math.round(
                                leaderboard.reduce((acc, entry) => acc + entry.timeElapsed, 0) / leaderboard.length / 60
                            ) : 0}
                        </div>
                        <div className="text-purple-300 text-sm">TIEMPO PROMEDIO (MIN)</div>
                    </CyberCard>
                </div>

                {/* Actions */}
                <div className="flex flex-col md:flex-row gap-4 justify-center">
                    <NeonButton onClick={handleBackToStart} className="px-8 py-3">
                        NUEVA TRIVIA
                    </NeonButton>
                </div>

                {/* Conference Info */}
                <div className="text-center text-cyan-300 text-sm space-y-2">
                    <p className="font-bold text-cyan-400">HUARAZ 404 NOT FOUND - CYBERSECURITY CONFERENCE 2025</p>
                    <p>6-7 DE NOVIEMBRE • AUDITORIO DE TELEMÁTICA - UNASAM</p>
                    <p className="text-xs text-gray-500">Powered by CiberSecUnasam</p>
                </div>
            </div>
        </MainLayout>
    );
}
