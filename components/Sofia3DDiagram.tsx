'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { Cpu, Hand, Lock } from 'lucide-react';
import { SofiaTopBar, SofiaPanicAlert, SofiaPanels } from './sofia-3d/SofiaHUD';
import type { GestureMode } from './sofia-3d/SofiaScene';
import { useSofiaStore } from '@/lib/useSofiaStore';
import { useCoarsePointer, usePrefersReducedMotion } from '@/lib/useMediaQuery';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

const DynamicSofiaScene = dynamic(
  () => import('./sofia-3d/SofiaScene').then((mod) => mod.SofiaScene),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#090810] text-center p-6 space-y-4">
        <div className="relative">
          <div className="w-14 h-14 rounded-2xl border-2 border-[var(--accent)]/30 border-t-[var(--accent)] animate-spin" />
          <Cpu className="w-6 h-6 text-[var(--accent)] absolute inset-0 m-auto animate-pulse" />
        </div>
        <div className="space-y-1">
          <p className="text-xs sm:text-sm font-mono font-bold text-white tracking-widest uppercase">
            INICIALIZANDO MOTOR 3D // SOFIA IA
          </p>
          <p className="text-[11px] sm:text-xs text-gray-500 font-mono">
            Cargando shaders WebGL y topología de red...
          </p>
        </div>
      </div>
    ),
  }
);

interface Sofia3DDiagramProps {
  className?: string;
  isModal?: boolean;
  onCloseModal?: () => void;
}

type FullscreenDocument = Document & {
  webkitFullscreenElement?: Element | null;
  mozFullScreenElement?: Element | null;
  msFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => void;
  msExitFullscreen?: () => void;
};

type FullscreenElement = HTMLElement & {
  webkitRequestFullscreen?: () => void;
  msRequestFullscreen?: () => void;
};

