import React from 'react';
import { router } from '@inertiajs/react';
import MainLayout from '@/Components/Layouts/MainLayout';
import CyberCard from '@/Components/UI/CyberCard';
import NeonButton from '@/Components/UI/NeonButton';
import GlitchTitle from '@/Components/UI/GlitchTitle';

interface Achievement {
    id: number;
    name: string;
    description: string;
    icon: string;
    requirement: string;
    unlocked: boolean;
    unlockedAt?: string;
    rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface UserStats {
    totalGamesPlayed: number;
    bestScore: number;
    averageScore: number;
    totalCorrectAnswers: number;
    fastestTime: number;
    currentStreak: number;
    longestStreak: number;
    favoriteCategory: string;
}

interface AchievementsProps {
    achievements: Achievement[];
    userStats: UserStats;
    userInfo: {
        nombres: string;
        apellidos: string;
    };
}

export default function Achievements({ achievements, userStats, userInfo }: AchievementsProps) {
    const getRarityColor = (rarity: string) => {
        switch (rarity) {
            case 'legendary':
                return 'from-yellow-400 to-orange-500';
            case 'epic':
                return 'from-purple-400 to-pink-500';
            case 'rare':
                return 'from-blue-400 to-cyan-500';
            default:
                return 'from-gray-400 to-gray-600';
        }
    };

    const getRarityBorder = (rarity: string) => {
        switch (rarity) {
            case 'legendary':
                return 'border-yellow-400 shadow-[0_0_20px_rgba(255,255,0,0.3)]';
            case 'epic':
                return 'border-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.3)]';
            case 'rare':
                return 'border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.3)]';
            default:
                return 'border-gray-500';
        }
    };

    const getRarityLabel = (rarity: string) => {
        switch (rarity) {
            case 'legendary':
                return 'LEGENDARIO';
            case 'epic':
                return 'ÉPICO';
            case 'rare':
                return 'RARO';
            default:
                return 'COMÚN';
        }
    };

    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
    };

    const unlockedAchievements = achievements.filter(a => a.unlocked);
    const lockedAchievements = achievements.filter(a => !a.unlocked);

    const handleBackToStart = () => {
        router.get('/trivia/start');
    };

