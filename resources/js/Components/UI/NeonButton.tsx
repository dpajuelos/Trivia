import React from 'react';

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'danger';
    size?: 'sm' | 'md' | 'lg';
}

export default function NeonButton({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    ...props
}: Props) {
    const getVariantStyles = () => {
        switch (variant) {
            case 'secondary':
                return 'border-yellow-400 text-yellow-300 shadow-[0_0_10px_rgba(255,255,0,0.5)] hover:bg-yellow-400 hover:text-black';
            case 'danger':
                return 'border-red-400 text-red-300 shadow-[0_0_10px_rgba(255,0,0,0.5)] hover:bg-red-400 hover:text-white';
            default:
                return 'border-cyan-400 text-cyan-300 shadow-[0_0_10px_rgba(0,255,255,0.5)] hover:bg-cyan-400 hover:text-black';
        }
    };

    const getSizeStyles = () => {
        switch (size) {
            case 'sm':
                return 'px-4 py-2 text-sm';
            case 'lg':
                return 'px-8 py-4 text-lg';
            default:
                return 'px-6 py-3';
        }
    };

    return (
        <button
            {...props}
            className={`
                bg-transparent border-2 rounded-xl font-bold uppercase tracking-wider
                transition-all duration-300 transform hover:scale-105
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-400
                disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
                ${getVariantStyles()}
                ${getSizeStyles()}
                ${className}
            `}
        >
            <span className="relative z-10">{children}</span>
        </button>
    );
}