export default function Sofia3DDiagram({
  className = '',
  isModal = false,
  onCloseModal,
}: Sofia3DDiagramProps) {
  const [nativeFullscreen, setNativeFullscreen] = useState(false);
  const [cssFullscreen, setCssFullscreen] = useState(false);
  const [touchUnlocked, setTouchUnlocked] = useState(false);
  const [isInView, setIsInView] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const isPanicTriggered = useSofiaStore((s) => s.isPanicTriggered);
  const isTouch = useCoarsePointer();
  const reducedMotion = usePrefersReducedMotion();

  const isFullscreen = nativeFullscreen || cssFullscreen;
  const immersive = isModal || isFullscreen;
  const active = immersive || isInView;

  // En móvil inline se evita la trampa de scroll: 1 dedo desplaza la página,
  // 2 dedos rotan/zoom, salvo que el usuario pulse "Interactuar 3D".
  const gesture: GestureMode =
    !isTouch || immersive || touchUnlocked ? 'full' : 'cooperative';

  const handleResetCamera = () => {
    controlsRef.current?.reset();
  };

  const handleToggleFullscreen = async () => {
    if (!containerRef.current) return;

    if (cssFullscreen) {
      setCssFullscreen(false);
      return;
    }

    const doc = document as FullscreenDocument;
    const fsEl =
      doc.fullscreenElement ||
      doc.webkitFullscreenElement ||
      doc.mozFullScreenElement ||
      doc.msFullscreenElement;

    if (!fsEl) {
      const el = containerRef.current as FullscreenElement;
      try {
        if (el.requestFullscreen) {
          await el.requestFullscreen();
          setNativeFullscreen(true);
          return;
        }
        if (el.webkitRequestFullscreen) {
          el.webkitRequestFullscreen();
          setNativeFullscreen(true);
          return;
        }
        if (el.msRequestFullscreen) {
          el.msRequestFullscreen();
          setNativeFullscreen(true);
          return;
        }
      } catch {
        // Fallback CSS si el navegador bloquea o no soporta Fullscreen en elementos (p. ej. iOS Safari)
      }
      setCssFullscreen(true);
    } else {
      if (doc.exitFullscreen) await doc.exitFullscreen();
      else if (doc.webkitExitFullscreen) doc.webkitExitFullscreen();
      else if (doc.msExitFullscreen) doc.msExitFullscreen();
      setNativeFullscreen(false);
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      const doc = document as FullscreenDocument;
      setNativeFullscreen(
        !!(
          doc.fullscreenElement ||
          doc.webkitFullscreenElement ||
          doc.mozFullScreenElement ||
          doc.msFullscreenElement
        )
      );
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    document.addEventListener('mozfullscreenchange', onFsChange);
    document.addEventListener('MSFullscreenChange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
      document.removeEventListener('mozfullscreenchange', onFsChange);
      document.removeEventListener('MSFullscreenChange', onFsChange);
    };
  }, []);

  // Pausa el loop WebGL y el ticker cuando el visor queda fuera de pantalla.
  useEffect(() => {
    if (immersive || !containerRef.current || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [immersive]);

  // Bloquea el scroll del fondo cuando está en fullscreen CSS fallback.
  useEffect(() => {
    if (!cssFullscreen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [cssFullscreen]);

  const containerDimensions = cssFullscreen
    ? 'fixed inset-0 z-[140] h-[100dvh] rounded-none border-0'
    : nativeFullscreen
    ? 'relative w-full h-[100dvh] rounded-none'
    : isModal
    ? 'relative w-full h-full rounded-none md:rounded-3xl'
    : 'relative w-full lg:h-[720px] rounded-2xl sm:rounded-3xl';

  const canvasDimensions = immersive
    ? 'relative w-full flex-1 min-h-[210px] lg:h-full overflow-hidden'
    : 'relative w-full h-[54dvh] min-h-[340px] max-h-[480px] lg:h-full lg:max-h-none overflow-hidden';

  return (
    <div
      ref={containerRef}
      className={`flex flex-col lg:block overflow-hidden border transition-colors duration-700 select-none bg-[#08070E] ${
        isPanicTriggered
          ? 'border-red-500/60 shadow-[0_0_50px_rgba(239,68,68,0.25)]'
          : 'border-white/10 shadow-[0_0_50px_rgba(88,216,245,0.08)]'
      } ${containerDimensions} ${className}`}
    >
      {/* VIEWPORT 3D: barra superior + escena + alerta */}
      <div className={canvasDimensions}>
        <div
          className={`absolute -top-32 -left-32 w-80 h-80 rounded-full blur-[140px] pointer-events-none transition-colors duration-1000 ${
            isPanicTriggered ? 'bg-red-600/20' : 'bg-cyan-500/10'
          }`}
        />
        <div
          className={`absolute -bottom-32 -right-32 w-80 h-80 rounded-full blur-[140px] pointer-events-none transition-colors duration-1000 ${
            isPanicTriggered ? 'bg-red-600/25' : 'bg-purple-600/10'
          }`}
        />

        <DynamicSofiaScene
          controlsRef={controlsRef}
          gesture={gesture}
          active={active}
          lite={isTouch || reducedMotion}
        />

        <SofiaTopBar
          onResetCamera={handleResetCamera}
          isFullscreen={isFullscreen}
          onToggleFullscreen={isModal ? undefined : handleToggleFullscreen}
          onClose={
            cssFullscreen
              ? () => setCssFullscreen(false)
              : onCloseModal
          }
        />

        <SofiaPanicAlert />

        {/* Control de gesto táctil en modo inline para evitar atrapar el scroll */}
        {isTouch && !immersive && (
          <div className="absolute bottom-3 inset-x-3 z-20 flex justify-center pointer-events-none lg:hidden">
            <button
              type="button"
              onClick={() => setTouchUnlocked((v) => !v)}
              aria-pressed={touchUnlocked}
              className={`pointer-events-auto inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-[11px] font-mono whitespace-nowrap backdrop-blur-xl border shadow-lg transition-all cursor-pointer ${
                touchUnlocked
                  ? 'bg-[var(--accent)] text-black font-bold border-[var(--accent)]'
                  : 'bg-black/75 text-gray-200 border-white/15'
              }`}
            >
              {touchUnlocked ? (
                <>
                  <Lock className="w-3.5 h-3.5 shrink-0" /> 3D activo · Tocar para scroll
                </>
              ) : (
                <>
                  <Hand className="w-3.5 h-3.5 shrink-0 text-[var(--accent)]" /> 1 dedo: scroll · Tocar: rotar 3D
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* PANELES (bajo el canvas en móvil/tablet; superpuestos en escritorio) */}
      <SofiaPanels active={active} immersive={immersive} />
    </div>
  );
}
