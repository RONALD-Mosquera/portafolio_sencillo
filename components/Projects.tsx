'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Rocket } from 'lucide-react';
import React, { useState } from 'react';
import BackendModal from './BackendModal';
import { Eye, Layers } from 'lucide-react';


const proyectos = [
  {
    titulo: "Simbionte",
    url: "https://simbionte.net",
    descripcion: "Ecosistema digital avanzado con integración de inteligencia artificial y diseño vanguardista.",
    imagen: "/projects/simbionte.png",
    color: "from-blue-600 to-cyan-400"
  },
  {
    titulo: "Celeste Global Ventures",
    url: "https://celesteglobalventures.com",
    descripcion: "Plataforma de servicios premium para E-commerce y SaaS con enfoque en escalabilidad global.",
    imagen: "/projects/celeste.png",
    color: "from-purple-600 to-indigo-400"
  },
  {
    titulo: "BioCoach 360",
    url: "https://biocoach360.netlify.app",
    descripcion: "Motor metabólico y panel de control de salud inteligente para un seguimiento biológico preciso.",
    imagen: "/projects/biocoach.png",
    color: "from-emerald-600 to-teal-400"
  }
];

const ProjectCard = ({ project, index }: { project: typeof proyectos[0], index: number }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.2, ease: [0.23, 1, 0.32, 1] }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative group bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl"
      >
        <div className="relative aspect-video overflow-hidden">
          <motion.img
            src={project.imagen}
            alt={project.titulo}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            style={{ transform: "translateZ(50px)" }}
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />
          
          <div className="absolute top-4 right-4" style={{ transform: "translateZ(80px)" }}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-black/50 backdrop-blur-md rounded-full text-white hover:bg-[var(--accent)] hover:text-black transition-all duration-300 border border-white/20"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="p-8" style={{ transform: "translateZ(60px)" }}>
          <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[var(--accent)] transition-colors">
            {project.titulo}
          </h3>
          <p className="text-gray-400 leading-relaxed mb-6">
            {project.descripcion}
          </p>
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-gray-500 uppercase">
            <span className="w-8 h-[1px] bg-gray-700" />
            PROYECTO SELECCIONADO
          </div>
        </div>

        {/* Shine effect */}
        <div className="absolute inset-0 pointer-events-none group-hover:bg-gradient-to-br from-white/10 via-transparent to-transparent transition-opacity duration-500 opacity-0 group-hover:opacity-100" />
      </motion.div>
    </motion.div>
  );
};

export default function Projects() {
  const [isBackendModalOpen, setIsBackendModalOpen] = useState(false);
  return (
    <section id="proyectos" className="py-32 px-4 md:px-8 max-w-7xl mx-auto relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-[var(--accent)] opacity-[0.03] blur-[120px] rounded-full" />
      <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 bg-purple-500 opacity-[0.03] blur-[120px] rounded-full" />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ type: "spring", damping: 12 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[var(--accent)] text-sm font-medium mb-6"
        >
          <Rocket className="w-4 h-4" /> Portafolio de Éxito
        </motion.div>
        <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter">
          Mis <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-cyan-300">Proyectos</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Una selección de plataformas digitales desarrolladas con las últimas tecnologías y un enfoque obsesivo en la experiencia del usuario.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
        {proyectos.map((project, index) => (
          <ProjectCard key={index} project={project} index={index} />
        ))}

        {/* Trigger para Arquitecturas Backend */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="relative group bg-gradient-to-br from-[#1E1C27] to-[#16141d] border border-[var(--accent)]/30 rounded-3xl overflow-hidden backdrop-blur-xl cursor-pointer"
          onClick={() => setIsBackendModalOpen(true)}
        >
          <div className="relative aspect-video flex items-center justify-center bg-black/40 overflow-hidden">
            <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-700 bg-[radial-gradient(circle_at_center,_var(--accent)_0%,_transparent_70%)]" />
            <Layers className="w-16 h-16 text-[var(--accent)] opacity-50 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500" />
            
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="px-6 py-3 bg-[var(--accent)] text-black rounded-full font-bold flex items-center gap-2 shadow-2xl">
                    <Eye className="w-5 h-5" /> Ver Arquitecturas
                </div>
            </div>
          </div>

          <div className="p-8">
            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[var(--accent)] transition-colors">
              Backend Architectures
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              Diagramas técnicos de alta fidelidad que detallan la infraestructura de sistemas IA y ecosistemas modulares.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[var(--accent)] uppercase">
              <span className="w-8 h-[1px] bg-[var(--accent)]" />
              DOCUMENTACIÓN TÉCNICA
            </div>
          </div>
        </motion.div>
      </div>

      <BackendModal 
        isOpen={isBackendModalOpen} 
        onClose={() => setIsBackendModalOpen(false)} 
      />
    </section>
  );
}
