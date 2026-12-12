import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/**
 * Base orientation offset converting Z-up CAD coordinates into Y-up Three.js space:
 * - Longest axis (+Z top, -Z USB-C) -> vertical Y (+Y up, -Y down)
 * - Front face (-X camera/mic) -> forward +Z toward viewer
 * - Rear clip (+X) -> back -Z
 */
export const MODEL_BASE_ROTATION: [number, number, number] = [-Math.PI / 2, 0, Math.PI / 2];
export const TARGET_BADGE_HEIGHT = 2.3;

const CANDIDATE_URLS: Array<{ url: string; ext: 'glb' | 'gltf' | 'stl' }> = [
  { url: '/models/securelink_badge.glb', ext: 'glb' },
  { url: '/models/securelink_badge.gltf', ext: 'gltf' },
  { url: '/models/securelink_badge.stl', ext: 'stl' },
];

function addStlSurfaceUVs(geometry: THREE.BufferGeometry) {
  const positions = geometry.getAttribute('position');
  const normals = geometry.getAttribute('normal');
  const uvs = new Float32Array(positions.count * 2);
  const tileSize = 6; // STL coordinates are in millimeters.

  for (let face = 0; face < positions.count; face += 3) {
    const x = Math.abs(normals.getX(face));
    const y = Math.abs(normals.getY(face));
    const z = Math.abs(normals.getZ(face));
    const axis = x >= y && x >= z ? 0 : y >= z ? 1 : 2;
    for (let vertex = face; vertex < face + 3; vertex++) {
      uvs[vertex * 2] = (axis === 0 ? positions.getY(vertex) : positions.getX(vertex)) / tileSize;
      uvs[vertex * 2 + 1] = (axis === 2 ? positions.getY(vertex) : positions.getZ(vertex)) / tileSize;
    }
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
}

function createToughResinMaterial(): THREE.MeshPhysicalMaterial {
  const size = 64;
  const pixels = new Uint8Array(size * size * 4);
  let seed = 2173;
  for (let index = 0; index < pixels.length; index += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
    const grain = 80 + (seed >>> 25);
    pixels.set([grain, grain, grain, 255], index);
  }
  const bumpMap = new THREE.DataTexture(pixels, size, size);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.magFilter = THREE.LinearFilter;
  bumpMap.minFilter = THREE.LinearMipmapLinearFilter;
  bumpMap.generateMipmaps = true;
  bumpMap.needsUpdate = true;

  const resin = new THREE.MeshPhysicalMaterial({
    color: '#2a2b2c',
    roughness: 0.62,
    metalness: 0,
    clearcoat: 0.1,
    clearcoatRoughness: 0.55,
    bumpMap,
    bumpScale: 0.002,
  });
  resin.addEventListener('dispose', () => bumpMap.dispose());
  return resin;
}

function createStlBadgeMesh(buffer: ArrayBuffer) {
  const geometry = new STLLoader().parse(buffer);
  addStlSurfaceUVs(geometry);
  toCreasedNormals(geometry, THREE.MathUtils.degToRad(38));
  geometry.computeBoundingBox();

  const resin = createToughResinMaterial();
  const bounds = geometry.boundingBox;
  const isStockBadge = bounds &&
    bounds.min.distanceTo(new THREE.Vector3(-5.85, -5.58, -19.88)) < 0.1 &&
    bounds.max.distanceTo(new THREE.Vector3(23.87, 19.62, 18.82)) < 0.1;
  if (!isStockBadge) return new THREE.Mesh(geometry, resin);

  // The stock STL has no material slots. Its camera is centered at Y 6.25, Z 11.4.
  const position = geometry.getAttribute('position');
  const shell: number[] = [];
  const rim: number[] = [];
  const lens: number[] = [];
  for (let face = 0; face < position.count; face += 3) {
    const vertices = [face, face + 1, face + 2];
    const withinCamera = (radius: number, depth: number) => vertices.every((vertex) => {
      const y = position.getY(vertex) - 6.25;
      const z = position.getZ(vertex) - 11.4;
      return position.getX(vertex) <= depth && y * y + z * z <= radius * radius;
    });
    const surface = withinCamera(0.8, -4.99) ? lens : withinCamera(3.02, -4.66) ? rim : shell;
    surface.push(...vertices);
  }

  geometry.setIndex(shell.concat(rim, lens));
  geometry.clearGroups();
  geometry.addGroup(0, shell.length, 0);
  geometry.addGroup(shell.length, rim.length, 1);
  geometry.addGroup(shell.length + rim.length, lens.length, 2);

  const cameraRim = new THREE.MeshStandardMaterial({
    color: '#20252a',
    roughness: 0.38,
    metalness: 0.64,
  });
  const cameraLens = new THREE.MeshPhysicalMaterial({
    color: '#090e14',
    roughness: 0.12,
    metalness: 0,
    ior: 1.48,
    clearcoat: 0.82,
    clearcoatRoughness: 0.13,
    iridescence: 0.15,
    iridescenceIOR: 1.3,
  });
  return new THREE.Mesh(geometry, [resin, cameraRim, cameraLens]);
}

function normalizeObject3D(
  object: THREE.Object3D,
  targetHeight = TARGET_BADGE_HEIGHT
): THREE.Object3D {
  const rotatedGroup = new THREE.Group();
  rotatedGroup.rotation.set(...MODEL_BASE_ROTATION);
  rotatedGroup.add(object);
  rotatedGroup.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(rotatedGroup);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  // Re-center the rotated mesh's bounding box at [0, 0, 0]
  rotatedGroup.position.set(-center.x, -center.y, -center.z);

  const tallestAxis = size.y || Math.max(size.x, size.y, size.z) || 1;
  const scale = targetHeight / tallestAxis;

  const wrapper = new THREE.Group();
  wrapper.add(rotatedGroup);
  wrapper.scale.setScalar(scale);
  return wrapper;
}

async function validateModelResponse(url: string, ext: 'glb' | 'gltf' | 'stl'): Promise<ArrayBuffer | null> {
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return null;

    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (contentType.includes('text/html')) return null;

    const buffer = await res.arrayBuffer();
    if (buffer.byteLength < 12) return null;

    const bytes = new Uint8Array(buffer);
    if (ext === 'glb') {
      if (bytes[0] !== 0x67 || bytes[1] !== 0x6c || bytes[2] !== 0x54 || bytes[3] !== 0x46) {
        return null;
      }
    } else if (ext === 'gltf') {
      const text = new TextDecoder().decode(bytes.slice(0, 256)).trimStart();
      if (!text.startsWith('{')) return null;
    } else if (ext === 'stl') {
      const head = new TextDecoder().decode(bytes.slice(0, 64)).trimStart().toLowerCase();
      if (head.startsWith('<!doctype') || head.startsWith('<html')) return null;
    }

    return buffer;
  } catch {
    return null;
  }
}

function createRoundedBadgeShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

const ProceduralBadge: React.FC = () => {
  const ledMatRef = useRef<THREE.MeshStandardMaterial>(null);

  // Dimensions scaled cleanly from 25.20 x 22.98 x 38.81 mm -> 1.56 x 1.42 x 2.40 units
  const geometries = useMemo(() => {
    const shellShape = createRoundedBadgeShape(1.56, 2.4, 0.24);
    const bodyGeo = new THREE.ExtrudeGeometry(shellShape, {
      depth: 0.78,
      bevelEnabled: true,
      bevelSegments: 6,
      steps: 1,
      bevelSize: 0.06,
      bevelThickness: 0.06,
    });
    bodyGeo.center();
    return { bodyGeo };
  }, []);

  useEffect(() => {
    return () => {
      geometries.bodyGeo.dispose();
    };
  }, [geometries]);

  const acousticDots = useMemo(() => {
    const dots: Array<[number, number]> = [];
    for (let row = -1; row <= 1; row++) {
      for (let col = -3; col <= 3; col++) {
        dots.push([col * 0.095, row * 0.095]);
      }
    }
    return dots;
  }, []);

  useFrame((state) => {
    if (ledMatRef.current) {
      ledMatRef.current.emissiveIntensity = 1.15 + Math.sin(state.clock.elapsedTime * 2.2) * 0.45;
    }
  });

  return (
    <group>
      {/* Matte Formlabs Form 4 Tough 1500 Resin Enclosure */}
      <mesh geometry={geometries.bodyGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#2a2b2c"
          roughness={0.62}
          metalness={0}
          clearcoat={0.1}
          clearcoatRoughness={0.55}
        />
      </mesh>

      {/* Side Seam Line */}
      <mesh>
        <boxGeometry args={[1.685, 2.42, 0.015]} />
        <meshStandardMaterial color="#0b0c0e" roughness={0.85} />
      </mesh>

      {/* Top Lanyard Slot Recess */}
      <mesh position={[0, 1.0, 0.0]}>
        <boxGeometry args={[0.58, 0.11, 0.96]} />
        <meshStandardMaterial color="#0d0e11" roughness={0.75} metalness={0.25} />
      </mesh>

      {/* OV3660 Camera Module */}
      <group position={[0, 0.54, 0.44]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.25, 0.27, 0.08, 48]} />
          <meshStandardMaterial color="#23262d" metalness={0.82} roughness={0.28} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.028]}>
          <cylinderGeometry args={[0.145, 0.145, 0.05, 40]} />
          <meshPhysicalMaterial
            color="#050608"
            roughness={0.05}
            metalness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.045]}>
          <ringGeometry args={[0.145, 0.16, 40]} />
          <meshStandardMaterial color="#3c404a" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* 16 kHz PDM Microphone Acoustic Grille */}
      <group position={[0, -0.05, 0.455]}>
        <mesh>
          <boxGeometry args={[0.82, 0.38, 0.015]} />
          <meshStandardMaterial color="#111317" roughness={0.78} metalness={0.15} />
        </mesh>
        {acousticDots.map(([x, y], idx) => (
          <mesh key={idx} position={[x, y, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.018, 0.018, 0.014, 14]} />
            <meshStandardMaterial color="#060709" roughness={0.95} />
          </mesh>
        ))}
      </group>

      {/* Physical Signal Emerald LED Indicator */}
      <mesh position={[0, -0.78, 0.455]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.032, 0.032, 0.02, 24]} />
        <meshStandardMaterial
          ref={ledMatRef}
          color="#10B981"
          emissive="#10B981"
          emissiveIntensity={1.4}
          roughness={0.2}
        />
      </mesh>

      {/* Rear Machined Clip */}
      <mesh position={[0, 0.06, -0.49]} castShadow>
        <boxGeometry args={[0.48, 1.44, 0.08]} />
        <meshStandardMaterial color="#23262d" metalness={0.78} roughness={0.32} />
      </mesh>

      {/* Bottom USB-C Charge Port */}
      <mesh position={[0, -1.23, 0]}>
        <boxGeometry args={[0.32, 0.05, 0.14]} />
        <meshStandardMaterial color="#2f333b" metalness={0.85} roughness={0.3} />
      </mesh>
    </group>
  );
};

