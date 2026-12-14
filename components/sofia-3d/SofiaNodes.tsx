'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useSofiaStore, SOFIA_NODES, NodeData } from '@/lib/useSofiaStore';
import { getPositions, getLabelY, useLayoutMode, useCompactCanvas, useLabelDistanceFactor } from './layout';

interface BaseNodeProps {
  position: [number, number, number];
  isActive: boolean;
  isHovered: boolean;
  isPanic: boolean;
  showLabel: boolean;
  onClick: () => void;
  onPointerOver: () => void;
  onPointerOut: () => void;
}

interface SentinelNodeProps extends BaseNodeProps {
  panicScore: number;
}

// Helper for individual node rendering
export function SofiaNodes() {
  const activeNodeId = useSofiaStore((s) => s.activeNodeId);
  const hoveredNodeId = useSofiaStore((s) => s.hoveredNodeId);
  const setActiveNodeId = useSofiaStore((s) => s.setActiveNodeId);
  const setHoveredNodeId = useSofiaStore((s) => s.setHoveredNodeId);
  const isPanic = useSofiaStore((s) => s.isPanicTriggered);
  const panicScore = useSofiaStore((s) => s.panicScore);
  const showLabels = useSofiaStore((s) => s.showLabels);
  const NODE_POSITIONS = getPositions(useLayoutMode());

  return (
    <group>
      {/* 1. FASTAPI GATEWAY */}
      <FastApiNode
        position={NODE_POSITIONS.fastapi}
        isActive={activeNodeId === 'fastapi'}
        isHovered={hoveredNodeId === 'fastapi'}
        isPanic={isPanic}
        showLabel={showLabels}
        onClick={() => setActiveNodeId('fastapi')}
        onPointerOver={() => setHoveredNodeId('fastapi')}
        onPointerOut={() => setHoveredNodeId(null)}
      />

      {/* 2. L1 STATE MANAGER (RAM O(1)) */}
      <L1StateNode
        position={NODE_POSITIONS.l1_state}
        isActive={activeNodeId === 'l1_state'}
        isHovered={hoveredNodeId === 'l1_state'}
        isPanic={isPanic}
        showLabel={showLabels}
        onClick={() => setActiveNodeId('l1_state')}
        onPointerOver={() => setHoveredNodeId('l1_state')}
        onPointerOut={() => setHoveredNodeId(null)}
      />

      {/* 3. VAM EVENT ENGINE */}
      <VamMemeNode
        position={NODE_POSITIONS.vam_meme}
        isActive={activeNodeId === 'vam_meme'}
        isHovered={hoveredNodeId === 'vam_meme'}
        isPanic={isPanic}
        showLabel={showLabels}
        onClick={() => setActiveNodeId('vam_meme')}
        onPointerOver={() => setHoveredNodeId('vam_meme')}
        onPointerOut={() => setHoveredNodeId(null)}
      />

      {/* 4. VAM CORE ENGINE */}
      <VamEliteNode
        position={NODE_POSITIONS.vam_elite}
        isActive={activeNodeId === 'vam_elite'}
        isHovered={hoveredNodeId === 'vam_elite'}
        isPanic={isPanic}
        showLabel={showLabels}
        onClick={() => setActiveNodeId('vam_elite')}
        onPointerOver={() => setHoveredNodeId('vam_elite')}
        onPointerOut={() => setHoveredNodeId(null)}
      />

      {/* 5. SENTINEL 2.0 (DOBERMAN) */}
      <SentinelNode
        position={NODE_POSITIONS.sentinel}
        isActive={activeNodeId === 'sentinel'}
        isHovered={hoveredNodeId === 'sentinel'}
        isPanic={isPanic}
        panicScore={panicScore}
        showLabel={showLabels}
        onClick={() => setActiveNodeId('sentinel')}
        onPointerOver={() => setHoveredNodeId('sentinel')}
        onPointerOut={() => setHoveredNodeId(null)}
      />

      {/* 6. L1 DISPATCH ROUTER */}
      <L1RouterNode
        position={NODE_POSITIONS.l1_router}
        isActive={activeNodeId === 'l1_router'}
        isHovered={hoveredNodeId === 'l1_router'}
        isPanic={isPanic}
        showLabel={showLabels}
        onClick={() => setActiveNodeId('l1_router')}
        onPointerOver={() => setHoveredNodeId('l1_router')}
        onPointerOut={() => setHoveredNodeId(null)}
      />

      {/* 7. POSTGRESQL DATABASE */}
      <PostgresNode
        position={NODE_POSITIONS.postgresql}
        isActive={activeNodeId === 'postgresql'}
        isHovered={hoveredNodeId === 'postgresql'}
        isPanic={isPanic}
        showLabel={showLabels}
        onClick={() => setActiveNodeId('postgresql')}
        onPointerOver={() => setHoveredNodeId('postgresql')}
        onPointerOut={() => setHoveredNodeId(null)}
      />
    </group>
  );
}

