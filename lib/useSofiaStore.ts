import { create } from 'zustand';

export type SystemMode = 'nominal' | 'stress' | 'panic';

export interface NodeData {
  id: string;
  name: string;
  category: string;
  badge: string;
  color: string;
  accentColor: string;
  description: string;
  specs: { label: string; value: string }[];
  complexity: string;
  techStack: string[];
  status: 'ACTIVE' | 'WARNING' | 'CRITICAL' | 'STANDBY';
}

export const SOFIA_NODES: Record<string, NodeData> = {
  fastapi: {
    id: 'fastapi',
    name: 'FastAPI Gateway',
    category: 'Ingress & Streaming Layer',
    badge: 'ENTRYPOINT',
    color: '#00F0FF',
    accentColor: '#58D8F5',
    description: 'Punto de entrada asíncrono de alto rendimiento. Gestiona conexiones WebSocket concurrentes, autenticación criptográfica, validación de esquemas Pydantic y enrutamiento no bloqueante.',
    specs: [
      { label: 'Latencia Ingress', value: '< 1.2 ms' },
      { label: 'Throughput', value: '45,000 req/s' },
      { label: 'Protocolos', value: 'WSS, REST, gRPC' },
      { label: 'Concurrencia', value: 'uvloop + httptools' },
    ],
    complexity: 'O(1) Dispatch',
    techStack: ['Python 3.12', 'FastAPI', 'uvloop', 'Pydantic v2'],
    status: 'ACTIVE',
  },
  l1_state: {
    id: 'l1_state',
    name: 'L1 State Manager',
    category: 'In-Memory Shared Memory',
    badge: 'RAM O(1) CORE',
    color: '#00FFA3',
    accentColor: '#10B981',
    description: 'Gestor de estado ultra-rápido en memoria compartida. Mantiene snapshots en tiempo real del Order Book, exposiciones delta netas, precios de liquidación y márgenes sin tocar disco.',
    specs: [
      { label: 'Tiempo de Acceso', value: '< 180 ns' },
      { label: 'Estructura Datos', value: 'Lock-free Ring Buffer' },
      { label: 'Cache Hit Rate', value: '99.98%' },
      { label: 'Consistencia', value: 'Strict Sequential' },
    ],
    complexity: 'O(1) Cache Lookup',
    techStack: ['C-Extensions', 'Redis Pub/Sub', 'Shared Memory', 'Numpy'],
    status: 'ACTIVE',
  },
  vam_meme: {
    id: 'vam_meme',
    name: 'VAM Meme Engine',
    category: 'High-Frequency Quantitative Engine',
    badge: 'VOLATILITY HUNTER',
    color: '#FF9900',
    accentColor: '#F59E0B',
    description: 'Algoritmo de escaneo de micro-estructura para activos de alta volatilidad. Detecta inyecciones abruptas de liquidez, patrones de breakout e ineficiencias de spread en milisegundos.',
    specs: [
      { label: 'Frecuencia Muestreo', value: '100 Hz (10ms)' },
      { label: 'Sharpe Ratio Est.', value: '3.42' },
      { label: 'Max Slippage Tolerado', value: '0.04%' },
      { label: 'Modelo', value: 'Micro-Momentum Scanner' },
    ],
    complexity: 'O(n) Vectorized Array',
    techStack: ['NumPy', 'Polars', 'Numba JIT', 'SciPy'],
    status: 'ACTIVE',
  },
  vam_elite: {
    id: 'vam_elite',
    name: 'VAM Elite Engine',
    category: 'Institutional Macro & Arbitrage',
    badge: 'QUANT MODEL',
    color: '#C084FC',
    accentColor: '#A855F7',
    description: 'Motor institucional para arbitraje estadístico, regresión cuantitativa y detección de flujos de Smart Money entre exchanges centralizados y DEXs.',
    specs: [
      { label: 'Horizonte Temporal', value: 'Multi-Timeframe' },
      { label: 'Alpha Factor', value: 'Cross-Exchange Arb' },
      { label: 'Execution Fill', value: '99.8%' },
      { label: 'Regresión', value: 'Ornstein-Uhlenbeck' },
    ],
    complexity: 'O(k log n) Matrix Eigen',
    techStack: ['PyTorch (Inference)', 'CuPy', 'Pandas', 'Statsmodels'],
    status: 'ACTIVE',
  },
  sentinel: {
    id: 'sentinel',
    name: 'Sentinel 2.0 (Doberman)',
    category: 'Autonomous Risk & Circuit Breaker',
    badge: 'KILL-SWITCH DEFENDER',
    color: '#EF4444',
    accentColor: '#FF0055',
    description: 'Guardián autónomo de riesgo sistémico. Monitorea en milisegundos el Panic Score, la volatilidad implícita y posibles anomalías de exchange. Si Panic Score >= 8.0, activa el Kill-Switch de inmediato.',
    specs: [
      { label: 'Tiempo de Reacción', value: '< 2.5 ms' },
      { label: 'Métrica Clave', value: 'Panic Score (0 - 10)' },
      { label: 'Umbral Kill-Switch', value: 'Panic Score >= 8.0' },
      { label: 'Acción de Emergencia', value: 'Cancel All + Flatten' },
    ],
    complexity: 'O(1) Threat Assessment',
    techStack: ['Rust FFI Core', 'Async Worker', 'Zero-MQ', 'Telegram Bot'],
    status: 'ACTIVE',
  },
  l1_router: {
    id: 'l1_router',
    name: 'L1 Order Router',
    category: 'Execution Engine & Mutex Lock',
    badge: 'ORDER DISPATCHER',
    color: '#10B981',
    accentColor: '#34D399',
    description: 'Enrutador directo de órdenes a la L1 de Hyperliquid con bloqueo de Mutex estricto para evitar condiciones de carrera, doble gasto o colisiones de Nonce.',
    specs: [
      { label: 'Routing Latency', value: '< 8.4 ms (Exchange RTT)' },
      { label: 'Mutex Lock Type', value: 'Asyncio Semaphore / Spinlock' },
      { label: 'Reintento Exponencial', value: 'Jittered Backoff' },
      { label: 'Firma Criptográfica', value: 'EIP-712 ECDSA (secp256k1)' },
    ],
    complexity: 'O(1) Strict Mutex Queue',
    techStack: ['Hyperliquid SDK', 'Web3.py', 'Asyncio Mutex', 'EIP-712'],
    status: 'ACTIVE',
  },
  postgresql: {
    id: 'postgresql',
    name: 'PostgreSQL Database',
    category: 'Ledger, Audit & Cold Persistence',
    badge: 'PERSISTENCE CORE',
    color: '#38BDF8',
    accentColor: '#0284C7',
    description: 'Almacén persistente transaccional con particionado de series temporales. Registra cada ejecución, log de auditoría, snapshot de riesgo y reconciliación contable para cumplimiento estricto.',
    specs: [
      { label: 'Particionado', value: 'TimescaleDB Hypertables' },
      { label: 'Pool Conexiones', value: 'PgBouncer Async Pool' },
      { label: 'Integridad', value: 'ACID Strict Level' },
      { label: 'Write Latency', value: '< 4.2 ms (Async Batch)' },
    ],
    complexity: 'O(log n) B-Tree Index',
    techStack: ['PostgreSQL 16', 'TimescaleDB', 'SQLAlchemy 2.0', 'Asyncpg'],
    status: 'ACTIVE',
  },
};

