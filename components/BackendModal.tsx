'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ZoomIn, Play, Pause, Maximize, Cpu, Eye } from 'lucide-react';
import React, { useEffect, useState, useRef } from 'react';
import Sofia3DDiagram from './Sofia3DDiagram';

interface BackendModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Estructura de datos actualizada con soporte para video
const diagrams = [
  {
    id: 'vam',
    title: 'VAM: análisis y monitoreo',
    subtitle: 'Arquitectura del motor VAM',
    path: '/backend/Diagram_VAM.png',
    videoPath: '/Bot_vam_project.mp4', // <--- Video de logs en Railway
    downloadName: 'ronald-mosquera-vam-architecture.png',
    description: 'Evidencia técnica: Logs de ejecución en tiempo real del motor VAM desplegado en Railway.'
  },
  {
    id: 'simbionte',
    title: 'Simbionte: arquitectura del SaaS',
    subtitle: 'Multi-agente · OCR · RAG · Django',
    path: '/backend/Diagram_simbionte.png',
    downloadName: 'ronald-mosquera-simbionte-ecosystem.png',
    description: 'Estructura del backend de Simbionte: Django, Celery, Redis, PostgreSQL e integraciones de IA.'
  }
];

// Sub-componente para el Video Estilo Terminal
const TerminalVideo = ({ src }: { src: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <p className="text-xs text-[var(--accent)] font-mono mb-2 uppercase tracking-widest opacity-80">
        Producción en tiempo real
      </p>
      {/* Contenedor de Terminal */}
      <div 
        className="relative group rounded-xl overflow-hidden bg-[#0D0D0D] border border-white/10 shadow-2xl flex-grow flex flex-col"
        aria-label="Terminal de logs de producción"
      >
        {/* Barra de Título estilo macOS */}
        <div className="bg-[#1A1A1A] px-4 py-2 flex items-center gap-2 border-b border-white/5">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
          </div>
          <span className="text-[10px] font-mono text-gray-500 ml-2">railway-production-logs — 80x24</span>
        </div>

        {/* Video Player */}
        <div className="relative flex-grow flex items-center justify-center overflow-hidden">
          <video
            ref={videoRef}
            src={src}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            title="Simulación en tiempo real de logs de producción del motor VAM en Railway"
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
          />
          
          {/* Controles de Overlay (Hover) */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
            <button 
              onClick={(e) => { e.stopPropagation(); togglePlay(); }}
              className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:scale-110 transition-transform"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); videoRef.current?.requestFullscreen(); }}
              className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:scale-110 transition-transform"
            >
              <Maximize className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function BackendModal({ isOpen, onClose }: BackendModalProps) {
  const [activeTab, setActiveTab] = useState<'3d' | '2d'>('3d');
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomedImage) {
          setZoomedImage(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose, zoomedImage]);

  const handleDownload = (path: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = path;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-2 md:p-6 bg-black/95 backdrop-blur-2xl"
          onClick={onClose}
        >
          <button
            type="button"
            aria-label="Cerrar modal de arquitecturas"
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-6 sm:right-6 w-11 h-11 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full text-white transition-all z-[110] cursor-pointer"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="w-full max-w-7xl max-h-[94dvh] overflow-y-auto bg-[#13111A] rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl custom-scrollbar"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:p-6 md:p-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-8 pr-10 lg:pr-12">
                <div>
                  <div className="inline-block px-3 py-1 bg-[var(--accent)]/10 border border-[var(--accent)]/20 rounded-full text-[var(--accent)] text-xs font-mono mb-3">
                    TECHNICAL_ARCHITECTURE_v2.5
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-white tracking-tight">
                    Backend <span className="text-[var(--accent)]">Architectures</span>
                  </h2>
                  <p className="text-gray-400 text-sm md:text-base max-w-2xl mt-1">
                    Visor 3D de SOFIA IA y diagramas técnicos de Simbionte y VAM.
                  </p>
                </div>

                {/* Tab selector */}
                <div className="grid grid-cols-2 sm:flex items-center p-1 bg-black/60 border border-white/10 rounded-2xl gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('3d')}
                    className={`flex items-center justify-center gap-2 min-h-11 px-3 sm:px-5 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                      activeTab === '3d'
                        ? 'bg-[var(--accent)] text-black shadow-lg shadow-[var(--accent)]/20'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <Cpu className="w-4 h-4 shrink-0" /> <span>3D SOFIA IA</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('2d')}
                    className={`flex items-center justify-center gap-2 min-h-11 px-3 sm:px-5 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                      activeTab === '2d'
                        ? 'bg-white text-black shadow-lg'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <Eye className="w-4 h-4 shrink-0" /> <span>Planos 2D</span>
                  </button>
                </div>
              </div>

              {/* Tab 3D Content */}
              {activeTab === '3d' && (
                <div className="h-[78dvh] md:h-[75vh]">
                  <Sofia3DDiagram isModal={true} />
                </div>
              )}

              {/* Tab 2D Content */}
              {activeTab === '2d' && (
                <div className="space-y-20">
                {diagrams.map((diagram) => (
                  <div key={diagram.id} className="space-y-8">
                    {/* Encabezado del Diagrama */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-6">
                      <div className="space-y-2">
                        <h3 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
                          <span className="w-3 h-3 rounded-full bg-[var(--accent)] animate-pulse" />
                          {diagram.title}
                        </h3>
                        <p className="text-sm text-gray-500 font-mono uppercase tracking-[0.3em]">{diagram.subtitle}</p>
                      </div>
                      <button 
                        onClick={() => handleDownload(diagram.path, diagram.downloadName)}
                        className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-[var(--accent)] hover:text-black text-white rounded-full border border-white/10 transition-all font-bold text-sm"
                      >
                        <Download className="w-4 h-4" /> Download PDF/PNG
                      </button>
                    </div>

                    {/* Layout Dinámico: 2 columnas para VAM, 1 columna para Simbionte */}
                    <div className={`grid ${diagram.videoPath ? 'lg:grid-cols-2' : 'grid-cols-1'} gap-8 items-stretch`}>
                      {/* Lado A: Diagrama */}
                      <div className="flex flex-col space-y-4">
                        {diagram.videoPath && (
                          <p className="text-xs text-gray-500 font-mono uppercase tracking-widest opacity-80">
                            High-Level Architecture Design
                          </p>
                        )}
                        <div
                          onClick={() => setZoomedImage(diagram.path)}
                          className="relative group rounded-2xl overflow-hidden bg-black/40 border border-white/5 aspect-video md:aspect-auto flex items-center justify-center p-4 min-h-[240px] sm:min-h-[300px] cursor-zoom-in"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={diagram.path} alt={diagram.title} className="max-w-full max-h-full object-contain" />
                            <button
                              type="button"
                              aria-label={`Ampliar diagrama ${diagram.title}`}
                              onClick={(e) => { e.stopPropagation(); setZoomedImage(diagram.path); }}
                              className="absolute bottom-3 right-3 sm:static sm:opacity-0 sm:group-hover:opacity-100 sm:absolute sm:inset-0 sm:m-auto sm:w-14 sm:h-14 flex items-center justify-center p-2.5 bg-white text-black rounded-full shadow-2xl transition-opacity cursor-pointer"
                            >
                                <ZoomIn className="w-5 h-5" />
                            </button>
                        </div>
                      </div>

                      {/* Lado B: Video (Si existe) */}
                      {diagram.videoPath && (
                        <TerminalVideo src={diagram.videoPath} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
            </div>
          </motion.div>

          {/* Lightbox Secundario para Zoom */}
          <AnimatePresence>
            {zoomedImage && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 z-[150] bg-black/98 flex items-center justify-center cursor-zoom-out p-4"
                onClick={() => setZoomedImage(null)}
              >
                <motion.img 
                  initial={{ scale: 0.9 }} animate={{ scale: 1 }}
                  src={zoomedImage} className="max-w-full max-h-full object-contain shadow-2xl" 
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
