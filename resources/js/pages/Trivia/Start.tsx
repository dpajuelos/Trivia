import React, { useState } from 'react';
import { router } from '@inertiajs/react';
import MainLayout from '@/Components/Layouts/MainLayout';
import GlitchTitle from '@/Components/UI/GlitchTitle';
import NeonButton from '@/Components/UI/NeonButton';
import CyberCard from '@/Components/UI/CyberCard';
import CyberInput from '@/Components/UI/CyberInput';
import CyberSelect from '@/Components/UI/CyberSelect';

export default function Start() {
    const [form, setForm] = useState({
        nombres: '',
        apellidos: '',
        carrera: '',
        universidad: '',
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });

        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
    };

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });

        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
    };

    const universityOptions = [
        { value: 'unasam', label: 'Universidad Nacional Santiago Antúnez de Mayolo' },
        { value: 'ucv', label: 'Universidad César Vallejo' },
        { value: 'otros', label: 'Otros' }
    ];

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!form.nombres.trim()) newErrors.nombres = 'Los nombres son obligatorios';
        if (!form.apellidos.trim()) newErrors.apellidos = 'Los apellidos son obligatorios';
        if (!form.carrera.trim()) newErrors.carrera = 'La carrera es obligatoria';
        if (!form.universidad.trim()) newErrors.universidad = 'La universidad es obligatoria';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsLoading(true);
        router.post('/trivia/start', form, {
            onFinish: () => setIsLoading(false)
        });
    };

    const handleViewLeaderboard = () => {
        router.get('/trivia/leaderboard');
    };

    return (
        <MainLayout>
            {/* Background overlay for better contrast */}
            <div className="absolute inset-0 bg-linear-to-br from-black/70 via-blue-900/30 to-black/70 z-0"></div>

            {/* Cybersecurity themed background elements */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                {/* Circuit board background pattern */}
                <div className="absolute inset-0 opacity-20">
                    <svg className="w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
                        {/* Main circuit paths */}
                        <defs>
                            <linearGradient id="circuitGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.8" />
                                <stop offset="50%" stopColor="#00ff80" stopOpacity="0.6" />
                                <stop offset="100%" stopColor="#8000ff" stopOpacity="0.4" />
                            </linearGradient>
                        </defs>

                        {/* Horizontal circuit lines */}
                        <path d="M0,100 L200,100 L220,120 L300,120 L320,100 L500,100 L520,80 L700,80 L720,100 L1200,100"
                            stroke="url(#circuitGlow)" strokeWidth="2" fill="none" className="animate-pulse" />
                        <path d="M0,200 L150,200 L170,180 L400,180 L420,200 L600,200 L620,220 L800,220 L820,200 L1200,200"
                            stroke="#00d4ff" strokeWidth="1.5" fill="none" opacity="0.7" />
                        <path d="M0,300 L300,300 L320,320 L500,320 L520,300 L800,300 L820,280 L1200,280"
                            stroke="#00ff80" strokeWidth="1" fill="none" opacity="0.5" />
                        <path d="M0,500 L250,500 L270,520 L450,520 L470,500 L650,500 L670,480 L900,480 L920,500 L1200,500"
                            stroke="#8000ff" strokeWidth="1.5" fill="none" opacity="0.6" />
                        <path d="M0,600 L180,600 L200,580 L380,580 L400,600 L580,600 L600,620 L780,620 L800,600 L1200,600"
                            stroke="#ff0080" strokeWidth="1" fill="none" opacity="0.4" />

                        {/* Vertical circuit lines */}
                        <path d="M150,0 L150,200 L170,220 L170,400 L150,420 L150,600 L170,620 L170,800"
                            stroke="#00d4ff" strokeWidth="1" fill="none" opacity="0.6" />
                        <path d="M350,0 L350,150 L370,170 L370,350 L350,370 L350,550 L370,570 L370,800"
                            stroke="#00ff80" strokeWidth="1.5" fill="none" opacity="0.5" />
                        <path d="M550,0 L550,180 L570,200 L570,380 L550,400 L550,580 L570,600 L570,800"
                            stroke="#8000ff" strokeWidth="1" fill="none" opacity="0.7" />
                        <path d="M750,0 L750,120 L770,140 L770,320 L750,340 L750,520 L770,540 L770,800"
                            stroke="#ff0080" strokeWidth="1.5" fill="none" opacity="0.4" />
                        <path d="M950,0 L950,250 L970,270 L970,450 L950,470 L950,650 L970,670 L970,800"
                            stroke="#00d4ff" strokeWidth="1" fill="none" opacity="0.6" />

                        {/* Circuit nodes and connection points */}
                        <circle cx="200" cy="100" r="4" fill="#00d4ff" className="animate-ping" style={{ animationDelay: '0.5s' }} />
                        <circle cx="320" cy="100" r="3" fill="#00ff80" className="animate-ping" style={{ animationDelay: '1s' }} />
                        <circle cx="520" cy="80" r="3.5" fill="#8000ff" className="animate-ping" style={{ animationDelay: '1.5s' }} />
                        <circle cx="720" cy="100" r="3" fill="#ff0080" className="animate-ping" style={{ animationDelay: '2s' }} />

                        <circle cx="170" cy="180" r="3" fill="#00d4ff" opacity="0.8" />
                        <circle cx="420" cy="200" r="3.5" fill="#00ff80" opacity="0.7" />
                        <circle cx="620" cy="220" r="3" fill="#8000ff" opacity="0.6" />
                        <circle cx="820" cy="200" r="3" fill="#ff0080" opacity="0.5" />

                        <circle cx="320" cy="320" r="4" fill="#00ff80" className="animate-pulse" />
                        <circle cx="520" cy="300" r="3" fill="#8000ff" className="animate-pulse" style={{ animationDelay: '0.7s' }} />
                        <circle cx="670" cy="480" r="3.5" fill="#ff0080" className="animate-pulse" style={{ animationDelay: '1.2s' }} />

                        {/* Microchip representations */}
                        <rect x="180" y="280" width="40" height="40" fill="none" stroke="#00d4ff" strokeWidth="2" opacity="0.6" />
                        <rect x="185" y="285" width="30" height="30" fill="#00d4ff" opacity="0.1" />

                        <rect x="680" y="150" width="35" height="35" fill="none" stroke="#00ff80" strokeWidth="1.5" opacity="0.5" />
                        <rect x="685" y="155" width="25" height="25" fill="#00ff80" opacity="0.1" />

                        <rect x="480" y="450" width="45" height="45" fill="none" stroke="#8000ff" strokeWidth="2" opacity="0.7" />
                        <rect x="485" y="455" width="35" height="35" fill="#8000ff" opacity="0.1" />
                    </svg>
                </div>

                {/* Animated circuit flow effects */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-20 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-cyan-400/50 to-transparent animate-pulse"></div>
                    <div className="absolute top-40 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-green-400/40 to-transparent animate-pulse" style={{ animationDelay: '1s' }}></div>
                    <div className="absolute top-60 left-0 w-full h-0.5 bg-linear-to-r from-transparent via-purple-400/30 to-transparent animate-pulse" style={{ animationDelay: '2s' }}></div>
                </div>

                {/* RGB Distortion Glitch Effect - Specific Areas */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {/* Top left corner glitch */}
                    <div className="absolute top-0 left-0 w-64 h-48 overflow-hidden">
                        <div className="absolute inset-0 bg-red-500/8 mix-blend-screen rgb-glitch-red"></div>
                        <div className="absolute inset-0 bg-green-500/8 mix-blend-screen rgb-glitch-green"></div>
                        <div className="absolute inset-0 bg-blue-500/8 mix-blend-screen rgb-glitch-blue"></div>
                    </div>

                    {/* Bottom right corner glitch */}
                    <div className="absolute bottom-0 right-0 w-80 h-60 overflow-hidden">
                        <div className="absolute inset-0 bg-red-500/6 mix-blend-screen rgb-glitch-red-2"></div>
                        <div className="absolute inset-0 bg-green-500/6 mix-blend-screen rgb-glitch-green-2"></div>
                        <div className="absolute inset-0 bg-blue-500/6 mix-blend-screen rgb-glitch-blue-2"></div>
                    </div>

                </div>
                {/* Floating security icons */}
                <div className="absolute top-60 right-20 text-cyan-400/30 text-6xl animate-float">
                    🔒
                </div>
                <div className="absolute bottom-80 left-16 text-red-400/30 text-4xl animate-float-delayed">
                    🛡️
                </div>
                <div className="absolute top-8/12 right-40 text-purple-400/30 text-5xl animate-float-slow">
                    ⚡
                </div>
            </div>

            <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
                {/* Left Side - Welcome */}
                <div className="text-center lg:text-left space-y-6">
                    <div>
                        <GlitchTitle text="HUARAZ" />
                        <div className="text-6xl md:text-8xl font-bold text-white mt-2 drop-shadow-2xl">
                            404 NOT FOUND
                        </div>
                        <div className="text-2xl md:text-3xl text-cyan-400 font-bold mt-4 drop-shadow-lg">
                            CYBERSECURITY CONFERENCE
                        </div>
                    </div>

                    <div className="space-y-4 text-lg">
                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-cyan-400 rounded-full flex items-center justify-center text-black font-bold text-xl shadow-lg shadow-cyan-400/50">
                                6
                            </div>
                            <div>
                                <p className="text-cyan-300 font-bold drop-shadow-lg">DE NOVIEMBRE 9:00 AM</p>
                                <p className="text-cyan-100 text-sm drop-shadow-md">MODALIDAD ONLINE</p>
                            </div>
                        </div>

                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-cyan-400 rounded-full flex items-center justify-center text-black font-bold text-xl shadow-lg shadow-cyan-400/50">
                                7
                            </div>
                            <div>
                                <p className="text-cyan-300 font-bold drop-shadow-lg">DE NOVIEMBRE 9:00 AM</p>
                                <p className="text-cyan-100 text-sm drop-shadow-md">MODALIDAD PRESENCIAL</p>
                                <p className="text-cyan-100 text-xs drop-shadow-md">AUDITORIO DE TELEMÁTICA - UNASAM</p>
                            </div>
                        </div>
                    </div>

                    <div className="text-cyan-300 text-lg drop-shadow-lg">
                        Demuestra tus conocimientos en ciberseguridad
                    </div>
                </div>

                {/* Right Side - Registration Form */}
                <CyberCard variant="default" className="max-w-lg mx-auto w-dvw">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-red-500 mb-3">
                            REGISTRO PARA TRIVIA
                        </h2>
                        <p className="text-red-300 text-base">
                            Completa tus datos para participar
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <CyberInput
                            label="Nombres"
                            name="nombres"
                            placeholder="Ingresa tus nombres"
                            value={form.nombres}
                            onChange={handleChange}
                            error={errors.nombres}
                            variant={errors.nombres ? 'error' : 'default'}
                            autoComplete="off"
                            required
                        />

                        <CyberInput
                            label="Apellidos"
                            name="apellidos"
                            placeholder="Ingresa tus apellidos"
                            value={form.apellidos}
                            onChange={handleChange}
                            error={errors.apellidos}
                            variant={errors.apellidos ? 'error' : 'default'}
                            autoComplete="off"
                            required
                        />

                        <CyberInput
                            label="Carrera"
                            name="carrera"
                            placeholder="Tu carrera profesional"
                            value={form.carrera}
                            onChange={handleChange}
                            error={errors.carrera}
                            variant={errors.carrera ? 'error' : 'default'}
                            autoComplete="ON"
                            required
                        />

                        <CyberSelect
                            label="Universidad"
                            name="universidad"
                            value={form.universidad}
                            onChange={handleSelectChange}
                            options={universityOptions}
                            error={errors.universidad}
                            variant={errors.universidad ? 'error' : 'default'}
                            required
                        />

                        <div className="pt-6">
                            <NeonButton
                                type="submit"
                                disabled={isLoading}
                                className="w-full text-lg py-4"
                            >

                                {isLoading ? 'INICIANDO...' : 'COMENZAR TRIVIA'}
                            </NeonButton>
                        </div>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center my-6">
                        <div className="flex-1 h-px bg-linear-to-r from-transparent via-cyan-400/50 to-transparent"></div>
                        <span className="px-3 text-cyan-400 text-sm font-bold">O</span>
                        <div className="flex-1 h-px bg-linear-to-r from-transparent via-cyan-400/50 to-transparent"></div>
                    </div>

                    {/* Navigation Options */}
                    <div className="space-y-3">


                        <NeonButton
                            onClick={handleViewLeaderboard}
                            variant="secondary"
                            className="w-full py-3 text-base"
                        >
                            VER LEADERBOARD
                        </NeonButton>


                        <div className="text-center pt-2">
                            <p className="text-gray-400 text-xs">
                                🎯 ¿Primera vez? ¡Revisa el leaderboard para conocer el nivel de competencia!
                            </p>
                        </div>
                    </div>
                </CyberCard>
            </div>
        </MainLayout>
    );
}