export interface TelemetryData {
  panicScore: number;
  systemicRisk: 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL_PANIC';
  ingressRps: number;
  memoryLatencyUs: number;
  executionRttMs: number;
  activeWorkers: number;
  mutexState: 'NORMAL' | 'ACQUIRED' | 'EMERGENCY_LOCKDOWN';
  activeSignals: number;
  killSwitchArmed: boolean;
  circuitsTripped: number;
}

interface SofiaStore {
  // Mode & Simulation
  systemMode: SystemMode;
  panicScore: number;
  isPanicTriggered: boolean;
  autoSimulate: boolean;
  
  // Selection
  activeNodeId: string | null;
  hoveredNodeId: string | null;
  mobileTab: 'sim' | 'node';
  
  // Camera & Canvas Controls
  isAutoRotating: boolean;
  particleSpeed: number;
  showLabels: boolean;
  showGrid: boolean;
  
  // Live Telemetry
  telemetry: TelemetryData;
  
  // Actions
  setSystemMode: (mode: SystemMode) => void;
  setPanicScore: (score: number) => void;
  triggerSystemicPanic: () => void;
  resetNominal: () => void;
  toggleAutoSimulate: () => void;
  setActiveNodeId: (id: string | null) => void;
  setHoveredNodeId: (id: string | null) => void;
  setMobileTab: (tab: 'sim' | 'node') => void;
  toggleAutoRotate: () => void;
  setParticleSpeed: (speed: number) => void;
  toggleLabels: () => void;
  toggleGrid: () => void;
  updateLiveTelemetry: () => void;
}

