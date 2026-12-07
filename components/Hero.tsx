'use client';

import { motion } from 'framer-motion';
import { Download, Mail, FolderOpen, MapPin } from 'lucide-react';
import { site, hero } from '@/lib/content';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center pt-24 pb-10 px-4 md:px-8"
    >
      <div className="max-w-6xl w-full grid md:grid-cols-[30%_70%] gap-8 items-center">
        {/* Foto */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center md:justify-start"
        >
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/foto_ronald_pro.png"
              alt="Ronald Mosquera, AI Engineer y técnico en redes corporativas"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Contenido */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-5 sm:space-y-6 text-center md:text-left"
        >
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-500 leading-tight">
            {site.name}
          </h1>

          <h2 className="text-xl md:text-2xl text-[var(--accent)] font-medium tracking-wide">
            {site.headline}
          </h2>

          <div className="space-y-3 text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto md:mx-0">
            {hero.valueProp.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>

          <ul className="flex flex-wrap justify-center md:justify-start gap-2">
            {hero.badges.map((badge, i) => (
              <li
                key={badge}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm border ${
                  i === 1
                    ? 'bg-emerald-500/10 border-emerald-400/40 text-emerald-300'
                    : 'bg-white/5 border-white/10 text-gray-300'
                }`}
              >
                {i === 0 && <MapPin className="w-3.5 h-3.5" />}
                {badge}
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row flex-wrap justify-center md:justify-start gap-3 pt-2">
            <a
              href="#contacto"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[var(--accent)] text-black font-bold rounded-xl hover:bg-cyan-300 transition-all"
            >
              <Mail className="w-5 h-5" /> Contactar
            </a>
            <a
              href="#proyectos"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/5 border border-white/15 text-white font-semibold rounded-xl hover:bg-white/10 transition-all"
            >
              <FolderOpen className="w-5 h-5" /> Ver proyectos
            </a>
            <a
              href={site.cvPath}
              download={site.cvDownloadName}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/5 border border-white/15 text-white font-semibold rounded-xl hover:bg-white/10 transition-all"
            >
              <Download className="w-5 h-5" /> Descargar CV
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
