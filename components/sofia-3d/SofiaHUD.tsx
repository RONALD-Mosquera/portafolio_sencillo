'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  Zap,
  RotateCcw,
  Layers,
  Sparkles,
  Maximize2,
  Minimize2,
  Compass,
  X,
  Activity,
  Boxes,
} from 'lucide-react';
import { useSofiaStore, SOFIA_NODES } from '@/lib/useSofiaStore';

/** Etiquetas cortas y únicas para la tira de navegación entre nodos. */
const SHORT_NAMES: Record<string, string> = {
  fastapi: 'API',
  l1_state: 'Estado',
  vam_meme: 'VAM Event',
  vam_elite: 'VAM Core',
  sentinel: 'Sentinel',
  l1_router: 'Router',
  postgresql: 'Postgres',
};

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

/** Simulación de telemetría. Se pausa fuera de pantalla y en pestañas ocultas. */
function useSofiaTicker(active: boolean) {
  const autoSimulate = useSofiaStore((s) => s.autoSimulate);
  const updateLiveTelemetry = useSofiaStore((s) => s.updateLiveTelemetry);

  useEffect(() => {
    if (!autoSimulate || !active) return;
    const interval = setInterval(() => {
      if (!document.hidden) updateLiveTelemetry();
    }, 1500);
    return () => clearInterval(interval);
  }, [autoSimulate, active, updateLiveTelemetry]);
}

/** Botón de icono con área táctil de 44px en móvil (WCAG 2.5.5) y etiqueta accesible. */
function HudButton({
  label,
  onClick,
  pressed,
  accent,
  children,
  text,
}: {
  label: string;
  onClick: () => void;
  pressed?: boolean;
  accent?: boolean;
  children: React.ReactNode;
  text?: string;
}) {
  const state =
    accent && pressed
      ? 'bg-[var(--accent)] text-black font-bold shadow-lg shadow-[var(--accent)]/30'
      : pressed
      ? 'bg-white/15 text-white'
      : 'text-gray-300 hover:text-white hover:bg-white/10';
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      aria-pressed={pressed}
      className={`h-11 w-11 lg:h-10 lg:w-auto lg:px-3 rounded-xl text-xs font-mono flex items-center justify-center gap-1.5 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${state}`}
    >
      {children}
      {text && <span className="hidden lg:inline">{text}</span>}
    </button>
  );
}

// ---------------------------------------------------------------------------
// BARRA SUPERIOR (siempre superpuesta al canvas)
// ---------------------------------------------------------------------------

interface TopBarProps {
  onResetCamera?: () => void;
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
  onClose?: () => void;
}

