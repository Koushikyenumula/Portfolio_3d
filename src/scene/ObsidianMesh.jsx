import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Html } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { usePortfolioStore } from '../store/usePortfolioStore';
import {
  CAMERA_CONFIG,
  HOVER_LIFT,
  PROJECT_LAYER_MAP,
  SCENE_PALETTE,
  SLAB_DIMENSIONS,
  SLAB_SPECS,
  TUBE_ROUTES,
} from './sceneConstants';

const TOP_SURFACE_Y = SLAB_DIMENSIONS.height / 2;

function useMicroArchitectureAssets() {
  return useMemo(() => {
    // 01 Client UI: browser header strip + 2 UI panel outlines
    const headerGeo = new THREE.BoxGeometry(2.45, 0.045, 0.24);
    const panelLeftGeo = new THREE.BoxGeometry(1.06, 0.03, 1.24);
    const panelRightGeo = new THREE.BoxGeometry(1.22, 0.03, 1.24);
    const panelLeftEdges = new THREE.EdgesGeometry(panelLeftGeo, 20);
    const panelRightEdges = new THREE.EdgesGeometry(panelRightGeo, 20);

    // 02 API & Routing: 3 small node cubes + central gateway tile + hairline route lines
    const gatewayTileGeo = new THREE.BoxGeometry(0.62, 0.065, 0.62);
    const gatewayTileEdges = new THREE.EdgesGeometry(gatewayTileGeo, 20);
    const apiNodeGeo = new THREE.BoxGeometry(0.24, 0.085, 0.24);
    const apiNodeEdges = new THREE.EdgesGeometry(apiNodeGeo, 20);
    const routeY = TOP_SURFACE_Y + 0.025;
    const apiRoutesGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-0.98, routeY, 0.56),
      new THREE.Vector3(0, routeY, 0),
      new THREE.Vector3(0.98, routeY, 0.48),
      new THREE.Vector3(0, routeY, 0),
      new THREE.Vector3(-0.88, routeY, -0.62),
      new THREE.Vector3(0, routeY, 0),
    ]);

    // 03 Backend Services: 3 raised modular service blocks
    const serviceBlockGeo = new THREE.BoxGeometry(0.68, 0.13, 1.44);
    const serviceBlockEdges = new THREE.EdgesGeometry(serviceBlockGeo, 20);

    // 04 Data, DevOps & QA: compact DB cylinder + raised 2x2 verification matrix
    const dbCylinderGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.22, 18);
    const dbCylinderEdges = new THREE.EdgesGeometry(dbCylinderGeo, 24);
    const matrixCellGeo = new THREE.BoxGeometry(0.4, 0.07, 0.4);
    const matrixCellEdges = new THREE.EdgesGeometry(matrixCellGeo, 20);

    const microFillMat = new THREE.MeshStandardMaterial({
      color: '#222821',
      roughness: 0.38,
      metalness: 0.25,
    });
    const microAccentMat = new THREE.MeshStandardMaterial({
      color: '#2A3229',
      roughness: 0.32,
      metalness: 0.3,
    });
    const microEdgeMat = new THREE.LineBasicMaterial({
      color: SCENE_PALETTE.accentIce,
      transparent: true,
      opacity: 0.72,
    });
    const qaEdgeMat = new THREE.LineBasicMaterial({
      color: SCENE_PALETTE.statusLive,
      transparent: true,
      opacity: 0.78,
    });

    return {
      headerGeo,
      panelLeftGeo,
      panelRightGeo,
      panelLeftEdges,
      panelRightEdges,
      gatewayTileGeo,
      gatewayTileEdges,
      apiNodeGeo,
      apiNodeEdges,
      apiRoutesGeo,
      serviceBlockGeo,
      serviceBlockEdges,
      dbCylinderGeo,
      dbCylinderEdges,
      matrixCellGeo,
      matrixCellEdges,
      microFillMat,
      microAccentMat,
      microEdgeMat,
      qaEdgeMat,
      dispose() {
        headerGeo.dispose();
        panelLeftGeo.dispose();
        panelRightGeo.dispose();
        panelLeftEdges.dispose();
        panelRightEdges.dispose();
        gatewayTileGeo.dispose();
        gatewayTileEdges.dispose();
        apiNodeGeo.dispose();
        apiNodeEdges.dispose();
        apiRoutesGeo.dispose();
        serviceBlockGeo.dispose();
        serviceBlockEdges.dispose();
        dbCylinderGeo.dispose();
        dbCylinderEdges.dispose();
        matrixCellGeo.dispose();
        matrixCellEdges.dispose();
        microFillMat.dispose();
        microAccentMat.dispose();
        microEdgeMat.dispose();
        qaEdgeMat.dispose();
      },
    };
  }, []);
}

