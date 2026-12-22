import { Component, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { SCENE_PALETTE } from './sceneConstants';
import styles from './CaseStudyEmblemCanvas.module.css';

class EmblemErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

function EmblemDemandDriver({ isInView, prefersReducedMotion }) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [invalidate]);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) {
      return undefined;
    }

    const tick = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        invalidate();
      }
    }, 33);

    return () => window.clearInterval(tick);
  }, [isInView, prefersReducedMotion, invalidate]);

  return null;
}

function EmblemContextWatcher({ onContextLost }) {
  const { gl } = useThree();

  useEffect(() => {
    const domElement = gl.domElement;
    if (!domElement) {
      return undefined;
    }

    const handleLost = (event) => {
      event.preventDefault();
      onContextLost?.();
    };

    domElement.addEventListener('webglcontextlost', handleLost, false);
    return () => domElement.removeEventListener('webglcontextlost', handleLost, false);
  }, [gl, onContextLost]);

  return null;
}

function VelloxLoop3D({ pointerRef, prefersReducedMotion }) {
  const groupRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);

  const outerGeo = useMemo(() => new THREE.TorusGeometry(0.95, 0.022, 12, 48), []);
  const innerGeo = useMemo(() => new THREE.TorusGeometry(0.62, 0.018, 12, 40), []);
  const coreGeo = useMemo(() => new THREE.OctahedronGeometry(0.2, 0), []);
  const dotGeo = useMemo(() => new THREE.SphereGeometry(0.055, 10, 10), []);

  const outerMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: SCENE_PALETTE.accentIce }),
    [],
  );
  const innerMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: SCENE_PALETTE.inkPrimary,
        transparent: true,
        opacity: 0.72,
      }),
    [],
  );
  const coreMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: SCENE_PALETTE.surfaceObsidian,
        roughness: 0.55,
        metalness: 0.25,
      }),
    [],
  );
  const dotMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: SCENE_PALETTE.statusLive }),
    [],
  );

  useEffect(
    () => () => {
      outerGeo.dispose();
      innerGeo.dispose();
      coreGeo.dispose();
      dotGeo.dispose();
      outerMat.dispose();
      innerMat.dispose();
      coreMat.dispose();
      dotMat.dispose();
    },
    [outerGeo, innerGeo, coreGeo, dotGeo, outerMat, innerMat, coreMat, dotMat],
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (!prefersReducedMotion) {
      if (outerRingRef.current) {
        outerRingRef.current.rotation.z += dt * 0.42;
      }
      if (innerRingRef.current) {
        innerRingRef.current.rotation.z -= dt * 0.58;
      }
    }

    if (groupRef.current && pointerRef?.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointerRef.current.x * 0.28,
        0.1,
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointerRef.current.y * 0.2,
        0.1,
      );
    }
  });

  return (
    <group ref={groupRef}>
      <group ref={outerRingRef} rotation={[0.55, 0.25, 0]}>
        <mesh geometry={outerGeo} material={outerMat} />
      </group>
      <group ref={innerRingRef} rotation={[-0.45, -0.35, 0]}>
        <mesh geometry={innerGeo} material={innerMat} />
      </group>
      <mesh geometry={coreGeo} material={coreMat} />
      <mesh geometry={dotGeo} material={dotMat} position={[0, 0, 0.24]} />
    </group>
  );
}

function PortfolioSlab3D({ pointerRef, prefersReducedMotion }) {
  const groupRef = useRef(null);
  const topSlabRef = useRef(null);
  const clockRef = useRef(0);

  const slabGeo = useMemo(() => new RoundedBoxGeometry(1.5, 0.12, 1.15, 2, 0.03), []);
  const edgesGeo = useMemo(() => new THREE.EdgesGeometry(slabGeo, 20), [slabGeo]);
  const slabMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: SCENE_PALETTE.surfaceObsidian,
        roughness: 0.62,
        metalness: 0.22,
      }),
    [],
  );
  const activeEdgeMat = useMemo(
    () => new THREE.LineBasicMaterial({ color: SCENE_PALETTE.accentIce }),
    [],
  );
  const mutedEdgeMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: SCENE_PALETTE.borderHairline,
      }),
    [],
  );

  useEffect(
    () => () => {
      slabGeo.dispose();
      edgesGeo.dispose();
      slabMat.dispose();
      activeEdgeMat.dispose();
      mutedEdgeMat.dispose();
    },
    [slabGeo, edgesGeo, slabMat, activeEdgeMat, mutedEdgeMat],
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (!prefersReducedMotion && topSlabRef.current) {
      clockRef.current += dt;
      topSlabRef.current.position.y = 0.56 + Math.sin(clockRef.current * 1.4) * 0.035;
    }

    if (groupRef.current && pointerRef?.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        0.58 + pointerRef.current.x * 0.22,
        0.1,
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.42 - pointerRef.current.y * 0.14,
        0.1,
      );
    }
  });

  return (
    <group ref={groupRef} rotation={[0.42, 0.58, 0]}>
      {[-0.46, -0.12, 0.22].map((yPos, idx) => (
        <group key={yPos} position={[0, yPos, 0]}>
          <mesh geometry={slabGeo} material={slabMat} />
          <lineSegments
            geometry={edgesGeo}
            material={idx === 2 ? activeEdgeMat : mutedEdgeMat}
          />
        </group>
      ))}
      <group ref={topSlabRef} position={[0, 0.56, 0]}>
        <mesh geometry={slabGeo} material={slabMat} />
        <lineSegments geometry={edgesGeo} material={activeEdgeMat} />
      </group>
    </group>
  );
}

export default function CaseStudyEmblemCanvas({
  emblem,
  prefersReducedMotion = false,
  onFallback,
  fallback = null,
}) {
  const containerRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [isInView, setIsInView] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (contextLost) {
    return fallback;
  }

  return (
    <EmblemErrorBoundary
      onError={() => {
        setContextLost(true);
        onFallback?.();
      }}
      fallback={fallback}
    >
      <div
        ref={containerRef}
        className={styles.stageCanvasWrap}
        aria-hidden="true"
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            pointerRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
            pointerRef.current.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
          }
        }}
        onPointerLeave={() => {
          pointerRef.current.x = 0;
          pointerRef.current.y = 0;
        }}
      >
        <Canvas
          dpr={[1, 1.5]}
          frameloop="demand"
          camera={{ position: [0, 0.15, 3.6], fov: 34, near: 0.1, far: 20 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            gl.setClearColor(SCENE_PALETTE.bgObsidian, 1);
          }}
        >
          <color attach="background" args={[SCENE_PALETTE.bgObsidian]} />
          <ambientLight intensity={0.7} color={SCENE_PALETTE.inkPrimary} />
          <directionalLight position={[4, 6, 4]} intensity={1.1} color={SCENE_PALETTE.inkPrimary} />
          <directionalLight position={[-4, 2, -3]} intensity={0.6} color={SCENE_PALETTE.accentIce} />

          <EmblemDemandDriver isInView={isInView} prefersReducedMotion={prefersReducedMotion} />
          <EmblemContextWatcher
            onContextLost={() => {
              setContextLost(true);
              onFallback?.();
            }}
          />

          {emblem === 'vellox-loop' ? (
            <VelloxLoop3D pointerRef={pointerRef} prefersReducedMotion={prefersReducedMotion} />
          ) : (
            <PortfolioSlab3D pointerRef={pointerRef} prefersReducedMotion={prefersReducedMotion} />
          )}
        </Canvas>
      </div>
    </EmblemErrorBoundary>
  );
}
