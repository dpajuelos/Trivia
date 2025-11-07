import React from 'react';

interface ProgressBarProps {
    current: number;
    total: number;
    label?: string;
    showNumbers?: boolean;
}

export default function ProgressBar({ current, total, label, showNumbers = true }: ProgressBarProps) {
    const percentage = Math.min((current / total) * 100, 100);

    return (
        <div className="w-full space-y-2">
            {(label || showNumbers) && (
                <div className="flex justify-between items-center text-sm">
                    {label && <span className="text-cyan-300">{label}</span>}
                    {showNumbers && (
                        <span className="text-cyan-100 font-mono">
                            {current}/{total}
                        </span>
                    )}
                </div>
            )}

            <div className="relative w-full h-3 bg-black/60 rounded-full border border-cyan-500/30 overflow-hidden">
                {/* Background glow */}
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-cyan-500/10 to-transparent" />

                {/* Progress fill */}
                <div
                    className="h-full bg-linear-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-500 ease-out relative overflow-hidden"
                    style={{ width: `${percentage}%` }}
                >
                    {/* Animated glow effect */}
                    <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent animate-pulse" />

                    {/* Moving highlight */}
                    <div
                        className="absolute top-0 left-0 h-full w-8 bg-linear-to-r from-transparent via-white/50 to-transparent skew-x-12 animate-slide"
                        style={{
                            animation: 'slide 2s ease-in-out infinite'
                        }}
                    />
                </div>

                {/* Percentage text overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-bold text-white mix-blend-difference">
                        {Math.round(percentage)}%
                    </span>
                </div>
            </div>

            <style>{`
                @keyframes slide {
                    0% { transform: translateX(-100%) skewX(12deg); }
                    100% { transform: translateX(400%) skewX(12deg); }
                }
            `}</style>
        </div>
    );
}