export default function ObsidianMesh({ pointerRef, prefersReducedMotion, labelPortalRef }) {
  const { camera, size, invalidate } = useThree();
  const isNarrowCanvas = size.width < 460;

  useEffect(() => {
    const targetFov = isNarrowCanvas ? 42 : CAMERA_CONFIG.fov;
    if (camera.fov !== targetFov) {
      camera.fov = targetFov;
      camera.updateProjectionMatrix();
      invalidate();
    }
  }, [camera, isNarrowCanvas, invalidate]);

  const activeLayerId = usePortfolioStore((state) => state.activeLayerId);
  const hoveredProjectId = usePortfolioStore((state) => state.hoveredProjectId);

  const slabGroupRefs = useRef([]);
  const slabMeshMaterialRefs = useRef([]);
  const edgeMaterialRefs = useRef([]);
  const pulseMeshRefs = useRef([]);
  const pulseMatRefs = useRef([]);
  const pulseProgressRef = useRef(TUBE_ROUTES.map((route) => route.phase));
  const localHoverIdRef = useRef(null);

  const slabGeometry = useMemo(
    () =>
      new RoundedBoxGeometry(
        SLAB_DIMENSIONS.width,
        SLAB_DIMENSIONS.height,
        SLAB_DIMENSIONS.depth,
        SLAB_DIMENSIONS.smoothness,
        SLAB_DIMENSIONS.radius,
      ),
    [],
  );

  const edgesGeometry = useMemo(() => new THREE.EdgesGeometry(slabGeometry, 18), [slabGeometry]);
  const pulseGeometry = useMemo(() => new THREE.SphereGeometry(0.052, 10, 10), []);
  const microAssets = useMicroArchitectureAssets();

  const tubeAssets = useMemo(
    () =>
      TUBE_ROUTES.map((route) => {
        const curve = new THREE.CatmullRomCurve3(
          route.points.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
        );
        const geometry = new THREE.TubeGeometry(curve, 28, 0.015, 6, false);
        const material = new THREE.MeshBasicMaterial({
          color: route.velloxPath ? SCENE_PALETTE.accentDimEdge : SCENE_PALETTE.accentDimEdge,
          transparent: true,
          opacity: route.velloxPath ? 0.5 : 0.4,
        });
        return {
          ...route,
          curve,
          geometry,
          material,
        };
      }),
    [],
  );

  const colorActiveSlab = useMemo(() => new THREE.Color(SCENE_PALETTE.surfaceActive), []);
  const colorIdleSlab = useMemo(() => new THREE.Color(SCENE_PALETTE.surfaceObsidian), []);
  const colorIce = useMemo(() => new THREE.Color(SCENE_PALETTE.accentIce), []);
  const colorDimEdge = useMemo(() => new THREE.Color(SCENE_PALETTE.accentDimEdge), []);

  useEffect(() => {
    const unsubscribe = usePortfolioStore.subscribe(() => {
      invalidate();
    });
    return unsubscribe;
  }, [invalidate]);

  useEffect(
    () => () => {
      document.body.style.cursor = 'auto';
      slabGeometry.dispose();
      edgesGeometry.dispose();
      pulseGeometry.dispose();
      microAssets.dispose();
      tubeAssets.forEach((asset) => {
        asset.geometry.dispose();
        asset.material.dispose();
      });
    },
    [slabGeometry, edgesGeometry, pulseGeometry, microAssets, tubeAssets],
  );

  useFrame((_, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const { activeLayerId: storeLayer, hoveredProjectId: storeProject } =
      usePortfolioStore.getState();

    const projectHighlightIds = storeProject ? PROJECT_LAYER_MAP[storeProject] ?? [] : [];
    const hasFilter =
      Boolean(storeLayer) || projectHighlightIds.length > 0 || Boolean(localHoverIdRef.current);

    if (!prefersReducedMotion && pointerRef?.current) {
      const targetX = CAMERA_CONFIG.position[0] + pointerRef.current.x * 0.28;
      const targetY = CAMERA_CONFIG.position[1] + pointerRef.current.y * 0.18;
      const targetZ = CAMERA_CONFIG.position[2] - pointerRef.current.x * 0.22;

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.08);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.08);
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.08);
      camera.lookAt(...CAMERA_CONFIG.target);
    }

    SLAB_SPECS.forEach((spec, idx) => {
      const group = slabGroupRefs.current[idx];
      const slabMat = slabMeshMaterialRefs.current[idx];
      const edgeMat = edgeMaterialRefs.current[idx];

      if (!group || !slabMat || !edgeMat) {
        return;
      }

      const isSelected = storeLayer === spec.id;
      const isHovered = localHoverIdRef.current === spec.id;
      const isProjectMatch = projectHighlightIds.includes(spec.id);
      const isHighlighted = isSelected || isHovered || isProjectMatch;

      const targetY = spec.yBase + (isHighlighted ? HOVER_LIFT : 0);
      group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, 0.16);

      const targetSlabOpacity = isHighlighted ? 0.95 : hasFilter ? 0.72 : 0.84;
      slabMat.opacity = THREE.MathUtils.lerp(slabMat.opacity, targetSlabOpacity, 0.16);
      slabMat.color.lerp(isHighlighted ? colorActiveSlab : colorIdleSlab, 0.16);

      // Keep unselected slab #BED9F4 edges clearly legible (~0.42 idle, ~0.95 active/hovered).
      const targetEdgeOpacity = isHighlighted ? 0.96 : hasFilter ? 0.28 : 0.42;
      edgeMat.opacity = THREE.MathUtils.lerp(edgeMat.opacity, targetEdgeOpacity, 0.16);
      edgeMat.color.lerp(isHighlighted || !hasFilter ? colorIce : colorDimEdge, 0.16);
    });

    const velloxActive =
      storeProject === 'velloxprep' ||
      storeLayer === 'service' ||
      storeLayer === 'gateway' ||
      storeLayer === 'infra';

    tubeAssets.forEach((asset, idx) => {
      const pulseMesh = pulseMeshRefs.current[idx];
      const pulseMat = pulseMatRefs.current[idx];
      if (!pulseMesh) {
        return;
      }

      if (!prefersReducedMotion) {
        pulseProgressRef.current[idx] =
          (pulseProgressRef.current[idx] + clampedDelta * asset.speed) % 1;
      }

      const point = asset.curve.getPointAt(pulseProgressRef.current[idx]);
      pulseMesh.position.copy(point);

      if (asset.velloxPath && pulseMat) {
        pulseMat.opacity = THREE.MathUtils.lerp(
          pulseMat.opacity,
          velloxActive ? 1.0 : 0.48,
          0.14,
        );
      }
    });
  });

  const projectIds = hoveredProjectId ? PROJECT_LAYER_MAP[hoveredProjectId] ?? [] : [];

  return (
    <group>
      {SLAB_SPECS.map((spec, idx) => {
        const isLabelActive =
          activeLayerId === spec.id || projectIds.includes(spec.id);

        return (
          <group
            key={spec.id}
            ref={(el) => {
              slabGroupRefs.current[idx] = el;
            }}
            position={[0, spec.yBase, 0]}
          >
            <mesh
              geometry={slabGeometry}
              onPointerOver={(event) => {
                event.stopPropagation();
                localHoverIdRef.current = spec.id;
                document.body.style.cursor = 'pointer';
                usePortfolioStore.getState().setActiveLayer(spec.id);
                invalidate();
              }}
              onPointerOut={(event) => {
                event.stopPropagation();
                if (localHoverIdRef.current === spec.id) {
                  localHoverIdRef.current = null;
                }
                document.body.style.cursor = 'auto';
                invalidate();
              }}
              onClick={(event) => {
                event.stopPropagation();
                const store = usePortfolioStore.getState();
                store.setActiveLayer(store.activeLayerId === spec.id ? null : spec.id);
                invalidate();
              }}
            >
              <meshPhysicalMaterial
                ref={(el) => {
                  slabMeshMaterialRefs.current[idx] = el;
                }}
                color={SCENE_PALETTE.surfaceObsidian}
                roughness={0.3}
                metalness={0.18}
                clearcoat={0.35}
                clearcoatRoughness={0.25}
                sheen={0.45}
                sheenRoughness={0.5}
                sheenColor={SCENE_PALETTE.accentIce}
                transparent
                opacity={0.91}
              />
            </mesh>

            <lineSegments geometry={edgesGeometry}>
              <lineBasicMaterial
                ref={(el) => {
                  edgeMaterialRefs.current[idx] = el;
                }}
                color={SCENE_PALETTE.accentIce}
                transparent
                opacity={0.42}
              />
            </lineSegments>

            {/* Distinct Per-Slab Micro-Architecture */}
            {spec.id === 'client' ? (
              <group>
                <mesh
                  geometry={microAssets.headerGeo}
                  material={microAssets.microAccentMat}
                  position={[0, TOP_SURFACE_Y + 0.022, -0.74]}
                />
                <mesh
                  geometry={microAssets.panelLeftGeo}
                  material={microAssets.microFillMat}
                  position={[-0.68, TOP_SURFACE_Y + 0.015, 0.2]}
                />
                <lineSegments
                  geometry={microAssets.panelLeftEdges}
                  material={microAssets.microEdgeMat}
                  position={[-0.68, TOP_SURFACE_Y + 0.015, 0.2]}
                />
                <mesh
                  geometry={microAssets.panelRightGeo}
                  material={microAssets.microFillMat}
                  position={[0.6, TOP_SURFACE_Y + 0.015, 0.2]}
                />
                <lineSegments
                  geometry={microAssets.panelRightEdges}
                  material={microAssets.microEdgeMat}
                  position={[0.6, TOP_SURFACE_Y + 0.015, 0.2]}
                />
              </group>
            ) : null}

            {spec.id === 'gateway' ? (
              <group>
                <mesh
                  geometry={microAssets.gatewayTileGeo}
                  material={microAssets.microAccentMat}
                  position={[0, TOP_SURFACE_Y + 0.032, 0]}
                />
                <lineSegments
                  geometry={microAssets.gatewayTileEdges}
                  material={microAssets.microEdgeMat}
                  position={[0, TOP_SURFACE_Y + 0.032, 0]}
                />
                {[
                  [-0.98, 0.56],
                  [0.98, 0.48],
                  [-0.88, -0.62],
                ].map(([nx, nz]) => (
                  <group key={`${nx}-${nz}`} position={[nx, TOP_SURFACE_Y + 0.042, nz]}>
                    <mesh geometry={microAssets.apiNodeGeo} material={microAssets.microFillMat} />
                    <lineSegments
                      geometry={microAssets.apiNodeEdges}
                      material={microAssets.microEdgeMat}
                    />
                  </group>
                ))}
                <lineSegments
                  geometry={microAssets.apiRoutesGeo}
                  material={microAssets.microEdgeMat}
                />
              </group>
            ) : null}

            {spec.id === 'service' ? (
              <group>
                {[-0.92, 0, 0.92].map((bx) => (
                  <group key={bx} position={[bx, TOP_SURFACE_Y + 0.065, 0]}>
                    <mesh
                      geometry={microAssets.serviceBlockGeo}
                      material={microAssets.microAccentMat}
                    />
                    <lineSegments
                      geometry={microAssets.serviceBlockEdges}
                      material={microAssets.microEdgeMat}
                    />
                  </group>
                ))}
              </group>
            ) : null}

            {spec.id === 'infra' ? (
              <group>
                <group position={[-0.78, TOP_SURFACE_Y + 0.11, 0.04]}>
                  <mesh
                    geometry={microAssets.dbCylinderGeo}
                    material={microAssets.microAccentMat}
                  />
                  <lineSegments
                    geometry={microAssets.dbCylinderEdges}
                    material={microAssets.microEdgeMat}
                  />
                </group>
                {[
                  [0.36, -0.28],
                  [0.86, -0.28],
                  [0.36, 0.24],
                  [0.86, 0.24],
                ].map(([mx, mz]) => (
                  <group key={`${mx}-${mz}`} position={[mx, TOP_SURFACE_Y + 0.035, mz]}>
                    <mesh
                      geometry={microAssets.matrixCellGeo}
                      material={microAssets.microFillMat}
                    />
                    <lineSegments
                      geometry={microAssets.matrixCellEdges}
                      material={microAssets.qaEdgeMat}
                    />
                  </group>
                ))}
              </group>
            ) : null}

            {/* Subtle right-edge mono slab label via drei <Html> */}
            <Html
              key={`label-${spec.id}`}
              portal={labelPortalRef}
              zIndexRange={[10, 1]}
              position={isNarrowCanvas ? [1.72, 0.04, -0.58] : spec.labelPos}
              center={false}
              style={{ pointerEvents: 'none', userSelect: 'none' }}
            >
              <span
                style={{
                  display: 'inline-block',
                  whiteSpace: 'nowrap',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '10px',
                  fontWeight: 500,
                  letterSpacing: '0.06em',
                  color: isLabelActive ? SCENE_PALETTE.inkPrimary : SCENE_PALETTE.inkMuted,
                  opacity: isLabelActive ? 1 : 0.68,
                  padding: '2px 5px',
                  borderLeft: `1.5px solid ${
                    isLabelActive ? SCENE_PALETTE.accentIce : 'rgba(190, 217, 244, 0.3)'
                  }`,
                  transition: 'color 150ms ease, opacity 150ms ease, border-color 150ms ease',
                }}
              >
                {spec.edgeLabel}
              </span>
            </Html>
          </group>
        );
      })}

      {tubeAssets.map((asset, idx) => (
        <group key={asset.id}>
          <mesh geometry={asset.geometry} material={asset.material} />
          <mesh
            ref={(el) => {
              pulseMeshRefs.current[idx] = el;
            }}
            geometry={pulseGeometry}
          >
            <meshBasicMaterial
              ref={(el) => {
                pulseMatRefs.current[idx] = el;
              }}
              color={asset.color}
              transparent
              opacity={asset.velloxPath ? 0.55 : 0.92}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
