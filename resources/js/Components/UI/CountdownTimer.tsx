import React from 'react';

interface CountdownTimerProps {
    timeLeft: number; // seconds
    totalTime: number; // seconds
    onTimeUp?: () => void;
}

export default function CountdownTimer({ timeLeft, totalTime, onTimeUp }: CountdownTimerProps) {
    const percentage = (timeLeft / totalTime) * 100;
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    React.useEffect(() => {
        if (timeLeft === 0 && onTimeUp) {
            onTimeUp();
        }
    }, [timeLeft, onTimeUp]);

    const getColorClass = () => {
        if (percentage > 60) return 'text-green-400';
        if (percentage > 30) return 'text-yellow-400';
        return 'text-red-400';
    };

    const getStrokeColor = () => {
        if (percentage > 60) return '#10b981';
        if (percentage > 30) return '#f59e0b';
        return '#ef4444';
    };

    return (
        <div className="flex items-center justify-center space-x-4">
            {/* Circular Progress */}
            <div className="relative w-16 h-16">
                <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 64 64">
                    {/* Background circle */}
                    <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="rgba(0,255,255,0.2)"
                        strokeWidth="4"
                        fill="none"
                    />
                    {/* Progress circle */}
                    <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke={getStrokeColor()}
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 28}`}
                        strokeDashoffset={`${2 * Math.PI * 28 * (1 - percentage / 100)}`}
                        className="transition-all duration-1000 ease-linear"
                        style={{
                            filter: `drop-shadow(0 0 8px ${getStrokeColor()})`
                        }}
                    />
                </svg>
                {/* Time display */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className={`text-sm font-bold ${getColorClass()}`}>
                        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                    </span>
                </div>
            </div>

            {/* Digital Display */}
            <div className="bg-black/80 px-4 py-2 rounded-lg border border-cyan-400">
                <div className="text-cyan-400 text-xs uppercase tracking-wider">Tiempo</div>
                <div className={`text-2xl font-mono font-bold ${getColorClass()}`}>
                    {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </div>
            </div>
        </div>
    );
}