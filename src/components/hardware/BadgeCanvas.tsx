import React, { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';
import { BadgeModel } from './BadgeModel';
import { HardwareFallback2D } from './HardwareFallback2D';

export interface BadgeChoreographyState {
  camX: number;
  camY: number;
  camZ: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  posXRatio: number;
  posY: number;
  posZ: number;
}

interface BadgeDragOffset {
  rotX: number;
  rotY: number;
  active: boolean;
}

interface ErrorBoundaryProps {
  fallback: React.ReactNode;
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class LocalErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StudioEnvironment() {
  return (
    <Environment resolution={256} frames={1} environmentIntensity={0.9}>
      {/* Broad key softbox for the resin and the main reflection in the lens. */}
      <Lightformer
        form="rect"
        intensity={5.5}
        position={[-3.6, 4.7, 4.5]}
        scale={[5.2, 3.2]}
        color="#fff7ee"
      />
      <Lightformer
        form="rect"
        intensity={1.6}
        position={[4.4, 1.2, 3]}
        scale={[2.8, 5]}
        color="#dce6ef"
      />
      {/* A narrow rear strip separates the dark edges from the stage. */}
      <Lightformer
        form="rect"
        intensity={7}
        position={[3.2, 2.3, -4]}
        scale={[1.6, 5.5]}
        color="#d0e5f5"
      />
      <Lightformer
        form="rect"
        intensity={2.8}
        position={[0, 6, -0.6]}
        scale={[3.2, 4]}
        color="#ffffff"
      />
    </Environment>
  );
}

interface ChoreographyRigProps {
  choreoRef: React.MutableRefObject<BadgeChoreographyState>;
  dragOffsetRef: React.MutableRefObject<BadgeDragOffset>;
}

const ChoreographyRig: React.FC<ChoreographyRigProps> = ({ choreoRef, dragOffsetRef }) => {
  const groupRef = useRef<THREE.Group>(null);
  const initializedRef = useRef(false);
  const { camera, viewport, size } = useThree();
  const reducedMotion = useReducedMotion();

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    const target = choreoRef.current;
    const drag = dragOffsetRef.current;
    const snap = !initializedRef.current || reducedMotion;
    const elapsed = Math.min(delta, 1 / 20);
    const smooth = (current: number, next: number, speed: number) =>
      snap ? next : THREE.MathUtils.damp(current, next, speed, elapsed);

    camera.position.x = smooth(camera.position.x, target.camX, 8);
    camera.position.y = smooth(camera.position.y, target.camY, 8);
    camera.position.z = smooth(camera.position.z, target.camZ, 8);

    // Frame the badge against the text column even as the camera pushes in.
    const viewWidth = camera instanceof THREE.PerspectiveCamera
      ? 2 * Math.abs(camera.position.z - target.posZ) * Math.tan(THREE.MathUtils.degToRad(camera.getEffectiveFOV()) / 2) * camera.aspect
      : viewport.width;
    const targetX = size.width >= 1024 ? target.posXRatio * viewWidth : 0;
    const idleTime = state.clock.elapsedTime;
    const idle = !reducedMotion && !drag.active;
    const breathY = idle ? Math.sin(idleTime * 0.9) * 0.024 : 0;
    const breathRot = idle ? Math.sin(idleTime * 0.65) * 0.017 : 0;
    const rotationSpeed = drag.active ? 18 : 10;

    group.position.x = smooth(group.position.x, targetX, 9);
    group.position.y = smooth(group.position.y, target.posY + breathY, 9);
    group.position.z = smooth(group.position.z, target.posZ, 9);
    group.rotation.x = smooth(group.rotation.x, target.rotX + drag.rotX, rotationSpeed);
    group.rotation.y = smooth(group.rotation.y, target.rotY + drag.rotY + breathRot, rotationSpeed);
    group.rotation.z = smooth(group.rotation.z, target.rotZ, 9);
    camera.lookAt(0, group.position.y * 0.15, 0);
    initializedRef.current = true;
  });

  return (
    <group ref={groupRef}>
      <BadgeModel />
    </group>
  );
};

function checkWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export const BadgeCanvas: React.FC<ChoreographyRigProps> = ({ choreoRef, dragOffsetRef }) => {
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    setWebglSupported(checkWebGLAvailable());
  }, []);

  if (!webglSupported) {
    return <HardwareFallback2D />;
  }

  return (
    <LocalErrorBoundary fallback={<HardwareFallback2D />}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.1, 7.2], fov: 35 }}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
          powerPreference: 'high-performance',
        }}
        className="h-full w-full"
      >
        <hemisphereLight color="#edf3ff" groundColor="#85828a" intensity={0.18} />
        <directionalLight
          position={[-4, 6, 5]}
          intensity={2}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-3.5}
          shadow-camera-right={3.5}
          shadow-camera-top={3.5}
          shadow-camera-bottom={-3.5}
          shadow-normalBias={0.018}
          shadow-bias={-0.0002}
          color="#fff8ef"
        />
        <directionalLight position={[0, -2, 7]} intensity={0.72} color="#edf3fb" />
        <directionalLight position={[4, 2, -4]} intensity={0.92} color="#dae8f6" />
        <StudioEnvironment />

        <Suspense fallback={null}>
          <ChoreographyRig choreoRef={choreoRef} dragOffsetRef={dragOffsetRef} />
        </Suspense>

        <ContactShadows
          position={[0, -1.42, 0]}
          opacity={0.46}
          scale={7.4}
          blur={3.1}
          far={3}
          color="#000000"
        />
      </Canvas>
    </LocalErrorBoundary>
  );
};
