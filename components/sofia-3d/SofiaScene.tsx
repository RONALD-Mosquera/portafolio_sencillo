'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sparkles, Grid, PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { useSofiaStore } from '@/lib/useSofiaStore';
import { SofiaNodes } from './SofiaNodes';
import { SofiaDataFlow } from './SofiaDataFlow';
import { fitDistance, useLayoutMode } from './layout';

export type GestureMode = 'cooperative' | 'full';

interface SofiaSceneProps {
  controlsRef?: React.MutableRefObject<OrbitControlsImpl | null>;
  /**
   * cooperative: un dedo desplaza la página, dos dedos rotan/zoom (evita la trampa de scroll).
   * full: un dedo rota, dos dedos zoom/desplazan (modo inmersivo).
   */
  gesture?: GestureMode;
  /** Pausa el render cuando el visor no es visible. */
  active?: boolean;
  /** Dispositivo táctil / poca potencia: menos partículas y DPR más bajo. */
  lite?: boolean;
}

const NO_TOUCH = -1 as unknown as THREE.TOUCH;

function SceneContent({ controlsRef, gesture = 'full', lite = false }: SofiaSceneProps) {
  const isAutoRotating = useSofiaStore((s) => s.isAutoRotating);
  const isPanicTriggered = useSofiaStore((s) => s.isPanicTriggered);
  const showGrid = useSofiaStore((s) => s.showGrid);

  const internalControlsRef = useRef<OrbitControlsImpl | null>(null);
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const gl = useThree((s) => s.gl);
  const size = useThree((s) => s.size);
  const mode = useLayoutMode();

  const aspect = size.width / Math.max(1, size.height);
  const distance = fitDistance(mode, aspect, camera.fov);
  const distanceBucket = Math.round(distance);

  useEffect(() => {
    if (controlsRef && internalControlsRef.current) {
      controlsRef.current = internalControlsRef.current;
    }
  }, [controlsRef]);

  // Encuadre responsive: recoloca la cámara cuando cambia la composición o el tamaño.
  useEffect(() => {
    const controls = internalControlsRef.current;
    camera.position.set(0, distance * 0.11, distance);
    camera.lookAt(0, 0, 0);
    if (controls) {
      controls.target.set(0, 0, 0);
      controls.update();
      controls.saveState(); // "Reset cam" vuelve a ESTE encuadre
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, distanceBucket, camera]);

  // OrbitControls fuerza touch-action:none; en modo cooperativo se devuelve el scroll vertical.
  useEffect(() => {
    gl.domElement.style.touchAction = gesture === 'cooperative' ? 'pan-y' : 'none';
  }, [gl, gesture]);

  const bgPointLightRef = useRef<THREE.PointLight>(null);
  const panicLightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (bgPointLightRef.current) {
      bgPointLightRef.current.intensity = isPanicTriggered
        ? 2.0 + Math.sin(time * 8) * 1.5
        : 1.2 + Math.sin(time * 2) * 0.4;
    }
    if (panicLightRef.current) {
      panicLightRef.current.intensity = isPanicTriggered
        ? 5.0 + Math.sin(time * 12) * 3.0
        : 0.1;
    }
  });

  const sparkleCount = (isPanicTriggered ? 250 : 180) * (lite ? 0.45 : 1);
  const touches =
    gesture === 'cooperative'
      ? { ONE: NO_TOUCH, TWO: THREE.TOUCH.DOLLY_ROTATE }
      : { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

  return (
    <>
      <ambientLight intensity={isPanicTriggered ? 0.6 : 0.8} />
      <directionalLight position={[10, 15, 10]} intensity={1.2} />
      <directionalLight position={[-10, -10, -10]} intensity={0.4} />

      <pointLight
        ref={bgPointLightRef}
        position={[0, 4, 2]}
        color={isPanicTriggered ? '#FF0055' : '#00F0FF'}
        distance={20}
      />
      <pointLight
        ref={panicLightRef}
        position={[2, -2.6, 3]}
        color="#FF0000"
        distance={25}
      />

      <Sparkles
        count={Math.round(sparkleCount)}
        scale={22}
        size={isPanicTriggered ? 3.5 : 2.0}
        speed={isPanicTriggered ? 2.5 : 0.6}
        color={isPanicTriggered ? '#FF3366' : '#58D8F5'}
        opacity={0.6}
      />

      {showGrid && (
        <group position={[0, mode === 'portrait' ? -7.6 : -4.5, 0]}>
          <Grid
            args={[30, 30]}
            cellSize={1}
            cellThickness={0.8}
            cellColor={isPanicTriggered ? '#FF0044' : '#00F0FF'}
            sectionSize={3}
            sectionThickness={1.5}
            sectionColor={isPanicTriggered ? '#990022' : '#005577'}
            fadeDistance={25}
            fadeStrength={1.5}
          />
        </group>
      )}

      <SofiaDataFlow />
      <SofiaNodes />

      <OrbitControls
        ref={internalControlsRef}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.7}
        panSpeed={0.5}
        zoomSpeed={0.8}
        minDistance={5}
        maxDistance={distance * 1.5}
        maxPolarAngle={Math.PI / 1.8}
        minPolarAngle={Math.PI / 6}
        autoRotate={isAutoRotating}
        autoRotateSpeed={isPanicTriggered ? 2.5 : 0.8}
        touches={touches}
      />
    </>
  );
}

export function SofiaScene({ controlsRef, gesture = 'full', active = true, lite = false }: SofiaSceneProps) {
  const maxDpr = lite ? 1.5 : 2;
  const [dpr, setDpr] = useState(maxDpr);

  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 1.5, 13.5], fov: 42 }}
        dpr={[1, dpr]}
        frameloop={active ? 'always' : 'never'}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        className="cursor-grab active:cursor-grabbing w-full h-full"
        aria-label="Visor 3D interactivo de la arquitectura de SOFIA IA"
        role="img"
      >
        {/* Si el dispositivo no mantiene los fps, baja la resolución de render. */}
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(maxDpr)} />
        <SceneContent controlsRef={controlsRef} gesture={gesture} lite={lite} />
      </Canvas>
    </div>
  );
}
