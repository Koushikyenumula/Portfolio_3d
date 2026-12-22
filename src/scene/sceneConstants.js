import { PROJECTS } from '../data/projects';

export const SCENE_PALETTE = {
  bgObsidian: '#11120D',
  surfaceObsidian: '#1A1D18',
  surfaceActive: '#222720',
  borderHairline: '#2A2E24',
  accentIce: '#BED9F4',
  accentDimEdge: '#5E7389',
  inkPrimary: '#FFFBF4',
  inkMuted: '#A6ABA0',
  statusLive: '#6EE7B7',
};

export const SLAB_DIMENSIONS = {
  width: 3.35,
  height: 0.21,
  depth: 2.45,
  radius: 0.06,
  smoothness: 3,
};

// ~33deg 3/4 isometric pitch with right-shifted target for outer edge labels.
export const CAMERA_CONFIG = {
  position: [4.55, 4.15, 4.55],
  fov: 37,
  near: 0.1,
  far: 45,
  target: [0.32, -0.06, -0.06],
};

export const HOVER_LIFT = 0.14;

export const SLAB_SPECS = [
  {
    id: 'client',
    index: 0,
    edgeLabel: '01 CLIENT',
    yBase: 1.2,
    labelPos: [2.05, 0.04, -0.78],
  },
  {
    id: 'gateway',
    index: 1,
    edgeLabel: '02 API',
    yBase: 0.4,
    labelPos: [2.05, 0.04, -0.78],
  },
  {
    id: 'service',
    index: 2,
    edgeLabel: '03 BACKEND',
    yBase: -0.4,
    labelPos: [2.05, 0.04, -0.78],
  },
  {
    id: 'infra',
    index: 3,
    edgeLabel: '04 DATA/QA',
    yBase: -1.2,
    labelPos: [2.05, 0.04, -0.78],
  },
];

export const PROJECT_LAYER_MAP = Object.fromEntries(
  PROJECTS.map((project) => [project.id, project.heroLayerIds]),
);

// Outer front-left / front-right corner routes so curves and pulses stay unobscured.
export const TUBE_ROUTES = [
  {
    id: 'client-gateway-fl',
    points: [
      [-1.68, 1.2, 1.15],
      [-1.98, 0.8, 1.35],
      [-1.68, 0.4, 1.15],
    ],
    speed: 0.28,
    phase: 0.0,
    color: SCENE_PALETTE.accentIce,
    velloxPath: false,
  },
  {
    id: 'gateway-service-fr',
    points: [
      [1.55, 0.4, 1.24],
      [1.88, 0.0, 1.44],
      [1.55, -0.4, 1.24],
    ],
    speed: 0.24,
    phase: 0.35,
    color: SCENE_PALETTE.accentIce,
    velloxPath: false,
  },
  {
    id: 'service-infra-fl',
    points: [
      [-1.68, -0.4, 1.15],
      [-1.98, -0.8, 1.35],
      [-1.68, -1.2, 1.15],
    ],
    speed: 0.3,
    phase: 0.65,
    color: SCENE_PALETTE.accentIce,
    velloxPath: false,
  },
  {
    id: 'vellox-full-spine',
    points: [
      [1.68, 1.2, 0.48],
      [2.08, 0.0, 0.66],
      [1.68, -1.2, 0.48],
    ],
    speed: 0.21,
    phase: 0.5,
    color: SCENE_PALETTE.statusLive,
    velloxPath: true,
  },
];
