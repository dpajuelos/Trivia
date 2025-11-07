import React from 'react';

interface Props {
    multiplier: number;
}

export default function StreakBar({ multiplier }: Props) {
    const width = `${(multiplier / 3) * 100}%`;

    return (
        <div className="w-full bg-gray-800 rounded-xl h-4 overflow-hidden mt-2">
            <div
                className="h-full transition-all duration-700 ease-out bg-cyan-400 shadow-[0_0_10px_#00ffff]"
                style={{ width }}
            />
        </div>
    );
}
