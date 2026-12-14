'use client';

import { useThree } from '@react-three/fiber';

export type Vec3 = [number, number, number];
export type LayoutMode = 'landscape' | 'portrait';

export interface ConnectionDef {
  id: string;
  from: Vec3;
  to: Vec3;
  fromId: string;
  toId: string;
  curveOffset: Vec3;
  color: string;
  panicColor: string;
  particleCount: number;
  label: string;
}

type ConnectionBase = Omit<ConnectionDef, 'from' | 'to' | 'curveOffset'>;

/**
 * Dos composiciones del mismo grafo:
 *  - landscape: flujo horizontal (escritorio / tablet apaisada).
 *  - portrait: flujo vertical de arriba abajo, pensado para pantallas verticales
 *    (móvil). Mantiene la topología y los colores, solo cambia la geometría.
 * `controls` son los puntos de control (absolutos) de cada curva Bézier.
 */
const LAYOUTS: Record<
  LayoutMode,
  {
    positions: Record<string, Vec3>;
    controls: Record<string, Vec3>;
    labelY: number;
    extents: { halfW: number; halfH: number };
  }
> = {
  landscape: {
    positions: {
      fastapi: [-6, 0.5, 0],
      l1_state: [-2, 2.8, 0],
      vam_meme: [2.5, 3.2, 1.8],
      vam_elite: [2.5, 1.2, -1.8],
      sentinel: [2, -2.6, 0],
      l1_router: [6.5, 0.2, 0],
      postgresql: [-2, -2.8, 0],
    },
    controls: {
      ingress_to_state: [-4, 2.2, 0.5],
      state_to_meme: [0.2, 3.8, 1.0],
      state_to_elite: [0.2, 2.2, -1.0],
      meme_to_sentinel: [3.5, 0.5, 1.2],
      elite_to_sentinel: [3.2, -0.8, -1.2],
      sentinel_to_router: [4.8, -1.5, 0.2],
      router_to_postgres: [2.0, -3.8, 0],
      sentinel_to_fastapi: [-2.5, -1.2, 0.5],
    },
    labelY: 1.4,
    extents: { halfW: 8.4, halfH: 5.6 },
  },
  portrait: {
    positions: {
      fastapi: [0, 4.3, 0],
      l1_state: [0, 2.1, 0],
      vam_meme: [-2.2, 0.0, 0.8],
      vam_elite: [2.2, 0.0, -0.8],
      sentinel: [0, -2.0, 0],
      l1_router: [0, -3.9, 0],
      postgresql: [0, -5.7, 0],
    },
    controls: {
      ingress_to_state: [-1.0, 3.2, 0.5],
      state_to_meme: [-2.1, 1.9, 0.6],
      state_to_elite: [2.1, 1.9, -0.6],
      meme_to_sentinel: [-2.1, -1.3, 0.6],
      elite_to_sentinel: [2.1, -1.3, -0.6],
      sentinel_to_router: [1.0, -3.0, 0.2],
      router_to_postgres: [-1.0, -4.8, 0],
      sentinel_to_fastapi: [4.6, 1.2, 0.5],
    },
    labelY: 1.15,
    extents: { halfW: 5.2, halfH: 8.0 },
  },
};

const CONNECTION_BASE: ConnectionBase[] = [
  { id: 'ingress_to_state', fromId: 'fastapi', toId: 'l1_state', color: '#00F0FF', panicColor: '#FF0055', particleCount: 6, label: 'Event Stream WSS' },
  { id: 'state_to_meme', fromId: 'l1_state', toId: 'vam_meme', color: '#00FFA3', panicColor: '#FF3300', particleCount: 5, label: 'High-Freq Event Stream' },
  { id: 'state_to_elite', fromId: 'l1_state', toId: 'vam_elite', color: '#00FFA3', panicColor: '#FF3300', particleCount: 5, label: 'L2 State Snapshot' },
  { id: 'meme_to_sentinel', fromId: 'vam_meme', toId: 'sentinel', color: '#FF9900', panicColor: '#FF0055', particleCount: 5, label: 'Event Alert Payload' },
  { id: 'elite_to_sentinel', fromId: 'vam_elite', toId: 'sentinel', color: '#C084FC', panicColor: '#FF0055', particleCount: 5, label: 'Correlation Payload' },
  { id: 'sentinel_to_router', fromId: 'sentinel', toId: 'l1_router', color: '#EF4444', panicColor: '#FF0000', particleCount: 7, label: 'Verified Event Dispatch' },
  { id: 'router_to_postgres', fromId: 'l1_router', toId: 'postgresql', color: '#38BDF8', panicColor: '#FF4444', particleCount: 4, label: 'Audit & Event Log' },
  { id: 'sentinel_to_fastapi', fromId: 'sentinel', toId: 'fastapi', color: '#58D8F5', panicColor: '#FF0055', particleCount: 4, label: 'Heartbeat & Telemetry' },
];

const connectionCache: Partial<Record<LayoutMode, ConnectionDef[]>> = {};

export function getConnections(mode: LayoutMode): ConnectionDef[] {
  if (!connectionCache[mode]) {
    const { positions, controls } = LAYOUTS[mode];
    connectionCache[mode] = CONNECTION_BASE.map((c) => ({
      ...c,
      from: positions[c.fromId],
      to: positions[c.toId],
      curveOffset: controls[c.id],
    }));
  }
  return connectionCache[mode]!;
}

export const getPositions = (mode: LayoutMode) => LAYOUTS[mode].positions;
export const getLabelY = (mode: LayoutMode) => LAYOUTS[mode].labelY;

/** Modo de composición según la proporción real del canvas (no de la ventana). */
export function useLayoutMode(): LayoutMode {
  const aspect = useThree((s) => s.size.width / Math.max(1, s.size.height));
  return aspect < 1.05 ? 'portrait' : 'landscape';
}

/** `true` cuando el canvas es estrecho o bajo: etiquetas compactas. */
export function useCompactCanvas(): boolean {
  return useThree((s) => s.size.width < 700 || s.size.height < 520);
}

/** Escala proporcional a la altura real del canvas para evitar etiquetas gigantes en landscape móvil. */
export function useLabelDistanceFactor(): number {
  const height = useThree((s) => s.size.height);
  return Math.max(8, Math.round(15 * Math.min(1, height / 540)));
}

/**
 * Distancia de cámara para que todo el grafo (más sus etiquetas) quepa
 * dentro del frustum con el aspect y fov actuales.
 */
export function fitDistance(mode: LayoutMode, aspect: number, fovDeg: number): number {
  const { halfW, halfH } = LAYOUTS[mode].extents;
  const t = Math.tan((fovDeg * Math.PI) / 360);
  const byHeight = halfH / t;
  const byWidth = halfW / (t * aspect);
  return Math.max(byHeight, byWidth) * 1.04;
}
