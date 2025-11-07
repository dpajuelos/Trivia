import React from 'react';

interface CircuitBackgroundProps {
    children: React.ReactNode;
    variant?: 'default' | 'intense' | 'subtle';
}

export default function CircuitBackground({ children, variant = 'default' }: CircuitBackgroundProps) {
    const getIntensity = () => {
        switch (variant) {
            case 'intense':
                return 'opacity-30';
            case 'subtle':
                return 'opacity-10';
            default:
                return 'opacity-20';
        }
    };

    return (
        <div className="relative min-h-screen overflow-hidden">

            {/* Content */}
            <div className="relative z-10">
                {children}
            </div>

        </div>
    );
}