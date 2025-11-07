import React from 'react';

interface CyberSelectProps {
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    options: { value: string; label: string }[];
    error?: string;
    variant?: 'default' | 'error' | 'success';
    required?: boolean;
    className?: string;
}

export default function CyberSelect({
    label,
    name,
    value,
    onChange,
    options,
    error,
    variant = 'default',
    required = false,
    className = ''
}: CyberSelectProps) {
    const variantClasses = {
        default: 'border-cyan-500/50 focus:border-cyan-400 text-cyan-100',
        error: 'border-red-500/50 focus:border-red-400 text-red-100',
        success: 'border-green-500/50 focus:border-green-400 text-green-100'
    };

    const labelVariantClasses = {
        default: 'text-cyan-300',
        error: 'text-red-300',
        success: 'text-green-300'
    };

    return (
        <div className={`space-y-2 ${className}`}>
            <label className={`block text-sm font-medium ${labelVariantClasses[variant]}`}>
                {label}
                {required && <span className="text-red-400 ml-1">*</span>}
            </label>

            <div className="relative">
                <select
                    name={name}
                    value={value}
                    onChange={onChange}
                    required={required}
                    className={`
                        w-full px-4 py-3 
                        bg-black/50 backdrop-blur-sm
                        border-2 rounded-lg
                        ${variantClasses[variant]}
                        focus:outline-none focus:ring-2 focus:ring-cyan-400/50
                        transition-all duration-300
                        appearance-none cursor-pointer
                        ${error ? 'border-red-500/50' : ''}
                    `}
                >
                    <option value="" disabled className="bg-gray-900 text-gray-400">
                        Selecciona tu universidad
                    </option>
                    {options.map((option) => (
                        <option
                            key={option.value}
                            value={option.value}
                            className="bg-gray-900 text-gray-100 py-2"
                        >
                            {option.label}
                        </option>
                    ))}
                </select>

                {/* Custom dropdown arrow */}
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg
                        className={`w-5 h-5 ${variant === 'error' ? 'text-red-400' : 'text-cyan-400'}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>

                {/* Cyber glow effect */}
                <div className={`
                    absolute inset-0 rounded-lg pointer-events-none
                    ${variant === 'error' ? 'shadow-lg shadow-red-500/20' : 'shadow-lg shadow-cyan-500/20'}
                    transition-all duration-300
                `}></div>
            </div>

            {error && (
                <p className="text-red-400 text-xs mt-1 animate-pulse">
                    {error}
                </p>
            )}
        </div>
    );
}