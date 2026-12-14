import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function detectSoftwareWebGL(): { supported: boolean; isSoftware: boolean } {
  if (typeof window === 'undefined') return { supported: false, isSoftware: true };
  try {
    const testCanvas = document.createElement('canvas');
    const gl =
      (testCanvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (testCanvas.getContext('webgl') as WebGLRenderingContext | null);
    if (!gl) return { supported: false, isSoftware: true };

    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = debugInfo
      ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '')
      : String(gl.getParameter(gl.RENDERER) || '');

    const isSoftware = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(renderer);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return { supported: true, isSoftware };
  } catch {
    return { supported: false, isSoftware: true };
  }
}

interface EnvironmentRigProps {
  isSoftwareGl: boolean;
}

const EnvironmentRig: React.FC<EnvironmentRigProps> = ({ isSoftwareGl }) => {
  const { gl, scene } = useThree();

  useEffect(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.15;
    gl.outputColorSpace = THREE.SRGBColorSpace;

    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    const renderTarget = pmrem.fromScene(roomEnv, isSoftwareGl ? 0.06 : 0.035);
    scene.environment = renderTarget.texture;
    scene.environmentIntensity = 0.9;

    return () => {
      scene.environment = null;
      renderTarget.dispose();
      roomEnv.dispose();
      pmrem.dispose();
    };
  }, [gl, scene, isSoftwareGl]);

  return null;
};