// -------------------------------------------------------------
// NODE 1: FASTAPI GATEWAY
// -------------------------------------------------------------
function FastApiNode({
  position,
  isActive,
  isHovered,
  isPanic,
  showLabel,
  onClick,
  onPointerOver,
  onPointerOut,
}: BaseNodeProps) {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const node = SOFIA_NODES.fastapi;

  useFrame((_, delta) => {
    if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.8;
    if (ring2Ref.current) ring2Ref.current.rotation.x += delta * 0.6;
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.3;
    }
  });

  const scale = isActive ? 1.25 : isHovered ? 1.15 : 1.0;
  const baseColor = isPanic ? '#FF3366' : node.color;

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group
        position={position}
        scale={[scale, scale, scale]}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onPointerOver();
        }}
        onPointerOut={onPointerOut}
      >
        {/* Core Glowing Sphere */}
        <mesh ref={sphereRef}>
          <sphereGeometry args={[0.7, 32, 32]} />
          <meshStandardMaterial
            color={baseColor}
            emissive={baseColor}
            emissiveIntensity={isActive ? 1.8 : 0.8}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        {/* Outer Ring 1 */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[1.05, 0.03, 16, 64]} />
          <meshBasicMaterial color={baseColor} transparent opacity={0.7} />
        </mesh>

        {/* Outer Ring 2 */}
        <mesh ref={ring2Ref} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.2, 0.02, 16, 64]} />
          <meshBasicMaterial color="#58D8F5" transparent opacity={0.5} />
        </mesh>

        {/* Selection Aura */}
        {isActive && <SelectionRing color={baseColor} />}

        {/* HTML Tag */}
        {showLabel && (
          <NodeLabel
            node={node}
            isActive={isActive}
            isPanic={isPanic}
            offset={[0, 1.4, 0]}
          />
        )}
      </group>
    </Float>
  );
}

// -------------------------------------------------------------
// NODE 2: L1 STATE MANAGER (RAM O(1))
// -------------------------------------------------------------
function L1StateNode({
  position,
  isActive,
  isHovered,
  isPanic,
  showLabel,
  onClick,
  onPointerOver,
  onPointerOut,
}: BaseNodeProps) {
  const coreRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const node = SOFIA_NODES.l1_state;

  useFrame((_, delta) => {
    if (coreRef.current) coreRef.current.rotation.y += delta * 0.5;
    if (ringRef.current) ringRef.current.rotation.z -= delta * 0.9;
  });

  const scale = isActive ? 1.25 : isHovered ? 1.15 : 1.0;
  const baseColor = isPanic ? '#FF5533' : node.color;

  return (
    <Float speed={2.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <group
        position={position}
        scale={[scale, scale, scale]}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onPointerOver();
        }}
        onPointerOut={onPointerOut}
      >
        <group ref={coreRef}>
          {/* Top Cylinder Disc */}
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.7, 0.7, 0.2, 32]} />
            <meshStandardMaterial
              color={baseColor}
              emissive={baseColor}
              emissiveIntensity={isActive ? 1.4 : 0.6}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>

          {/* Middle Glowing Core */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.5, 0.5, 0.4, 32]} />
            <meshStandardMaterial
              color="#00FFA3"
              emissive="#00FFA3"
              emissiveIntensity={1.8}
              transparent
              opacity={0.85}
            />
          </mesh>

          {/* Bottom Cylinder Disc */}
          <mesh position={[0, -0.4, 0]}>
            <cylinderGeometry args={[0.7, 0.7, 0.2, 32]} />
            <meshStandardMaterial
              color={baseColor}
              emissive={baseColor}
              emissiveIntensity={isActive ? 1.4 : 0.6}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        </group>

        {/* Orbiting Scanning Ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.05, 0.025, 16, 64]} />
          <meshBasicMaterial color="#00FFA3" transparent opacity={0.8} />
        </mesh>

        {isActive && <SelectionRing color={baseColor} />}

        {showLabel && (
          <NodeLabel
            node={node}
            isActive={isActive}
            isPanic={isPanic}
            offset={[0, 1.4, 0]}
          />
        )}
      </group>
    </Float>
  );
}

// -------------------------------------------------------------
// NODE 3: VAM EVENT ENGINE
// -------------------------------------------------------------
function VamMemeNode({
  position,
  isActive,
  isHovered,
  isPanic,
  showLabel,
  onClick,
  onPointerOver,
  onPointerOut,
}: BaseNodeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const node = SOFIA_NODES.vam_meme;

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 1.2;
      meshRef.current.rotation.y += delta * 1.4;
    }
    if (wireRef.current) {
      wireRef.current.rotation.x -= delta * 0.8;
      wireRef.current.rotation.z += delta * 0.9;
    }
  });

  const scale = isActive ? 1.25 : isHovered ? 1.15 : 1.0;
  const baseColor = isPanic ? '#FF4400' : node.color;

  return (
    <Float speed={3} rotationIntensity={0.6} floatIntensity={0.7}>
      <group
        position={position}
        scale={[scale, scale, scale]}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onPointerOver();
        }}
        onPointerOut={onPointerOut}
      >
        {/* Solid Icosahedron */}
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[0.65, 0]} />
          <meshStandardMaterial
            color={baseColor}
            emissive={baseColor}
            emissiveIntensity={isActive ? 1.6 : 0.7}
            roughness={0.2}
            metalness={0.9}
            wireframe={false}
          />
        </mesh>

        {/* Outer Wireframe Shell */}
        <mesh ref={wireRef}>
          <icosahedronGeometry args={[0.95, 1]} />
          <meshBasicMaterial
            color="#FFD000"
            wireframe
            transparent
            opacity={0.45}
          />
        </mesh>

        {isActive && <SelectionRing color={baseColor} />}

        {showLabel && (
          <NodeLabel
            node={node}
            isActive={isActive}
            isPanic={isPanic}
            offset={[0, 1.4, 0]}
          />
        )}
      </group>
    </Float>
  );
}

