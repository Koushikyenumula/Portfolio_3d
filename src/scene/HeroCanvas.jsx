import { Component, useEffect, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import BackgroundGrid from './BackgroundGrid';
import ObsidianMesh from './ObsidianMesh';
import { CAMERA_CONFIG, SCENE_PALETTE } from './sceneConstants';
import styles from './HeroCanvas.module.css';

class SceneErrorBoundary extends Component {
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

function DemandPulseController({ isActive, prefersReducedMotion }) {
  const { invalidate } = useThree();

  useEffect(() => {
    invalidate();
  }, [invalidate]);

  useEffect(() => {
    if (!isActive || prefersReducedMotion) {
      return undefined;
    }

    const tickId = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        invalidate();
      }
    }, 33);

    return () => window.clearInterval(tickId);
  }, [isActive, prefersReducedMotion, invalidate]);

  return null;
}

function ContextLossWatcher({ onContextLost }) {
  const { gl } = useThree();

  useEffect(() => {
    const domElement = gl.domElement;
    if (!domElement) {
      return undefined;
    }

    const handleContextLost = (event) => {
      event.preventDefault();
      onContextLost?.();
    };

    domElement.addEventListener('webglcontextlost', handleContextLost, false);
    return () => {
      domElement.removeEventListener('webglcontextlost', handleContextLost, false);
    };
  }, [gl, onContextLost]);

  return null;
}

export default function HeroCanvas({ prefersReducedMotion = false, onFallback, fallback = null }) {
  const containerRef = useRef(null);
  const labelPortalRef = useRef(null);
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
    <SceneErrorBoundary
      onError={() => {
        setContextLost(true);
        onFallback?.();
      }}
      fallback={fallback}
    >
      <div
        ref={containerRef}
        className={styles.canvasShell}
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
          camera={{
            position: CAMERA_CONFIG.position,
            fov: CAMERA_CONFIG.fov,
            near: CAMERA_CONFIG.near,
            far: CAMERA_CONFIG.far,
          }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
          }}
          onCreated={({ camera, gl }) => {
            camera.lookAt(...CAMERA_CONFIG.target);
            gl.setClearColor(SCENE_PALETTE.bgObsidian, 1);
          }}
        >
          <color attach="background" args={[SCENE_PALETTE.bgObsidian]} />
          <ambientLight intensity={0.55} color={SCENE_PALETTE.inkPrimary} />
          <directionalLight position={[5, 8, 5]} intensity={1.55} color={SCENE_PALETTE.inkPrimary} />
          <directionalLight position={[-6, 4, -5]} intensity={1.45} color={SCENE_PALETTE.accentIce} />
          <directionalLight position={[0, 6, -6]} intensity={0.5} color={SCENE_PALETTE.accentIce} />

          <DemandPulseController isActive={isInView} prefersReducedMotion={prefersReducedMotion} />
          <ContextLossWatcher
            onContextLost={() => {
              setContextLost(true);
              onFallback?.();
            }}
          />

          <BackgroundGrid />
          <ObsidianMesh
            pointerRef={pointerRef}
            prefersReducedMotion={prefersReducedMotion}
            labelPortalRef={labelPortalRef}
          />
        </Canvas>
        <div ref={labelPortalRef} className={styles.labelLayer} />
      </div>
    </SceneErrorBoundary>
  );
}