interface SculptureProps {
  isSoftwareGl: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

const tempDummy = new THREE.Object3D();

const CobaltAnimaticSculpture: React.FC<SculptureProps> = ({
  isSoftwareGl,
  pointerRef,
  scrollProgressRef,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const shardsGroupRef = useRef<THREE.Group>(null);
  const instancedRef = useRef<THREE.InstancedMesh>(null);

  const nodeCount = isSoftwareGl ? 64 : 120;

  // Deterministic particle orbit attributes
  const nodeSeeds = useMemo(() => {
    const items: Array<{
      radius: number;
      angle: number;
      speed: number;
      yAmp: number;
      phase: number;
      scale: number;
    }> = [];
    for (let i = 0; i < nodeCount; i++) {
      const t = i / nodeCount;
      items.push({
        radius: 2.35 + ((i * 7) % 13) * 0.14,
        angle: t * Math.PI * 2 * 3,
        speed: 0.18 + (i % 5) * 0.04,
        yAmp: ((i % 9) - 4) * 0.22,
        phase: i * 0.65,
        scale: 0.032 + (i % 4) * 0.012,
      });
    }
    return items;
  }, [nodeCount]);

  // Pre-build geometries & materials cleanly
  const geometries = useMemo(() => {
    const core = new THREE.IcosahedronGeometry(1.05, 1);
    const cage = new THREE.IcosahedronGeometry(1.36, 1);
    const ringOuter = new THREE.TorusGeometry(2.15, 0.045, 20, 96);
    const ringInner = new THREE.TorusGeometry(1.74, 0.032, 16, 80);
    const shard = new THREE.OctahedronGeometry(0.24, 0);
    const satellite = new THREE.OctahedronGeometry(1, 0);
    return { core, cage, ringOuter, ringInner, shard, satellite };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  useEffect(() => {
    if (!instancedRef.current) return;
    for (let i = 0; i < nodeCount; i++) {
      const seed = nodeSeeds[i];
      tempDummy.position.set(
        Math.cos(seed.angle) * seed.radius,
        Math.sin(seed.phase) * seed.yAmp,
        Math.sin(seed.angle) * seed.radius
      );
      tempDummy.scale.setScalar(seed.scale);
      tempDummy.updateMatrix();
      instancedRef.current.setMatrixAt(i, tempDummy.matrix);
    }
    instancedRef.current.instanceMatrix.needsUpdate = true;
    instancedRef.current.computeBoundingSphere();
  }, [nodeCount, nodeSeeds]);

  const shardPositions = useMemo(
    () => [
      { pos: [1.55, 0.72, 0.55] as [number, number, number], rot: [0.4, 0.8, 0.2] as [number, number, number] },
      { pos: [-1.52, -0.68, 0.62] as [number, number, number], rot: [0.9, 0.3, 0.6] as [number, number, number] },
      { pos: [0.45, -1.48, -0.78] as [number, number, number], rot: [0.2, 1.1, 0.5] as [number, number, number] },
      { pos: [-0.62, 1.46, -0.72] as [number, number, number], rot: [1.1, 0.5, 0.3] as [number, number, number] },
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const scrollP = scrollProgressRef.current;

    if (rootRef.current) {
      const targetRotY = pointerRef.current.x * 0.38 + scrollP * Math.PI * 0.65;
      const targetRotX = -pointerRef.current.y * 0.24 + scrollP * 0.25;
      rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, targetRotY, 4.5, dt);
      rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, targetRotX, 4.5, dt);
      rootRef.current.position.y = Math.sin(t * 0.9) * 0.1;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.28;
      coreRef.current.rotation.z = Math.sin(t * 0.5) * 0.18;
    }

    if (cageRef.current) {
      cageRef.current.rotation.y -= dt * 0.16;
      cageRef.current.rotation.x += dt * 0.11;
    }

    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.z += dt * 0.22;
      ringOuterRef.current.rotation.x = Math.PI * 0.36 + Math.sin(t * 0.4) * 0.14;
    }

    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.z -= dt * 0.32;
      ringInnerRef.current.rotation.y = Math.PI * 0.28 + Math.cos(t * 0.45) * 0.16;
    }

    if (shardsGroupRef.current) {
      shardsGroupRef.current.rotation.y = t * 0.22;
      shardsGroupRef.current.children.forEach((child, idx) => {
        child.rotation.x += dt * (0.45 + idx * 0.12);
        child.rotation.y += dt * 0.35;
      });
    }

    if (instancedRef.current) {
      for (let i = 0; i < nodeCount; i++) {
        const s = nodeSeeds[i];
        const angle = s.angle + t * s.speed;
        const y = Math.sin(t * 0.8 + s.phase) * s.yAmp;
        tempDummy.position.set(
          Math.cos(angle) * s.radius,
          y,
          Math.sin(angle) * s.radius
        );
        tempDummy.rotation.set(t * 0.5 + i, t * 0.3, 0);
        tempDummy.scale.setScalar(s.scale * (0.85 + 0.25 * Math.sin(t * 1.8 + s.phase)));
        tempDummy.updateMatrix();
        instancedRef.current.setMatrixAt(i, tempDummy.matrix);
      }
      instancedRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rootRef} scale={1.08}>
      {/* 1. Primary Faceted Cobalt Core */}
      <mesh ref={coreRef} geometry={geometries.core}>
        <meshPhysicalMaterial
          color="#123B8A"
          emissive="#003E7E"
          emissiveIntensity={0.45}
          metalness={0.62}
          roughness={0.22}
          clearcoat={0.95}
          clearcoatRoughness={0.14}
          flatShading
        />
      </mesh>

      {/* 2. Glowing Cyan Wire Lattice Cage */}
      <mesh ref={cageRef} geometry={geometries.cage}>
        <meshStandardMaterial
          color="#00A8FF"
          emissive="#00A8FF"
          emissiveIntensity={0.7}
          wireframe
          transparent
          opacity={0.48}
        />
      </mesh>

      {/* 3. Outer Machined Metallic Gimbal Ring */}
      <mesh ref={ringOuterRef} geometry={geometries.ringOuter}>
        <meshStandardMaterial
          color="#183A7A"
          metalness={0.92}
          roughness={0.18}
          emissive="#00A8FF"
          emissiveIntensity={0.18}
        />
      </mesh>

      {/* 4. Inner Precision Cyan Ring */}
      <mesh ref={ringInnerRef} geometry={geometries.ringInner}>
        <meshStandardMaterial
          color="#00A8FF"
          emissive="#00A8FF"
          emissiveIntensity={0.75}
          metalness={0.55}
          roughness={0.22}
        />
      </mesh>

      {/* 5. Four Orbiting Optical Glass Prism Shards */}
      <group ref={shardsGroupRef}>
        {shardPositions.map((shard, index) => (
          <mesh
            key={index}
            geometry={geometries.shard}
            position={shard.pos}
            rotation={shard.rot}
          >
            {isSoftwareGl ? (
              <meshPhysicalMaterial
                color="#4FD1FF"
                emissive="#0066AA"
                emissiveIntensity={0.3}
                roughness={0.12}
                metalness={0.25}
                transparent
                opacity={0.78}
                clearcoat={1}
              />
            ) : (
              <meshPhysicalMaterial
                color="#7DE0FF"
                roughness={0.08}
                metalness={0.08}
                transmission={0.82}
                thickness={0.55}
                ior={1.48}
                clearcoat={1}
              />
            )}
          </mesh>
        ))}
      </group>

      {/* 6. Instanced Orbital Data Nodes */}
      <instancedMesh ref={instancedRef} args={[geometries.satellite, undefined, nodeCount]}>
        <meshStandardMaterial
          color="#00A8FF"
          emissive="#00A8FF"
          emissiveIntensity={1.15}
          roughness={0.25}
          metalness={0.35}
        />
      </instancedMesh>
    </group>
  );
};

interface HeroScene3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

export const HeroScene3D: React.FC<HeroScene3DProps> = ({ scrollProgressRef }) => {
  const [{ supported, isSoftware }] = useState(() => detectSoftwareWebGL());
  const [contextLost, setContextLost] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  };

