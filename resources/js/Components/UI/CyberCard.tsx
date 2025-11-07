import React from 'react';

interface CyberCardProps {
    children: React.ReactNode;
    variant?: 'default' | 'highlighted' | 'danger';
    className?: string;
}

export default function CyberCard({ children, variant = 'default', className = '' }: CyberCardProps) {
    const getVariantStyles = () => {
        switch (variant) {
            case 'highlighted':
                return 'border-yellow-400 shadow-[0_0_20px_rgba(255,255,0,0.3)] bg-gradient-to-br from-black/80 to-yellow-900/20';
            case 'danger':
                return 'border-red-400 shadow-[0_0_20px_rgba(255,0,0,0.3)] bg-gradient-to-br from-black/80 to-red-900/20';
            default:
                return 'border-cyan-400 shadow-[0_0_20px_rgba(0,255,255,0.3)] bg-gradient-to-br from-black/80 to-cyan-900/20';
        }
    };

    return (
        <div className={`
            relative p-6 rounded-xl border-2 backdrop-blur-sm
            ${getVariantStyles()}
            ${className}
        `}>
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
}