// -------------------------------------------------------------
// NODE 4: VAM CORE ENGINE
// -------------------------------------------------------------
function VamEliteNode({
  position,
  isActive,
  isHovered,
  isPanic,
  showLabel,
  onClick,
  onPointerOver,
  onPointerOut,
}: BaseNodeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const node = SOFIA_NODES.vam_elite;

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.7;
      meshRef.current.rotation.z += delta * 0.5;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 1.5;
    }
  });

  const scale = isActive ? 1.25 : isHovered ? 1.15 : 1.0;
  const baseColor = isPanic ? '#FF2288' : node.color;

  return (
    <Float speed={2.2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group
        position={position}
        scale={[scale, scale, scale]}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onPointerOver();
        }}
        onPointerOut={onPointerOut}
      >
        {/* Faceted Dodecahedron */}
        <mesh ref={meshRef}>
          <dodecahedronGeometry args={[0.7, 0]} />
          <meshStandardMaterial
            color={baseColor}
            emissive={baseColor}
            emissiveIntensity={isActive ? 1.5 : 0.6}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>

        {/* Inner Luminous Crystal Core */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.35, 0]} />
          <meshBasicMaterial color="#E9D5FF" />
        </mesh>

        {isActive && <SelectionRing color={baseColor} />}

        {showLabel && (
          <NodeLabel
            node={node}
            isActive={isActive}
            isPanic={isPanic}
            offset={[0, 1.4, 0]}
          />
        )}
      </group>
    </Float>
  );
}