  const handlePointerLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  if (!supported || contextLost) {
    return (
      <div className="relative w-full h-[360px] sm:h-[440px] lg:h-[540px] flex items-center justify-center rounded-3xl border border-[#00A8FF]/25 bg-[#101D35]/70 overflow-hidden">
        <div className="relative flex items-center justify-center">
          <div className="w-56 h-56 rounded-full border-2 border-[#00A8FF]/40 flex items-center justify-center animate-[spin_18s_linear_infinite]">
            <div className="w-40 h-40 rounded-full border border-[#123B8A] bg-[#123B8A]/35 flex items-center justify-center shadow-[0_0_60px_rgba(0,168,255,0.3)]">
              <div className="w-20 h-20 rotate-45 rounded-xl bg-gradient-to-br from-[#00A8FF] to-[#123B8A] opacity-90" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-[360px] sm:h-[450px] lg:h-[560px] select-none"
      aria-label="Interactive 3D Cobalt Geometric Sculpture"
    >
      {/* Subtle radial glow behind canvas (not on top) */}
      <div
        className="pointer-events-none absolute inset-10 rounded-full bg-[radial-gradient(circle,rgba(0,168,255,0.22)_0%,rgba(18,59,138,0.16)_45%,transparent_72%)]"
        aria-hidden="true"
      />

      <Canvas
        dpr={isSoftware ? 1 : [1, 2]}
        camera={{ position: [0, 0.25, 6.2], fov: 42, near: 0.1, far: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const onLost = (event: Event) => {
            event.preventDefault();
            setContextLost(true);
          };
          const onRestored = () => {
            setContextLost(false);
          };
          canvas.addEventListener('webglcontextlost', onLost, false);
          canvas.addEventListener('webglcontextrestored', onRestored, false);
        }}
      >
        <EnvironmentRig isSoftwareGl={isSoftware} />

        {/* 3-Point Studio + Hemisphere Lighting */}
        <hemisphereLight args={['#8FD8FF', '#050B1A', 0.65]} />
        <directionalLight position={[4.5, 5.5, 5]} intensity={1.9} color="#FFFFFF" />
        <directionalLight position={[-5, -2.5, -3]} intensity={0.95} color="#00A8FF" />
        <pointLight position={[0, 2.8, 2.6]} intensity={2.2} distance={10} color="#00A8FF" />

        <CobaltAnimaticSculpture
          isSoftwareGl={isSoftware}
          pointerRef={pointerRef}
          scrollProgressRef={scrollProgressRef}
        />
      </Canvas>
    </div>
  );
};
