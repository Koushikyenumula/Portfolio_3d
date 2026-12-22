import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { SCENE_PALETTE } from './sceneConstants';

const GRID_COUNT_PER_AXIS = 11;
const GRID_SPACING = 0.58;
const GRID_Y = -1.62;

export default function BackgroundGrid() {
  const meshRef = useRef(null);

  const totalInstances = GRID_COUNT_PER_AXIS * GRID_COUNT_PER_AXIS;

  const geometry = useMemo(() => new THREE.CylinderGeometry(0.024, 0.024, 0.01, 6), []);
  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0.85,
      }),
    [],
  );

  useEffect(() => {
    const instanced = meshRef.current;
    if (!instanced) {
      return undefined;
    }

    const dummy = new THREE.Object3D();
    const bgColor = new THREE.Color(SCENE_PALETTE.bgObsidian);
    const baseGridColor = new THREE.Color(SCENE_PALETTE.borderHairline);
    const accentColor = new THREE.Color(SCENE_PALETTE.accentIce);
    const tempColor = new THREE.Color();

    const halfExtent = ((GRID_COUNT_PER_AXIS - 1) * GRID_SPACING) / 2;
    const maxRadius = Math.hypot(halfExtent, halfExtent) || 1;

    let idx = 0;
    for (let row = 0; row < GRID_COUNT_PER_AXIS; row += 1) {
      for (let col = 0; col < GRID_COUNT_PER_AXIS; col += 1) {
        const x = col * GRID_SPACING - halfExtent;
        const z = row * GRID_SPACING - halfExtent;

        dummy.position.set(x, GRID_Y, z);
        dummy.updateMatrix();
        instanced.setMatrixAt(idx, dummy.matrix);

        const distNorm = Math.min(1, Math.hypot(x, z) / maxRadius);
        const radialFalloff = Math.pow(1 - distNorm, 1.45);
        tempColor
          .copy(baseGridColor)
          .lerp(accentColor, radialFalloff * 0.45);
        tempColor.lerp(bgColor, 1 - radialFalloff);

        instanced.setColorAt(idx, tempColor);
        idx += 1;
      }
    }

    instanced.instanceMatrix.needsUpdate = true;
    if (instanced.instanceColor) {
      instanced.instanceColor.needsUpdate = true;
    }

    return undefined;
  }, []);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, totalInstances]}
      frustumCulled={false}
    />
  );
}
