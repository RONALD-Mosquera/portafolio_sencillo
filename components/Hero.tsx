'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 pb-10 px-4 md:px-8">
      <div className="max-w-6xl w-full grid md:grid-cols-[30%_70%] gap-8 items-center">
        
        {/* Foto */}
        <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center md:justify-start"
        >
            <div className="relative w-64 h-64 md:w-80 md:h-80 overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
                 {/* Reemplaza con tu imagen real o usa un placeholder mejorado */}
                <img 
                    src="/foto_ronald_pro.png" 
                    alt="Ronald Mosquera" 
                    className="w-full h-full object-cover"
                />
            </div>
        </motion.div>

        {/* Contenido */}
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
        >
                        <div className="space-y-4 text-center md:text-left">
                <div className="flex flex-col md:flex-row items-center gap-6">
                    {/* Icono mejorado con efecto de brillo y cristal */}
                    <motion.div 
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.5, type: 'spring' }}
                        className="relative w-20 h-20 md:w-24 md:h-24 shrink-0"
                    >
                        <div className="absolute inset-0 bg-[var(--accent)] opacity-25 blur-2xl rounded-full" />
                        <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-white/10 shadow-2xl backdrop-blur-sm shadow-[var(--accent)]/20">
                            <img 
                                src="/icon.png" 
                                alt="Icon" 
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </motion.div>
                    
                    <h1 className="text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-500 leading-tight">
                        RONALD MOSQUERA
                    </h1>
                </div>

                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex items-center justify-center md:justify-start gap-3"
                >
                    <div className="h-[2px] w-12 bg-gradient-to-r from-[var(--accent)] to-transparent rounded-full hidden md:block" />
                    <h2 className="text-xl md:text-2xl text-[var(--accent)] font-medium tracking-wide">
                        Tech Lead & Data / IA Integrator
                    </h2>
                </motion.div>
            </div>


            <Card className="bg-white/5 border-none p-6 md:p-8 backdrop-blur-sm">
                <div className="space-y-4">
                    <h3 className="text-2xl font-bold flex items-center gap-2">
                        <span>🧠</span> Perfil Profesional
                    </h3>
                    <p className="text-gray-300 leading-relaxed text-lg text-justify">
                       Soy un desarrollador de software y arquitecto de sistemas con más de 10 años de experiencia combinada en infraestructura IT y desarrollo backend. Me especializo en la orquestación de datos, la integración de modelos de Inteligencia Artificial (LLMs) y la automatización de procesos complejos para crear ecosistemas digitales escalables.
                    </p>
                    <p className="text-gray-300 leading-relaxed text-lg text-justify">
                        Mi stack principal se centra en Python, bases de datos relacionales y arquitecturas Cloud (AWS, GCP). Gracias a mi sólida formación en telecomunicaciones y ciberseguridad, diseño soluciones robustas con una visión integral: desde la seguridad en la capa física y los protocolos de red (TCP/IP), hasta el despliegue optimizado en producción.
                    </p>
                </div>
            </Card>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="flex justify-center md:justify-start gap-4"
            >
               {/* Botones de acción si se desean agregar */}
            </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
