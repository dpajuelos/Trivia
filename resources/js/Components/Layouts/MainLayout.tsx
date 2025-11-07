import React from 'react';
import CircuitBackground from '@/Components/UI/CircuitBackground';

interface MainLayoutProps {
    children: React.ReactNode;
    variant?: 'default' | 'intense' | 'subtle';
    hideFooter?: boolean;
}

export default function MainLayout({ children, variant = 'default', hideFooter = false }: MainLayoutProps) {
    return (
        <CircuitBackground variant={variant}>
            <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-950 to-black text-cyber-gray-100 flex flex-col">
                {/* Header */}
                <header className="relative z-20 bg-cyber-black/40 backdrop-blur-md">
                    {/* Animated scan line */}
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-cyan-300 to-transparent animate-pulse"></div>

                    <div className="max-w-7xl mx-auto px-6 py-4">
                        <div className="flex items-center justify-center">
                            {/* Logo y título centrado */}
                            <div className="flex items-center space-x-6">
                                {/* Título con efectos glitch */}
                                <div className="space-y-1 text-center">
                                    <h1 className="text-4xl font-black text-cyber-blue tracking-wider glitch-intense hover:text-cyber-blue-light transition-colors duration-300" data-text="HUARAZ">
                                        HUARAZ
                                    </h1>
                                    <div className="flex items-center justify-center space-x-2">
                                        <span className="text-sm text-cyber-red font-bold tracking-[0.3em]">
                                            404 NOT FOUND
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom scan line */}
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-cyan-400 to-transparent opacity-50"></div>
                </header>

                {/* Main Content */}
                <main className="flex-1 flex items-center justify-center p-4">
                    <div className="w-full max-w-4xl">
                        {children}
                    </div>
                </main>

                {/* Footer */}
                {!hideFooter && (
                    <footer className="relative z-20 border-t border-cyan-500/30 bg-linear-to-t from-black/80 via-gray-900/60 to-transparent backdrop-blur-lg">
                        {/* Scan Lines Effect */}
                        <div className="absolute inset-0 bg-linear-to-b from-transparent via-cyan-400/5 to-transparent pointer-events-none">
                            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_98%,rgba(0,212,255,0.1)_100%)] bg-size-[20px_100%] animate-pulse"></div>
                        </div>

                        <div className="relative p-6">
                            <div className="max-w-7xl mx-auto">
                                {/* Organizadores */}
                                <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0 mb-6">
                                    <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
                                        <div className="flex items-center space-x-3">
                                            <span className="text-cyber-blue-light text-lg font-bold tracking-wider">ORGANIZA:</span>
                                            <div className="flex items-center space-x-4">
                                                {/* UNASAM */}
                                                <div className="relative group cursor-pointer">
                                                    <div className="w-16 h-16 bg-linear-to-br from-cyan-300 via-cyan-600 to-cyan-800 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/30 hover:scale-110 hover:shadow-cyan-500/60 hover:rotate-3 transition-all duration-300 border-2 border-cyan-500/40 hover:border-cyan-400">
                                                        <img
                                                            src="images/unasam.png"
                                                            alt="UNASAM Logo"
                                                            className="object-contain"
                                                            loading="lazy"
                                                            onError={(e) => {
                                                                const target = e.currentTarget as HTMLImageElement;
                                                                target.style.display = 'none';
                                                                const fallback = target.nextElementSibling as HTMLElement;
                                                                if (fallback) {
                                                                    fallback.style.display = 'flex';
                                                                    fallback.classList.add('text-cyber-black', 'text-sm', 'font-black', 'items-center', 'justify-center', 'w-full', 'h-full');
                                                                }
                                                            }}
                                                        />
                                                        <span className="text-cyber-black text-sm font-black hidden">UN</span>
                                                        <div className="absolute inset-0 bg-linear-to-br from-cyan-300/20 to-transparent rounded-xl pointer-events-none"></div>
                                                    </div>
                                                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-cyber-black/90 border border-cyan-500/50 text-cyber-blue-light text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap font-mono shadow-lg">
                                                        <div className="text-center">
                                                            <div className="font-bold">UNASAM</div>
                                                            <div className="text-cyber-blue/80 text-xs">Universidad Nacional</div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* CiberSecUnasam */}
                                                <div className="relative group cursor-pointer">
                                                    <div className="w-16 h-16 bg-linear-to-br from-red-400 via-red-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/30 hover:scale-110 hover:shadow-red-500/60 hover:rotate-3 transition-all duration-300 border-2 border-red-400/40 hover:border-red-300">
                                                        <img
                                                            src="/images/cibersec.png"
                                                            alt="CiberSecUnasam Logo"
                                                            className="object-contain"
                                                            loading="lazy"
                                                            onError={(e) => {
                                                                const target = e.currentTarget as HTMLImageElement;
                                                                target.style.display = 'none';
                                                                const fallback = target.nextElementSibling as HTMLElement;
                                                                if (fallback) {
                                                                    fallback.style.display = 'flex';
                                                                    fallback.classList.add('text-white', 'text-sm', 'font-black', 'items-center', 'justify-center', 'w-full', 'h-full');
                                                                }
                                                            }}
                                                        />
                                                        <span className="text-white text-sm font-black hidden">CS</span>
                                                        <div className="absolute inset-0 bg-linear-to-br from-red-300/20 to-transparent rounded-xl pointer-events-none"></div>
                                                    </div>
                                                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/90 border border-red-400/50 text-red-300 text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap font-mono shadow-lg">
                                                        <div className="text-center">
                                                            <div className="font-bold">CiberSecUnasam</div>
                                                            <div className="text-red-400/80 text-xs">Grupo de Ciberseguridad</div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Sistemas */}
                                                <div className="relative group cursor-pointer">
                                                    <div className="w-16 h-16 bg-linear-to-br from-green-500 via-green-600 to-green-800 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30 hover:scale-110 hover:shadow-purple-500/60 hover:rotate-3 transition-all duration-300 border-2 border-purple-400/40 hover:border-purple-300">
                                                        <img
                                                            src="/images/sistemas.png"
                                                            alt="Sistemas Logo"
                                                            className="w-12 h-12 object-contain"
                                                            loading="lazy"
                                                            onError={(e) => {
                                                                const target = e.currentTarget as HTMLImageElement;
                                                                target.style.display = 'none';
                                                                const fallback = target.nextElementSibling as HTMLElement;
                                                                if (fallback) {
                                                                    fallback.style.display = 'flex';
                                                                    fallback.classList.add('text-white', 'text-sm', 'font-black', 'items-center', 'justify-center', 'w-full', 'h-full');
                                                                }
                                                            }}
                                                        />
                                                        <span className="text-white text-sm font-black hidden">TL</span>
                                                        <div className="absolute inset-0 bg-linear-to-br from-purple-300/20 to-transparent rounded-xl pointer-events-none"></div>
                                                    </div>
                                                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/90 border border-purple-400/50 text-purple-300 text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap font-mono shadow-lg">
                                                        <div className="text-center">
                                                            <div className="font-bold">Ingeniería de Sistemas e Informática</div>
                                                            <div className="text-purple-400/80 text-xs">Escuela Profesional</div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="text-cyan-300 text-sm font-medium">
                                            <span className="text-green-300/90 font-bold tracking-wide">CiberSecUnasam</span>
                                            <span className="text-cyan-500/70 mx-2">•</span>
                                            <span className="text-red-300/90">Ciberseguridad</span>
                                        </div>
                                    </div>

                                    <div className="text-center md:text-right">
                                        <div className="text-blue-400 text-lg font-bold tracking-wider">
                                            Universidad Nacional Santiago Antúnez de Mayolo
                                        </div>
                                        <div className="text-cyan-200 text-sm text-center">
                                            Escuela de Ingeniería de Sistemas e Informática
                                        </div>

                                    </div>
                                </div>

                                {/* Copyright */}
                                <div className="border-t border-cyan-500/20 pt-4 text-center">
                                    <p className="text-cyan-400/70 text-xs font-mono">
                                        © 2025 HUARAZ 404 NOT FOUND
                                        <span className="text-cyan-500/70 mx-2">•</span>
                                        Cybersecurity Conference
                                        <span className="text-cyan-500/70 mx-2">•</span>
                                        <span className="text-cyan-300/70 font-medium">Todos los derechos reservados</span>
                                    </p>
                                    <p className="text-cyan-500/50 text-xs mt-1 font-mono">
                                        Powered by CiberSecUnasam
                                    </p>
                                </div>
                            </div>
                        </div>
                    </footer>
                )}
            </div>
        </CircuitBackground>
    );
}