    return (
        <MainLayout>
            <div className="space-y-8">
                {/* Header */}
                <div className="text-center">
                    <GlitchTitle text="LOGROS" />
                    <div className="mt-4">
                        <h2 className="text-2xl font-bold text-cyan-400">
                            {userInfo.nombres} {userInfo.apellidos}
                        </h2>
                        <p className="text-cyan-300">
                            {unlockedAchievements.length} de {achievements.length} logros desbloqueados
                        </p>
                    </div>
                </div>

                {/* Stats Overview */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <CyberCard variant="default" className="text-center p-4">
                        <div className="text-2xl font-bold text-cyan-400">
                            {userStats.totalGamesPlayed}
                        </div>
                        <div className="text-cyan-300 text-sm">PARTIDAS</div>
                    </CyberCard>

                    <CyberCard variant="default" className="text-center p-4">
                        <div className="text-2xl font-bold text-green-400">
                            {userStats.bestScore}%
                        </div>
                        <div className="text-cyan-300 text-sm">MEJOR PUNTAJE</div>
                    </CyberCard>

                    <CyberCard variant="default" className="text-center p-4">
                        <div className="text-2xl font-bold text-yellow-400">
                            {userStats.currentStreak}
                        </div>
                        <div className="text-cyan-300 text-sm">RACHA ACTUAL</div>
                    </CyberCard>

                    <CyberCard variant="default" className="text-center p-4">
                        <div className="text-2xl font-bold text-purple-400">
                            {formatTime(userStats.fastestTime)}
                        </div>
                        <div className="text-cyan-300 text-sm">MEJOR TIEMPO</div>
                    </CyberCard>
                </div>

                {/* Unlocked Achievements */}
                {unlockedAchievements.length > 0 && (
                    <div>
                        <h3 className="text-xl font-bold text-green-400 mb-4 text-center">
                            🏆 LOGROS DESBLOQUEADOS
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {unlockedAchievements.map((achievement) => (
                                <div
                                    key={achievement.id}
                                    className={`
                                        relative p-4 rounded-lg border-2 transition-all duration-300 hover:scale-105
                                        bg-linear-to-br from-black/80 to-gray-900/60
                                        ${getRarityBorder(achievement.rarity)}
                                    `}
                                >
                                    {/* Rarity Badge */}
                                    <div className={`
                                        absolute top-2 right-2 px-2 py-1 rounded text-xs font-bold
                                        bg-linear-to-r ${getRarityColor(achievement.rarity)} text-black
                                    `}>
                                        {getRarityLabel(achievement.rarity)}
                                    </div>

                                    {/* Icon */}
                                    <div className="text-4xl mb-3">{achievement.icon}</div>

                                    {/* Content */}
                                    <div className="space-y-2">
                                        <h4 className="font-bold text-green-400">{achievement.name}</h4>
                                        <p className="text-sm text-gray-300">{achievement.description}</p>

                                        {achievement.unlockedAt && (
                                            <p className="text-xs text-green-300">
                                                Desbloqueado: {new Date(achievement.unlockedAt).toLocaleDateString()}
                                            </p>
                                        )}
                                    </div>

                                    {/* Shine Effect */}
                                    <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -skew-x-12 animate-pulse opacity-30" />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Locked Achievements */}
                {lockedAchievements.length > 0 && (
                    <div>
                        <h3 className="text-xl font-bold text-gray-400 mb-4 text-center">
                            🔒 LOGROS BLOQUEADOS
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {lockedAchievements.map((achievement) => (
                                <div
                                    key={achievement.id}
                                    className="relative p-4 rounded-lg border-2 border-gray-600 bg-black/40 opacity-60"
                                >
                                    {/* Rarity Badge */}
                                    <div className="absolute top-2 right-2 px-2 py-1 rounded text-xs font-bold bg-gray-600 text-gray-300">
                                        {getRarityLabel(achievement.rarity)}
                                    </div>

                                    {/* Icon */}
                                    <div className="text-4xl mb-3 grayscale">{achievement.icon}</div>

                                    {/* Content */}
                                    <div className="space-y-2">
                                        <h4 className="font-bold text-gray-400">{achievement.name}</h4>
                                        <p className="text-sm text-gray-500">{achievement.description}</p>
                                        <p className="text-xs text-cyan-400 font-medium">
                                            Requisito: {achievement.requirement}
                                        </p>
                                    </div>

                                    {/* Lock Icon */}
                                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-6xl text-gray-600 opacity-50">
                                        🔒
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Progress Summary */}
                <CyberCard variant="highlighted" className="text-center">
                    <h3 className="text-xl font-bold text-yellow-400 mb-4">
                        PROGRESO DE LOGROS
                    </h3>

                    <div className="space-y-4">
                        <div className="text-4xl font-bold text-yellow-300">
                            {Math.round((unlockedAchievements.length / achievements.length) * 100)}%
                        </div>

                        <div className="w-full bg-gray-700 rounded-full h-4">
                            <div
                                className="h-4 bg-linear-to-r from-yellow-400 to-orange-500 rounded-full transition-all duration-1000"
                                style={{ width: `${(unlockedAchievements.length / achievements.length) * 100}%` }}
                            />
                        </div>

                        <p className="text-yellow-200">
                            {unlockedAchievements.length} de {achievements.length} logros completados
                        </p>
                    </div>
                </CyberCard>

                {/* Action */}
                <div className="flex justify-center">
                    <NeonButton onClick={handleBackToStart} className="px-8 py-3">
                        VOLVER AL INICIO
                    </NeonButton>
                </div>

                {/* Conference Info */}
                <div className="text-center text-cyan-300 text-sm space-y-2">
                    <p>HUARAZ 404 NOT FOUND - CYBERSECURITY CONFERENCE 2025</p>
                    <p>¡Sigue jugando para desbloquear más logros!</p>
                </div>
            </div>
        </MainLayout>
    );
}
