'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cpu,
  ShieldCheck,
  Server,
  Maximize2,
  Lock,
} from 'lucide-react';
import Sofia3DDiagram from './Sofia3DDiagram';

export default function ArchitectureSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isModalOpen]);

  const featureCards = [
    {
      icon: Server,
      title: 'Docker sobre VPS Linux',
      desc: 'Operación continua del backend con Docker y Docker Compose en un servidor Linux (Vultr).',
      tag: 'Docker · Vultr',
      color: 'text-cyan-400',
    },
    {
      icon: Lock,
      title: 'Accesos Zero-Trust',
      desc: 'Conexiones protegidas mediante túneles SSH a través de Cloudflare Zero-Trust.',
      tag: 'SSH + Cloudflare',
      color: 'text-emerald-400',
    },
    {
      icon: ShieldCheck,
      title: 'Monitoreo activo',
      desc: 'Revisión continua para detectar fallos silenciosos antes de que afecten al servicio.',
      tag: 'Fallos silenciosos',
      color: 'text-red-400',
    },
    {
      icon: Cpu,
      title: 'Backend en Python',
      desc: 'Servicio desarrollado en Python. El visor 3D muestra el flujo interno entre sus componentes.',
      tag: 'Python',
      color: 'text-purple-400',
    },
  ];

  return (
    <section
      id="arquitectura"
      className="scroll-mt-20 py-16 md:py-28 px-4 md:px-8 max-w-7xl mx-auto relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-32 -z-10 w-[500px] h-[500px] bg-[var(--accent)] opacity-[0.04] blur-[150px] rounded-full" />
      <div className="absolute bottom-1/4 -right-32 -z-10 w-[500px] h-[500px] bg-purple-600 opacity-[0.04] blur-[150px] rounded-full" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-10 md:mb-16"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[var(--accent)] text-xs sm:text-sm font-medium mb-4 md:mb-6 font-mono">
          <Cpu className="w-4 h-4" /> SOFIA IA // VISOR 3D
        </div>

        <h2 className="text-3xl sm:text-5xl md:text-7xl font-black text-white mb-4 md:mb-6 tracking-tighter">
          Arquitectura de <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] via-cyan-300 to-purple-400">SOFIA IA en 3D</span>
        </h2>

        <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
          Explora de forma interactiva el flujo interno de <strong>SOFIA IA</strong>, el backend en Python que opero sobre Linux y Docker, con accesos protegidos por Cloudflare Zero-Trust.
        </p>

        {/* Action button: Fullscreen 3D Lab */}
        <div className="mt-6 md:mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="group relative inline-flex items-center justify-center gap-2 min-h-11 px-5 sm:px-8 py-3.5 rounded-full bg-gradient-to-r from-[var(--accent)] to-cyan-400 text-black font-bold text-xs sm:text-sm tracking-wide transition-all duration-300 hover:scale-105 shadow-[0_0_30px_rgba(88,216,245,0.35)] cursor-pointer whitespace-nowrap"
          >
            <Maximize2 className="w-4 h-4 shrink-0 transition-transform group-hover:scale-125" />
            Explorar en Pantalla Completa
          </button>
        </div>
      </motion.div>

      {/* Interactive 3D Diagram Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mb-10 md:mb-16"
      >
        <Sofia3DDiagram />
      </motion.div>

      {/* Highlights / Technical Pillars Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {featureCards.map((feat, index) => {
          const Icon = feat.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6 backdrop-blur-xl hover:border-[var(--accent)]/40 hover:bg-white/[0.08] transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-black/40 rounded-xl border border-white/10 group-hover:scale-110 transition-transform">
                  <Icon className={`w-5 h-5 ${feat.color}`} />
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-300 font-semibold">
                  {feat.tag}
                </span>
              </div>
              <h3 className="text-base font-bold text-white mb-2 group-hover:text-[var(--accent)] transition-colors">
                {feat.title}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                {feat.desc}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Fullscreen Modal View */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Visor 3D de SOFIA IA en pantalla completa"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 backdrop-blur-2xl p-0 md:p-6"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="w-full h-[100dvh] md:h-[92vh] md:max-w-[96vw] bg-[#08070E] rounded-none md:rounded-3xl overflow-hidden shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <Sofia3DDiagram isModal={true} onCloseModal={() => setIsModalOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
