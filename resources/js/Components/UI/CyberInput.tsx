import React from 'react';

interface CyberInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    variant?: 'default' | 'success' | 'error';
}

export default function CyberInput({
    label,
    error,
    variant = 'default',
    className = '',
    ...props
}: CyberInputProps) {
    const getVariantStyles = () => {
        switch (variant) {
            case 'success':
                return 'border-green-400 focus:ring-green-400 shadow-[0_0_10px_rgba(34,197,94,0.3)]';
            case 'error':
                return 'border-red-400 focus:ring-red-400 shadow-[0_0_10px_rgba(239,68,68,0.3)]';
            default:
                return 'border-cyan-400 focus:ring-cyan-400 shadow-[0_0_10px_rgba(0,255,255,0.3)]';
        }
    };

    return (
        <div className="space-y-1">
            {label && (
                <label className="block text-sm font-medium text-cyan-300 uppercase tracking-wider">
                    {label}
                </label>
            )}

            <div className="relative">
                <input
                    {...props}
                    className={`
                        w-full px-4 py-3 bg-black/80 border-2 rounded-lg 
                        text-cyan-100 placeholder-cyan-500/50 font-mono
                        focus:outline-none focus:ring-2 transition-all duration-300
                        ${getVariantStyles()}
                        ${className}
                    `}
                />

                {/* Corner decorations */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-inherit" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-inherit" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-inherit" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-inherit" />
            </div>

            {error && (
                <p className="text-red-400 text-sm font-medium animate-pulse">
                    ⚠ {error}
                </p>
            )}
        </div>
    );
}