export const BadgeModel: React.FC = () => {
  const [loadedScene, setLoadedScene] = useState<THREE.Object3D | null>(null);
  const loadedSceneRef = useRef<THREE.Object3D | null>(null);

  useEffect(() => {
    let cancelled = false;

    const disposeObject = (obj: THREE.Object3D | null) => {
      if (!obj) return;
      obj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
    };

    const loadBuffer = async (buffer: ArrayBuffer, ext: 'glb' | 'gltf' | 'stl'): Promise<boolean> => {
      try {
        if (ext === 'stl') {
          const mesh = createStlBadgeMesh(buffer);
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          const normalized = normalizeObject3D(mesh, TARGET_BADGE_HEIGHT);
          if (cancelled) {
            disposeObject(normalized);
            return false;
          }
          disposeObject(loadedSceneRef.current);
          loadedSceneRef.current = normalized;
          setLoadedScene(normalized);
          return true;
        }

        const gltfLoader = new GLTFLoader();
        const gltf = await gltfLoader.parseAsync(buffer, '/models/');
        const normalized = normalizeObject3D(gltf.scene, TARGET_BADGE_HEIGHT);
        if (cancelled) {
          disposeObject(normalized);
          return false;
        }
        disposeObject(loadedSceneRef.current);
        loadedSceneRef.current = normalized;
        setLoadedScene(normalized);
        return true;
      } catch {
        return false;
      }
    };

    const run = async () => {
      for (const candidate of CANDIDATE_URLS) {
        const buf = await validateModelResponse(candidate.url, candidate.ext);
        if (cancelled) return;
        if (buf) {
          const ok = await loadBuffer(buf, candidate.ext);
          if (ok) return;
        }
      }

      if (!cancelled) {
        disposeObject(loadedSceneRef.current);
        loadedSceneRef.current = null;
        setLoadedScene(null);
      }
    };

    void run();

    return () => {
      cancelled = true;
      disposeObject(loadedSceneRef.current);
    };
  }, []);

  return (
    <group name="badge-normalization-group">
      {loadedScene ? (
        <primitive object={loadedScene} />
      ) : (
        <group scale={TARGET_BADGE_HEIGHT / 2.4}>
          <ProceduralBadge />
        </group>
      )}
    </group>
  );
};
