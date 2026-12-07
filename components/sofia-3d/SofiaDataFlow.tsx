'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSofiaStore } from '@/lib/useSofiaStore';
import { getConnections, useLayoutMode, type ConnectionDef } from './layout';

interface FlowPathProps {
  connection: ConnectionDef;
}

function FlowPath({ connection }: FlowPathProps) {
  const isPanic = useSofiaStore((s) => s.isPanicTriggered);
  const panicScore = useSofiaStore((s) => s.panicScore);
  const particleSpeed = useSofiaStore((s) => s.particleSpeed);
  const activeNodeId = useSofiaStore((s) => s.activeNodeId);

  const isConnectedToActive = activeNodeId === connection.fromId || activeNodeId === connection.toId;

  // Create quadratic bezier curve
  const curve = useMemo(() => {
    const p0 = new THREE.Vector3(...connection.from);
    const p2 = new THREE.Vector3(...connection.to);
    
    const mid = new THREE.Vector3(...connection.curveOffset);
    
    return new THREE.QuadraticBezierCurve3(p0, mid, p2);
  }, [connection]);

  // Generate curve geometry
  const lineGeometry = useMemo(() => {
    const pts = curve.getPoints(50);
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [curve]);

  // Particle instances setup
  const particlesRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Track progress offsets for each particle
  const progressOffsets = useMemo(() => {
    const count = connection.particleCount;
    return Array.from({ length: count }, (_, i) => i / count);
  }, [connection.particleCount]);

  const currentColor = useMemo(() => {
    if (isPanic || panicScore >= 8.0) {
      return new THREE.Color(connection.panicColor);
    }
    return new THREE.Color(connection.color);
  }, [isPanic, panicScore, connection]);

  useFrame((state) => {
    if (!particlesRef.current) return;

    const baseSpeed = (isPanic ? 0.65 : 0.25) * particleSpeed;
    const time = state.clock.getElapsedTime();

    for (let i = 0; i < progressOffsets.length; i++) {
      let t = (progressOffsets[i] + time * baseSpeed) % 1;
      if (t < 0) t += 1;

      const pos = curve.getPoint(t);
      const tangent = curve.getTangent(t);

      dummy.position.copy(pos);
      dummy.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
      
      const scaleFactor = isPanic 
        ? (0.12 + Math.sin(time * 10 + i) * 0.04) 
        : isConnectedToActive 
        ? 0.14 
        : 0.09;
        
      dummy.scale.set(scaleFactor, scaleFactor * 2.2, scaleFactor);
      dummy.updateMatrix();

      particlesRef.current.setMatrixAt(i, dummy.matrix);
    }
    particlesRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      {/* Background static line */}
      {/* @ts-expect-error - R3F line conflicts with SVG line in React types */}
      <line geometry={lineGeometry}>
        <lineBasicMaterial
          color={currentColor}
          transparent={true}
          opacity={isPanic ? 0.75 : isConnectedToActive ? 0.6 : 0.22}
          linewidth={2}
        />
      </line>

      {/* Tube for depth and glow */}
      <mesh>
        <tubeGeometry args={[curve, 40, isPanic ? 0.03 : 0.018, 8, false]} />
        <meshStandardMaterial
          color={currentColor}
          emissive={currentColor}
          emissiveIntensity={isPanic ? 2.5 : isConnectedToActive ? 1.5 : 0.4}
          transparent
          opacity={isPanic ? 0.8 : isConnectedToActive ? 0.6 : 0.25}
          roughness={0.2}
        />
      </mesh>

      {/* Instanced flowing glowing particles */}
      <instancedMesh
        ref={particlesRef}
        args={[undefined, undefined, connection.particleCount]}
      >
        <capsuleGeometry args={[0.5, 1, 4, 8]} />
        <meshBasicMaterial
          color={isPanic ? '#FFFFFF' : currentColor}
          transparent
          opacity={0.95}
        />
      </instancedMesh>
    </group>
  );
}

export function SofiaDataFlow() {
  const mode = useLayoutMode();
  return (
    <group>
      {getConnections(mode).map((conn) => (
        <FlowPath key={conn.id} connection={conn} />
      ))}
    </group>
  );
}