export const useSofiaStore = create<SofiaStore>((set, get) => ({
  systemMode: 'nominal',
  panicScore: 2.1,
  isPanicTriggered: false,
  autoSimulate: true,
  
  activeNodeId: 'sentinel',
  hoveredNodeId: null,
  mobileTab: 'sim',
  
  isAutoRotating: true,
  particleSpeed: 1.0,
  showLabels: true,
  showGrid: true,
  
  telemetry: {
    panicScore: 2.1,
    systemicRisk: 'LOW',
    ingressRps: 18450,
    memoryLatencyUs: 140,
    executionRttMs: 8.2,
    activeWorkers: 12,
    mutexState: 'NORMAL',
    activeSignals: 7,
    killSwitchArmed: true,
    circuitsTripped: 0,
  },
  
  setSystemMode: (mode) => {
    let score = 2.1;
    if (mode === 'stress') score = 5.8;
    if (mode === 'panic') score = 9.4;
    
    set({
      systemMode: mode,
      panicScore: score,
      isPanicTriggered: score >= 8.0,
    });
    get().updateLiveTelemetry();
  },
  
  setPanicScore: (score) => {
    const isPanic = score >= 8.0;
    const mode: SystemMode = score >= 8.0 ? 'panic' : score >= 5.0 ? 'stress' : 'nominal';
    set({
      panicScore: score,
      isPanicTriggered: isPanic,
      systemMode: mode,
    });
    get().updateLiveTelemetry();
  },
  
  triggerSystemicPanic: () => {
    set({
      systemMode: 'panic',
      panicScore: 9.6,
      isPanicTriggered: true,
    });
    get().updateLiveTelemetry();
  },
  
  resetNominal: () => {
    set({
      systemMode: 'nominal',
      panicScore: 1.8,
      isPanicTriggered: false,
    });
    get().updateLiveTelemetry();
  },
  
  toggleAutoSimulate: () => {
    set((state) => ({ autoSimulate: !state.autoSimulate }));
  },
  
  setActiveNodeId: (id) =>
    set({
      activeNodeId: id,
      mobileTab: id ? 'node' : 'sim',
    }),
  setHoveredNodeId: (id) => set({ hoveredNodeId: id }),
  setMobileTab: (mobileTab) => set({ mobileTab }),
  
  toggleAutoRotate: () => set((state) => ({ isAutoRotating: !state.isAutoRotating })),
  setParticleSpeed: (speed) => set({ particleSpeed: speed }),
  toggleLabels: () => set((state) => ({ showLabels: !state.showLabels })),
  toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),
  
  updateLiveTelemetry: () => {
    const { panicScore, isPanicTriggered } = get();
    
    let systemicRisk: TelemetryData['systemicRisk'] = 'LOW';
    if (panicScore >= 8.0) systemicRisk = 'CRITICAL_PANIC';
    else if (panicScore >= 5.0) systemicRisk = 'HIGH';
    else if (panicScore >= 3.5) systemicRisk = 'MODERATE';
    
    const mutexState: TelemetryData['mutexState'] = isPanicTriggered
      ? 'EMERGENCY_LOCKDOWN'
      : panicScore > 5.0
      ? 'ACQUIRED'
      : 'NORMAL';
      
    const jitter = (Math.random() - 0.5) * 0.1;
    
    set({
      telemetry: {
        panicScore: Number(panicScore.toFixed(1)),
        systemicRisk,
        ingressRps: isPanicTriggered ? Math.floor(62000 + Math.random() * 8000) : Math.floor(18000 + Math.random() * 2000),
        memoryLatencyUs: isPanicTriggered ? 480 : Math.floor(140 + jitter * 20),
        executionRttMs: isPanicTriggered ? 0.0 : Number((8.2 + jitter).toFixed(2)),
        activeWorkers: isPanicTriggered ? 4 : 16,
        mutexState,
        activeSignals: isPanicTriggered ? 0 : Math.floor(6 + Math.random() * 4),
        killSwitchArmed: true,
        circuitsTripped: isPanicTriggered ? 1 : 0,
      }
    });
  },
}));