// -------------------------------------------------------------
// NODE 5: SENTINEL 2.0 (DOBERMAN) - KILL SWITCH
// -------------------------------------------------------------
function SentinelNode({
  position,
  isActive,
  isHovered,
  isPanic,
  panicScore,
  showLabel,
  onClick,
  onPointerOver,
  onPointerOut,
}: SentinelNodeProps) {
  const prismRef = useRef<THREE.Mesh>(null);
  const shieldRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const node = SOFIA_NODES.sentinel;

  useFrame((state, delta) => {
    if (prismRef.current) {
      prismRef.current.rotation.y += delta * (isPanic ? 3.5 : 1.0);
      prismRef.current.rotation.x += delta * 0.4;
    }
    if (shieldRef.current) {
      shieldRef.current.rotation.y -= delta * (isPanic ? 2.5 : 0.5);
      const time = state.clock.getElapsedTime();
      const pulseScale = isPanic ? 1.35 + Math.sin(time * 12) * 0.15 : 1.05;
      shieldRef.current.scale.set(pulseScale, pulseScale, pulseScale);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 1.5;
    }
  });

  const scale = isActive ? 1.3 : isHovered ? 1.2 : 1.05;
  const redGlow = isPanic ? '#FF0000' : '#EF4444';

  return (
    <Float speed={isPanic ? 5 : 2} rotationIntensity={0.6} floatIntensity={0.6}>
      <group
        position={position}
        scale={[scale, scale, scale]}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onPointerOver();
        }}
        onPointerOut={onPointerOut}
      >
        {/* Sharp Octahedron Core */}
        <mesh ref={prismRef}>
          <octahedronGeometry args={[0.75, 0]} />
          <meshStandardMaterial
            color={redGlow}
            emissive={redGlow}
            emissiveIntensity={isPanic ? 3.5 : isActive ? 2.0 : 1.0}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        {/* Forcefield Shield (Expands on Panic) */}
        <mesh ref={shieldRef}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial
            color={isPanic ? '#FF0033' : '#FF6B8B'}
            wireframe
            transparent
            opacity={isPanic ? 0.9 : 0.35}
            emissive={isPanic ? '#FF0033' : '#000000'}
            emissiveIntensity={isPanic ? 2.0 : 0}
          />
        </mesh>

        {/* Target Alert Ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[1.3, 0.02, 16, 64]} />
          <meshBasicMaterial
            color={isPanic ? '#FF0000' : '#FFA8A8'}
            transparent
            opacity={isPanic ? 0.9 : 0.4}
          />
        </mesh>

        {isActive && <SelectionRing color="#FF0055" />}

        {showLabel && (
          <NodeLabel
            node={node}
            isActive={isActive}
            isPanic={isPanic}
            extraBadge={isPanic ? `RISK ${panicScore.toFixed(1)} / 10` : 'ARMED'}
            offset={[0, 1.6, 0]}
          />
        )}
      </group>
    </Float>
  );
}

// -------------------------------------------------------------
// NODE 6: L1 DISPATCH ROUTER (MUTEX)
// -------------------------------------------------------------
function L1RouterNode({
  position,
  isActive,
  isHovered,
  isPanic,
  showLabel,
  onClick,
  onPointerOver,
  onPointerOut,
}: BaseNodeProps) {
  const torusRef = useRef<THREE.Mesh>(null);
  const gearRef = useRef<THREE.Mesh>(null);
  const node = SOFIA_NODES.l1_router;

  useFrame((_, delta) => {
    if (torusRef.current) {
      torusRef.current.rotation.x += delta * (isPanic ? 2.5 : 0.8);
      torusRef.current.rotation.y += delta * (isPanic ? 2.0 : 0.6);
    }
    if (gearRef.current) {
      gearRef.current.rotation.z -= delta * (isPanic ? 4.0 : 1.2);
    }
  });

  const scale = isActive ? 1.25 : isHovered ? 1.15 : 1.0;
  const baseColor = isPanic ? '#FF0044' : node.color;

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.5}>
      <group
        position={position}
        scale={[scale, scale, scale]}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onPointerOver();
        }}
        onPointerOut={onPointerOut}
      >
        {/* Main Torus */}
        <mesh ref={torusRef}>
          <torusGeometry args={[0.75, 0.22, 16, 50]} />
          <meshStandardMaterial
            color={baseColor}
            emissive={baseColor}
            emissiveIntensity={isActive ? 1.6 : 0.8}
            roughness={0.25}
            metalness={0.85}
          />
        </mesh>

        {/* Central Core Gear (Mutex Lock) */}
        <mesh ref={gearRef}>
          <cylinderGeometry args={[0.35, 0.35, 0.2, 8]} />
          <meshStandardMaterial
            color={isPanic ? '#FFFFFF' : '#34D399'}
            emissive={isPanic ? '#FF0000' : '#10B981'}
            emissiveIntensity={1.5}
            metalness={0.9}
          />
        </mesh>

        {isActive && <SelectionRing color={baseColor} />}

        {showLabel && (
          <NodeLabel
            node={node}
            isActive={isActive}
            isPanic={isPanic}
            extraBadge={isPanic ? 'MUTEX LOCKDOWN' : 'MUTEX ACTIVE'}
            offset={[0, 1.4, 0]}
          />
        )}
      </group>
    </Float>
  );
}