export function SofiaTopBar({ onResetCamera, isFullscreen, onToggleFullscreen, onClose }: TopBarProps) {
  const systemMode = useSofiaStore((s) => s.systemMode);
  const isPanicTriggered = useSofiaStore((s) => s.isPanicTriggered);
  const isAutoRotating = useSofiaStore((s) => s.isAutoRotating);
  const showLabels = useSofiaStore((s) => s.showLabels);
  const showGrid = useSofiaStore((s) => s.showGrid);
  const toggleAutoRotate = useSofiaStore((s) => s.toggleAutoRotate);
  const toggleLabels = useSofiaStore((s) => s.toggleLabels);
  const toggleGrid = useSofiaStore((s) => s.toggleGrid);

  return (
    <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-2 p-3 lg:p-5 pointer-events-none">
      {/* Título + estado */}
      <div className="pointer-events-auto flex items-center gap-2.5 bg-black/75 backdrop-blur-xl border border-white/10 px-3 py-2 lg:px-4 lg:py-2.5 rounded-2xl shadow-2xl min-w-0">
        <span className="relative flex items-center justify-center w-3.5 h-3.5 shrink-0">
          <span
            className={`absolute inset-0 rounded-full motion-reduce:animate-none ${
              isPanicTriggered
                ? 'bg-red-500 animate-ping'
                : systemMode === 'stress'
                ? 'bg-amber-400 animate-pulse'
                : 'bg-[var(--accent)] animate-pulse'
            }`}
          />
          <span
            className={`relative w-2 h-2 rounded-full ${isPanicTriggered ? 'bg-red-500' : 'bg-[var(--accent)]'}`}
          />
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-xs lg:text-sm font-black tracking-wider text-white font-mono uppercase whitespace-nowrap">
              SOFIA IA <span className="text-[var(--accent)] hidden sm:inline">{'//'} 3D FLOW</span>
            </h3>
            <span
              className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full uppercase whitespace-nowrap ${
                isPanicTriggered
                  ? 'bg-red-500/20 text-red-400 border border-red-500/30 motion-safe:animate-pulse'
                  : systemMode === 'stress'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
              }`}
            >
              {isPanicTriggered ? 'Lockdown' : systemMode}
            </span>
          </div>
          <p className="hidden sm:block text-[11px] text-gray-400 font-mono">Arquitectura interna de SOFIA IA</p>
        </div>
      </div>

      {/* Controles: columna vertical en móvil vertical (libera el centro), fila desde sm (landscape/tablet/escritorio) */}
      <div
        role="toolbar"
        aria-label="Controles del visor 3D"
        className="pointer-events-auto flex flex-col sm:flex-row items-center gap-1 bg-black/75 backdrop-blur-xl border border-white/10 p-1 lg:p-1.5 rounded-2xl shadow-2xl shrink-0"
      >
        <HudButton label="Rotación automática" onClick={toggleAutoRotate} pressed={isAutoRotating} accent text="Rotar">
          <Compass className="w-4 h-4" />
        </HudButton>
        {onResetCamera && (
          <HudButton label="Restablecer cámara" onClick={onResetCamera} text="Reset cam">
            <RotateCcw className="w-4 h-4" />
          </HudButton>
        )}
        <HudButton label="Mostrar etiquetas" onClick={toggleLabels} pressed={showLabels} text="Etiquetas">
          <Layers className="w-4 h-4" />
        </HudButton>
        <HudButton label="Mostrar rejilla" onClick={toggleGrid} pressed={showGrid} text="Rejilla">
          <Sparkles className="w-4 h-4" />
        </HudButton>
        {onToggleFullscreen && (
          <HudButton
            label={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
            onClick={onToggleFullscreen}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </HudButton>
        )}
        {onClose && (
          <>
            <span className="w-6 h-px sm:w-px sm:h-6 bg-white/15 my-0.5 sm:mx-0.5" aria-hidden />
            <HudButton label="Cerrar visor" onClick={onClose}>
              <X className="w-5 h-5" />
            </HudButton>
          </>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ALERTA DE CIRCUIT BREAKER (superpuesta, compacta en móvil)
// ---------------------------------------------------------------------------

export function SofiaPanicAlert() {
  const isPanicTriggered = useSofiaStore((s) => s.isPanicTriggered);
  const panicScore = useSofiaStore((s) => s.panicScore);
  const resetNominal = useSofiaStore((s) => s.resetNominal);

  return (
    <AnimatePresence>
      {isPanicTriggered && (
        <motion.div
          role="alert"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          className="absolute z-30 left-3 right-3 top-[38%] lg:left-1/2 lg:right-auto lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-full lg:max-w-xl bg-gradient-to-r from-red-950/92 via-red-900/92 to-red-950/92 border-2 border-red-500 rounded-2xl lg:rounded-3xl p-4 lg:p-8 backdrop-blur-2xl shadow-[0_0_60px_rgba(239,68,68,0.6)] text-center"
        >
          <div className="flex items-center justify-center gap-2 text-red-400 mb-1.5">
            <AlertTriangle className="w-6 h-6 lg:w-8 lg:h-8 text-red-500 motion-safe:animate-bounce" />
            <span className="text-sm lg:text-2xl font-black font-mono tracking-wider text-red-100 uppercase">
              Circuit Breaker Activado
            </span>
          </div>
          <p className="text-red-200 text-xs lg:text-base leading-relaxed mb-3">
            Sentinel 2.0 registra un <strong>Risk Circuit Breaker de {panicScore.toFixed(1)} / 10</strong>. El Kill-Switch aplica Mutex Lockdown y detiene el despacho de eventos.
          </p>
          <button
            type="button"
            onClick={resetNominal}
            className="min-h-11 px-6 bg-white text-black font-bold font-mono text-xs rounded-full hover:bg-[var(--accent)] transition-all shadow-xl cursor-pointer"
          >
            Restaurar estado nominal
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ---------------------------------------------------------------------------
// PANELES: simulador + inspector
//   · móvil/tablet: en flujo bajo el canvas, con pestañas (nunca tapan la escena)
//   · escritorio (lg): superpuestos en la esquina inferior del canvas
// ---------------------------------------------------------------------------

function Stat({ label, value, tone = 'text-white' }: { label: string; value: React.ReactNode; tone?: string }) {
  return (
    <div className="bg-white/5 p-2.5 rounded-xl border border-white/5">
      <span className="text-gray-400 block text-[11px] leading-tight">{label}</span>
      <span className={`font-bold text-xs lg:text-[13px] ${tone}`}>{value}</span>
    </div>
  );
}

export function SofiaPanels({ active = true, immersive = false }: { active?: boolean; immersive?: boolean }) {
  const panicScore = useSofiaStore((s) => s.panicScore);
  const isPanicTriggered = useSofiaStore((s) => s.isPanicTriggered);
  const systemMode = useSofiaStore((s) => s.systemMode);
  const activeNodeId = useSofiaStore((s) => s.activeNodeId);
  const telemetry = useSofiaStore((s) => s.telemetry);
  const setSystemMode = useSofiaStore((s) => s.setSystemMode);
  const setPanicScore = useSofiaStore((s) => s.setPanicScore);
  const triggerSystemicPanic = useSofiaStore((s) => s.triggerSystemicPanic);
  const setActiveNodeId = useSofiaStore((s) => s.setActiveNodeId);

  useSofiaTicker(active);

  const activeNode = activeNodeId ? SOFIA_NODES[activeNodeId] : null;
  const mobileTab = useSofiaStore((s) => s.mobileTab);
  const setMobileTab = useSofiaStore((s) => s.setMobileTab);
  const currentTab = mobileTab === 'node' && activeNode ? 'node' : 'sim';

  const showSim = currentTab === 'sim' ? 'block' : 'hidden';
  const showNode = currentTab === 'node' ? 'block' : 'hidden';

  return (
    <div
      className={`relative z-20 flex flex-col gap-3 p-3 bg-[#0b0a12]/95 border-t border-white/10 ${
        immersive ? 'max-h-[44%] overflow-y-auto overscroll-contain shrink-0' : ''
      } lg:max-h-none lg:overflow-visible lg:absolute lg:inset-x-0 lg:bottom-0 lg:flex-row lg:items-end lg:justify-between lg:gap-4 lg:p-5 lg:bg-transparent lg:border-0 lg:pointer-events-none`}
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      {/* Pestañas (solo < lg) */}
      <div
        role="tablist"
        aria-label="Paneles del visor"
        className="lg:hidden grid grid-cols-2 gap-1 p-1 rounded-2xl bg-white/5 border border-white/10"
      >
        <button
          role="tab"
          type="button"
          aria-selected={currentTab === 'sim'}
          onClick={() => setMobileTab('sim')}
          className={`min-h-11 rounded-xl text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            currentTab === 'sim' ? 'bg-[var(--accent)] text-black' : 'text-gray-300'
          }`}
        >
          <Activity className="w-4 h-4" /> Simulador
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={currentTab === 'node'}
          disabled={!activeNode}
          onClick={() => setMobileTab('node')}
          className={`min-h-11 rounded-xl text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-40 ${
            currentTab === 'node' ? 'bg-[var(--accent)] text-black' : 'text-gray-300'
          }`}
        >
          <Boxes className="w-4 h-4" />
          <span className="truncate">{activeNodeId ? SHORT_NAMES[activeNodeId] : 'Nodo'}</span>
        </button>
      </div>

      {/* SIMULADOR */}
      <section
        aria-label="Simulador de carga y riesgo"
        className={`${showSim} lg:block pointer-events-auto w-full lg:w-[360px] bg-black/60 lg:bg-black/85 lg:backdrop-blur-2xl border border-white/10 p-3 lg:p-4 rounded-2xl lg:rounded-3xl lg:shadow-2xl space-y-3 shrink-0`}
      >
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
          <div className="flex items-center gap-2 min-w-0">
            <Zap className="w-4 h-4 text-[var(--accent)] shrink-0" />
            <span className="text-xs font-mono font-bold text-white uppercase tracking-wider truncate">
              Simulador de carga y riesgo
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-gray-400 shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 motion-safe:animate-ping" />
            Live
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between items-center text-xs font-mono">
            <label htmlFor="sofia-panic" className="text-gray-300">
              Risk Circuit Breaker
            </label>
            <span
              className={`font-bold px-2 py-0.5 rounded ${
                panicScore >= 8.0
                  ? 'bg-red-500 text-white'
                  : panicScore >= 5.0
                  ? 'bg-amber-500 text-black'
                  : 'bg-cyan-500/20 text-cyan-300'
              }`}
            >
              {panicScore.toFixed(1)} / 10
            </span>
          </div>
          <div className="py-2.5">
            <input
              id="sofia-panic"
              type="range"
              min="0"
              max="10"
              step="0.1"
              value={panicScore}
              aria-valuetext={`${panicScore.toFixed(1)} de 10`}
              onChange={(e) => setPanicScore(parseFloat(e.target.value))}
              className="sofia-range w-full cursor-pointer"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => setSystemMode('nominal')}
            className={`min-h-11 px-1 text-xs font-mono font-bold rounded-xl border transition-all cursor-pointer ${
              systemMode === 'nominal' && !isPanicTriggered
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-md shadow-cyan-500/20'
                : 'bg-white/5 border-white/10 text-gray-300 hover:text-white hover:bg-white/10'
            }`}
          >
            Nominal
          </button>
          <button
            type="button"
            onClick={() => setSystemMode('stress')}
            className={`min-h-11 px-1 text-xs font-mono font-bold rounded-xl border transition-all cursor-pointer ${
              systemMode === 'stress' && !isPanicTriggered
                ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-md shadow-amber-500/20'
                : 'bg-white/5 border-white/10 text-gray-300 hover:text-white hover:bg-white/10'
            }`}
          >
            Stress
          </button>
          <button
            type="button"
            onClick={triggerSystemicPanic}
            title="Activar Circuit Breaker: Umbral ≥ 8"
            className={`min-h-11 px-1 text-xs font-mono font-bold rounded-xl border transition-all cursor-pointer ${
              isPanicTriggered
                ? 'bg-red-600 border-red-400 text-white shadow-lg shadow-red-600/50'
                : 'bg-red-500/10 border-red-500/30 text-red-300 hover:bg-red-500/20'
            }`}
          >
            Breaker ≥ 8
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5 font-mono">
          <Stat label="Ingress RPS" value={`${telemetry.ingressRps.toLocaleString()} ops/s`} />
          <Stat label="RAM State Latency" value={`${telemetry.memoryLatencyUs} ns`} tone="text-cyan-300" />
          <Stat
            label="Mutex Lock"
            value={telemetry.mutexState}
            tone={
              telemetry.mutexState === 'EMERGENCY_LOCKDOWN'
                ? 'text-red-400'
                : telemetry.mutexState === 'ACQUIRED'
                ? 'text-amber-300'
                : 'text-emerald-400'
            }
          />
          <Stat label="L1 Dispatch RTT" value={`${telemetry.executionRttMs} ms`} />
        </div>
      </section>

      {/* INSPECTOR DE NODO */}
      {activeNode && (
        <motion.section
          key={activeNode.id}
          aria-label={`Detalle de ${activeNode.name}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className={`${showNode} lg:block pointer-events-auto w-full lg:w-96 bg-black/60 lg:bg-black/90 lg:backdrop-blur-2xl border border-white/15 p-3 lg:p-5 rounded-2xl lg:rounded-3xl lg:shadow-2xl space-y-3 relative overflow-hidden shrink-0 lg:max-h-[60vh] lg:overflow-y-auto`}
        >
          <div
            className="absolute top-0 right-0 w-32 h-32 opacity-20 blur-3xl pointer-events-none rounded-full"
            style={{ backgroundColor: activeNode.color }}
          />

          <div className="relative flex items-start justify-between gap-3">
            <div className="min-w-0">
              <span
                className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full uppercase"
                style={{
                  backgroundColor: `${activeNode.color}20`,
                  color: activeNode.color,
                  border: `1px solid ${activeNode.color}40`,
                }}
              >
                {activeNode.badge}
              </span>
              <h4 className="text-lg font-black text-white mt-1 leading-tight">{activeNode.name}</h4>
              <p className="text-xs text-gray-400 font-mono">{activeNode.category}</p>
            </div>
            <button
              type="button"
              aria-label="Cerrar detalle del nodo"
              onClick={() => setActiveNodeId(null)}
              className="h-10 w-10 shrink-0 flex items-center justify-center text-gray-300 hover:text-white rounded-full bg-white/5 hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="relative text-[13px] text-gray-300 leading-relaxed">{activeNode.description}</p>

          <div className="relative grid grid-cols-2 gap-2 font-mono">
            {activeNode.specs.map((spec, i) => (
              <Stat key={i} label={spec.label} value={spec.value} />
            ))}
          </div>

          <div className="relative space-y-2 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between gap-2 text-xs font-mono">
              <span className="text-gray-400">Complejidad</span>
              <span className="text-[var(--accent)] font-bold text-right">{activeNode.complexity}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeNode.techStack.map((tech, i) => (
                <span
                  key={i}
                  className="text-[11px] font-mono px-2 py-1 bg-white/5 border border-white/10 rounded-md text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Navegación entre nodos: scroll horizontal con snap */}
          <nav
            aria-label="Cambiar de nodo"
            className="relative -mx-3 px-3 lg:mx-0 lg:px-0 flex items-center gap-1.5 pt-2 border-t border-white/10 overflow-x-auto snap-x snap-proximity [scrollbar-width:none]"
          >
            {Object.keys(SOFIA_NODES).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setActiveNodeId(k)}
                aria-current={activeNodeId === k}
                className={`snap-start min-h-10 px-3 rounded-lg text-xs font-mono whitespace-nowrap transition-all cursor-pointer ${
                  activeNodeId === k ? 'bg-white text-black font-bold' : 'bg-white/5 text-gray-300 hover:text-white'
                }`}
              >
                {SHORT_NAMES[k] ?? SOFIA_NODES[k].name}
              </button>
            ))}
          </nav>
        </motion.section>
      )}
    </div>
  );
}
