import React from 'react';

interface GlitchTitleProps {
  text: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export default function GlitchTitle({ text, size = 'lg', className = '' }: GlitchTitleProps) {
  const sizeClasses = {
    sm: 'text-2xl md:text-3xl',
    md: 'text-3xl md:text-4xl',
    lg: 'text-4xl md:text-5xl',
    xl: 'text-5xl md:text-6xl'
  };

  return (
    <div className="relative flex items-center justify-center">
      <h1
        className={`
                    ${sizeClasses[size]} 
                    font-bold text-center text-cyan-300 
                    tracking-[0.2em] uppercase
                    glitch select-none
                    ${className}
                `}
        data-text={text}
      >
        {text}
      </h1>

      <style>{`
                .glitch-minimal {
                    position: relative;
                    z-index: 1;
                    transition: all 0.3s ease;
                }

                .glitch-minimal:hover {
                    text-shadow: 
                        0 0 10px rgba(6, 182, 212, 0.5),
                        0 0 20px rgba(6, 182, 212, 0.3),
                        0 0 30px rgba(6, 182, 212, 0.2);
                }

                .glitch-minimal::before,
                .glitch-minimal::after {
                    content: attr(data-text);
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    opacity: 0;
                    pointer-events: none;
                }

                .glitch-minimal::before {
                    color: #ff0080;
                    z-index: -1;
                    animation: glitch-minimal-1 3s infinite;
                    clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
                }

                .glitch-minimal::after {
                    color: #00ff80;
                    z-index: -2;
                    animation: glitch-minimal-2 2.5s infinite;
                    clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%);
                }

                @keyframes glitch-minimal-1 {
                    0%, 90%, 100% {
                        opacity: 0;
                        transform: translate(0);
                    }
                    91%, 94% {
                        opacity: 0.7;
                        transform: translate(1px, -1px);
                    }
                    92%, 93% {
                        opacity: 0.8;
                        transform: translate(-1px, 1px);
                    }
                }

                @keyframes glitch-minimal-2 {
                    0%, 85%, 100% {
                        opacity: 0;
                        transform: translate(0);
                    }
                    86%, 89% {
                        opacity: 0.6;
                        transform: translate(-1px, 1px);
                    }
                    87%, 88% {
                        opacity: 0.9;
                        transform: translate(1px, -1px);
                    }
                }

                /* Efecto de pulsación sutil */
                .glitch-minimal {
                    animation: minimal-pulse 4s ease-in-out infinite;
                }

                @keyframes minimal-pulse {
                    0%, 100% {
                        text-shadow: 
                            0 0 5px rgba(6, 182, 212, 0.3),
                            0 0 10px rgba(6, 182, 212, 0.2);
                    }
                    50% {
                        text-shadow: 
                            0 0 8px rgba(6, 182, 212, 0.4),
                            0 0 15px rgba(6, 182, 212, 0.3),
                            0 0 20px rgba(6, 182, 212, 0.1);
                    }
                }

                /* Responsive adjustments */
                @media (max-width: 640px) {
                    .glitch-minimal {
                        letter-spacing: 0.1em;
                    }
                }
            `}</style>
    </div>
  );
}