// -------------------------------------------------------------
// NODE 7: POSTGRESQL DATABASE
// -------------------------------------------------------------
function PostgresNode({
  position,
  isActive,
  isHovered,
  isPanic,
  showLabel,
  onClick,
  onPointerOver,
  onPointerOut,
}: BaseNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const node = SOFIA_NODES.postgresql;

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }
  });

  const scale = isActive ? 1.25 : isHovered ? 1.15 : 1.0;
  const baseColor = isPanic ? '#FF6688' : node.color;

  return (
    <Float speed={1.8} rotationIntensity={0.3} floatIntensity={0.4}>
      <group
        position={position}
        scale={[scale, scale, scale]}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onPointerOver();
        }}
        onPointerOut={onPointerOut}
      >
        <group ref={groupRef}>
          {/* Disc 1 (Top) */}
          <mesh position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.7, 0.7, 0.2, 32]} />
            <meshStandardMaterial
              color={baseColor}
              emissive={baseColor}
              emissiveIntensity={isActive ? 1.2 : 0.5}
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>

          {/* Disc 2 (Middle) */}
          <mesh position={[0, 0.05, 0]}>
            <cylinderGeometry args={[0.7, 0.7, 0.2, 32]} />
            <meshStandardMaterial
              color={baseColor}
              emissive={baseColor}
              emissiveIntensity={isActive ? 1.2 : 0.5}
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>

          {/* Disc 3 (Bottom) */}
          <mesh position={[0, -0.35, 0]}>
            <cylinderGeometry args={[0.7, 0.7, 0.2, 32]} />
            <meshStandardMaterial
              color={baseColor}
              emissive={baseColor}
              emissiveIntensity={isActive ? 1.2 : 0.5}
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>

          {/* Status LED */}
          <mesh position={[0.6, 0.45, 0.3]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshBasicMaterial color={isPanic ? '#FF0000' : '#00FF66'} />
          </mesh>
        </group>

        {isActive && <SelectionRing color={baseColor} />}

        {showLabel && (
          <NodeLabel
            node={node}
            isActive={isActive}
            isPanic={isPanic}
            offset={[0, 1.4, 0]}
          />
        )}
      </group>
    </Float>
  );
}

// -------------------------------------------------------------
// SELECTION RING COMPONENT
// -------------------------------------------------------------
function SelectionRing({ color }: { color: string }) {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ringRef.current) {
      const t = state.clock.getElapsedTime();
      const s = 1.35 + Math.sin(t * 5) * 0.08;
      ringRef.current.scale.set(s, s, s);
      ringRef.current.rotation.z += 0.02;
    }
  });

  return (
    <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[1.2, 0.02, 16, 64]} />
      <meshBasicMaterial color={color} transparent opacity={0.85} />
    </mesh>
  );
}

// -------------------------------------------------------------
// NODE HTML BILLBOARD LABEL
// -------------------------------------------------------------
function NodeLabel({
  node,
  isActive,
  isPanic,
  extraBadge,
  offset,
}: {
  node: NodeData;
  isActive: boolean;
  isPanic: boolean;
  extraBadge?: string;
  offset: [number, number, number];
}) {
  const mode = useLayoutMode();
  const compact = useCompactCanvas();
  const distanceFactor = useLabelDistanceFactor();
  // La altura base cambia según la composición; se conserva el extra de cada nodo.
  const y = getLabelY(mode) + (offset[1] - 1.4);
  // En canvas compacto solo el nodo activo muestra el badge (menos ruido visual).
  const showBadge = !compact || isActive;

  return (
    <Html
      position={[offset[0], y, offset[2]]}
      center
      distanceFactor={distanceFactor}
      // Mantiene las etiquetas por debajo del HUD (que usa z-20+).
      zIndexRange={[5, 0]}
      style={{
        pointerEvents: 'none',
        userSelect: 'none',
        transition: 'all 0.2s ease',
      }}
    >
      <div
        className={`flex flex-col items-center rounded-xl backdrop-blur-xl border text-center transition-all ${
          compact ? 'px-2 py-1' : 'px-3 py-1.5'
        } ${
          isActive
            ? 'bg-black/90 border-[var(--accent)] shadow-[0_0_20px_rgba(88,216,245,0.4)] scale-105'
            : isPanic && node.id === 'sentinel'
            ? 'bg-red-950/90 border-red-500 shadow-[0_0_25px_rgba(239,68,68,0.7)] animate-pulse'
            : 'bg-black/75 border-white/10 opacity-90'
        }`}
        style={{ minWidth: compact ? undefined : '130px' }}
      >
        {showBadge && (
          <span className="text-[10px] font-mono tracking-widest text-[var(--accent)] uppercase font-semibold whitespace-nowrap">
            {extraBadge || node.badge}
          </span>
        )}
        <span className={`${compact ? 'text-[12px]' : 'text-xs'} font-bold text-white whitespace-nowrap`}>
          {node.name}
        </span>
      </div>
    </Html>
  );
}
