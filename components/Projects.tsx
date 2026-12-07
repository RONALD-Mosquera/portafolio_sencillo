'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Rocket, Layers, Eye, Archive, Cpu } from 'lucide-react';
import { useState } from 'react';
import BackendModal from './BackendModal';
import { projects } from '@/lib/content';

type Featured = (typeof projects.featured)[number];

const FeaturedCard = ({ project, index }: { project: Featured; index: number }) => {
  const external = project.url.startsWith('http');

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="group relative flex flex-col bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl hover:border-[var(--accent)]/40 transition-colors"
    >
      <div className="relative aspect-video overflow-hidden bg-black/40">
        {project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={`Captura de ${project.title}`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Cpu className="w-20 h-20 text-white/30" />
          </div>
        )}
        <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-25`} />
        <a
          href={project.url}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          aria-label={external ? `Abrir ${project.title}` : `Ver arquitectura de ${project.title}`}
          className="absolute top-4 right-4 p-3 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-[var(--accent)] hover:text-black transition-all border border-white/20"
        >
          <ExternalLink className="w-5 h-5" />
        </a>
      </div>

      <div className="p-6 md:p-8 flex flex-col gap-5 flex-1">
        <header>
          <p className="text-xs font-mono uppercase tracking-widest text-[var(--accent)] mb-1">
            {project.kind}
          </p>
          <h3 className="text-3xl font-bold text-white">{project.title}</h3>
        </header>

        <ul className="flex flex-wrap gap-3">
          {project.metrics.map((m) => (
            <li
              key={m.label}
              className="px-4 py-2 rounded-xl bg-black/30 border border-white/10 text-center"
            >
              <span className="block text-xl font-black text-[var(--accent)]">{m.value}</span>
              <span className="block text-[11px] text-gray-400">{m.label}</span>
            </li>
          ))}
        </ul>

        <dl className="space-y-3">
          {project.highlights.map((h) => (
            <div key={h.title}>
              <dt className="text-sm font-semibold text-white">{h.title}</dt>
              <dd className="text-sm text-gray-400 leading-relaxed">{h.text}</dd>
            </div>
          ))}
        </dl>

        <ul className="flex flex-wrap gap-2 mt-auto pt-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-300"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
};

export default function Projects() {
  const [isBackendModalOpen, setIsBackendModalOpen] = useState(false);

  return (
    <section
      id="proyectos"
      className="scroll-mt-20 py-24 px-4 md:px-8 max-w-7xl mx-auto relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-[var(--accent)] opacity-[0.03] blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 bg-purple-500 opacity-[0.03] blur-[120px] rounded-full" />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-14"
      >
        <h2 className="text-3xl font-bold mb-4 flex items-center gap-2 text-[var(--accent)]">
          <Rocket className="w-8 h-8" /> Proyectos destacados
        </h2>
        <p className="text-gray-400 text-lg max-w-3xl">
          Dos sistemas que desarrollo y opero en producción: Simbionte (agentes de IA, OCR y RAG para restaurantes) y SOFIA IA (backend en Python sobre Linux, Docker y Zero-Trust).
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8">
        {projects.featured.map((project, index) => (
          <FeaturedCard key={project.id} project={project} index={index} />
        ))}
      </div>

      {/* Acceso a diagramas y visor 3D */}
      <motion.button
        type="button"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        onClick={() => setIsBackendModalOpen(true)}
        className="mt-8 w-full text-left group flex flex-col md:flex-row md:items-center gap-4 md:gap-6 p-6 bg-gradient-to-br from-[#1E1C27] to-[#16141d] border border-[var(--accent)]/30 rounded-3xl hover:border-[var(--accent)] transition-colors cursor-pointer"
      >
        <Layers className="w-10 h-10 text-[var(--accent)] shrink-0" />
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white group-hover:text-[var(--accent)] transition-colors">
            Diagramas de arquitectura
          </h3>
          <p className="text-gray-400 text-sm">
            Diagramas técnicos de Simbionte y del motor VAM, y visor 3D interactivo de SOFIA IA.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--accent)] text-black rounded-full font-bold text-sm">
          <Eye className="w-4 h-4" /> Ver arquitecturas
        </span>
      </motion.button>

      {/* Archivo: proyectos web anteriores */}
      <div className="mt-16">
        <h3 className="text-lg font-semibold text-gray-300 mb-4 flex items-center gap-2">
          <Archive className="w-5 h-5" /> Proyectos web anteriores
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {projects.archive.map((p) => (
            <div key={p.title} className="p-5 rounded-2xl bg-white/[0.03] border border-white/5">
              <div className="flex items-baseline justify-between gap-3 mb-1">
                <h4 className="font-semibold text-white">{p.title}</h4>
                <span className="text-xs text-gray-500 whitespace-nowrap">{p.period}</span>
              </div>
              <p className="text-sm text-gray-400">{p.text}</p>
            </div>
          ))}
        </div>
      </div>

      <BackendModal isOpen={isBackendModalOpen} onClose={() => setIsBackendModalOpen(false)} />
    </section>
  );
}
