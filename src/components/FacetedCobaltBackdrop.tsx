import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function detectWebGL(): { supported: boolean; isSoftware: boolean } {
  if (typeof window === 'undefined') return { supported: false, isSoftware: true };
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);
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

interface FacetedWallProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

const FacetedCobaltMesh: React.FC<FacetedWallProps> = ({ pointerRef }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(26, 16, 14, 9);
    const pos = geo.attributes.position;
    // Deterministic crisp geometric poly-facet relief matching the reference backdrop
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const pseudoRand = Math.sin(x * 1.37 + y * 2.13) * Math.cos(x * 0.71 - y * 1.49);
      const z = pseudoRand * 0.95;
      const offsetX = Math.sin(y * 1.7 + i) * 0.35;
      const offsetY = Math.cos(x * 1.4 + i) * 0.3;
      pos.setXYZ(i, x + offsetX, y + offsetY, z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      const targetRotY = pointerRef.current.x * 0.045;
      const targetRotX = -pointerRef.current.y * 0.035;
      meshRef.current.rotation.y = THREE.MathUtils.damp(meshRef.current.rotation.y, targetRotY, 3, dt);
      meshRef.current.rotation.x = THREE.MathUtils.damp(meshRef.current.rotation.x, targetRotX, 3, dt);
    }
    if (lightRef.current) {
      const lx = pointerRef.current.x * 4.5 + Math.sin(t * 0.35) * 1.2;
      const ly = pointerRef.current.y * 2.8 + Math.cos(t * 0.3) * 0.8;
      lightRef.current.position.x = THREE.MathUtils.damp(lightRef.current.position.x, lx, 3.5, dt);
      lightRef.current.position.y = THREE.MathUtils.damp(lightRef.current.position.y, ly, 3.5, dt);
    }
  });

  return (
    <>
      <ambientLight intensity={0.7} color="#0E5CC9" />
      <directionalLight position={[-6, 5, 6]} intensity={1.8} color="#2889F0" />
      <directionalLight position={[6, -5, 4]} intensity={1.1} color="#042B6E" />
      <pointLight ref={lightRef} position={[0, 0, 5.5]} intensity={3.2} distance={22} color="#3AA0FF" />

      <mesh ref={meshRef} geometry={geometry} position={[0, 0, -2]}>
        <meshStandardMaterial
          color="#0B57BD"
          roughness={0.42}
          metalness={0.22}
          flatShading
        />
      </mesh>
    </>
  );
};

interface FacetedCobaltBackdropProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

export const FacetedCobaltBackdrop: React.FC<FacetedCobaltBackdropProps> = ({ pointerRef }) => {
  const [{ supported, isSoftware }] = useState(() => detectWebGL());
  const [contextLost, setContextLost] = useState(false);

  // High-craft deterministic SVG geometric poly-facets fallback (and base layer)
  const fallbackSvg = (
    <svg
      className="absolute inset-0 w-full h-full object-cover"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bgBase" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#043A8A" />
          <stop offset="50%" stopColor="#0C5CC4" />
          <stop offset="100%" stopColor="#032C6D" />
        </linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#bgBase)" />
      <polygon points="0,0 320,0 180,260 0,190" fill="#0B5BC2" opacity="0.85" />
      <polygon points="320,0 690,0 520,210 180,260" fill="#0E65D0" opacity="0.9" />
      <polygon points="690,0 1100,0 880,280 520,210" fill="#0848A3" opacity="0.85" />
      <polygon points="1100,0 1440,0 1440,310 880,280" fill="#0A54B8" opacity="0.9" />
      <polygon points="0,190 180,260 120,560 0,480" fill="#063F91" opacity="0.9" />
      <polygon points="180,260 520,210 460,540 120,560" fill="#136FD9" opacity="0.85" />
      <polygon points="520,210 880,280 780,590 460,540" fill="#0F63CA" opacity="0.9" />
      <polygon points="880,280 1440,310 1260,610 780,590" fill="#0A50B2" opacity="0.88" />
      <polygon points="1440,310 1440,700 1260,610" fill="#053884" opacity="0.92" />
      <polygon points="0,480 120,560 280,900 0,900" fill="#043075" opacity="0.95" />
      <polygon points="120,560 460,540 580,900 280,900" fill="#094DAC" opacity="0.9" />
      <polygon points="460,540 780,590 960,900 580,900" fill="#126AD2" opacity="0.86" />
      <polygon points="780,590 1260,610 1220,900 960,900" fill="#0B53B5" opacity="0.92" />
      <polygon points="1260,610 1440,700 1440,900 1220,900" fill="#042E70" opacity="0.96" />
    </svg>
  );

  if (!supported || isSoftware || contextLost) {
    return (
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {fallbackSvg}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#043275]">
      {fallbackSvg}
      <Canvas
        dpr={isSoftware ? 1 : [1, 1.5]}
        camera={{ position: [0, 0, 8], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const onLost = (e: Event) => {
            e.preventDefault();
            setContextLost(true);
          };
          const onRestored = () => setContextLost(false);
          canvas.addEventListener('webglcontextlost', onLost, false);
          canvas.addEventListener('webglcontextrestored', onRestored, false);
        }}
      >
        <FacetedCobaltMesh pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
};
