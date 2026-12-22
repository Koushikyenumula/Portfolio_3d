import { STACK_LAYERS } from '../data/stackLayers';
import { usePortfolioStore } from '../store/usePortfolioStore';
import MeshMicroBadge from './MeshMicroBadge';
import styles from './HeroStaticSvg.module.css';

const SLAB_LAYOUT = [
  { id: 'client', cy: 62, indexLabel: '01', shortLabel: 'CLIENT UI' },
  { id: 'gateway', cy: 134, indexLabel: '02', shortLabel: 'API & ROUTING' },
  { id: 'service', cy: 206, indexLabel: '03', shortLabel: 'BACKEND SERVICES' },
  { id: 'infra', cy: 278, indexLabel: '04', shortLabel: 'DATA, DEVOPS & QA' },
];

const CX = 160;
const RX = 104;
const RY = 34;
const DEPTH = 16;

function buildSlabGeometry(cy) {
  const top = `${CX},${cy - RY} ${CX + RX},${cy} ${CX},${cy + RY} ${CX - RX},${cy}`;
  const leftSide = `${CX - RX},${cy} ${CX},${cy + RY} ${CX},${cy + RY + DEPTH} ${CX - RX},${cy + DEPTH}`;
  const rightSide = `${CX},${cy + RY} ${CX + RX},${cy} ${CX + RX},${cy + DEPTH} ${CX},${cy + RY + DEPTH}`;
  return { top, leftSide, rightSide };
}

export default function HeroStaticSvg({ embedded = false }) {
  const activeLayerId = usePortfolioStore((state) => state.activeLayerId);
  const hoveredProjectId = usePortfolioStore((state) => state.hoveredProjectId);
  const setActiveLayer = usePortfolioStore((state) => state.setActiveLayer);

  const isLayerHighlighted = (layer) => {
    if (activeLayerId) {
      return activeLayerId === layer.id;
    }
    if (hoveredProjectId) {
      return layer.projectIds.includes(hoveredProjectId);
    }
    return layer.id === 'service';
  };

  const svgViewport = (
    <div className={styles.canvasWrap}>
      <svg
        className={styles.svg}
        viewBox="36 16 408 326"
        role="img"
        aria-label="Interactive four-layer Obsidian Service Mesh diagram: Client UI, API and Routing, Backend Services, and Data, DevOps and QA."
      >
        <line
          x1={CX}
          y1={62}
          x2={CX}
          y2={278}
          stroke="#2A2E24"
          strokeWidth="1.25"
          strokeDasharray="3 4"
          className={styles.connectorLine}
        />
        <line
          x1={CX - 48}
          y1={62}
          x2={CX - 48}
          y2={278}
          stroke="#2A2E24"
          strokeWidth="1"
          opacity="0.7"
        />
        <line
          x1={CX + 48}
          y1={62}
          x2={CX + 48}
          y2={278}
          stroke="#2A2E24"
          strokeWidth="1"
          opacity="0.7"
        />

        {[...SLAB_LAYOUT].reverse().map((slab) => {
          const layer = STACK_LAYERS.find((item) => item.id === slab.id);
          const highlighted = layer ? isLayerHighlighted(layer) : false;
          const { top, leftSide, rightSide } = buildSlabGeometry(slab.cy);

          return (
            <g
              key={slab.id}
              className={styles.slabGroup}
              onMouseEnter={() => setActiveLayer(slab.id)}
              onClick={() => setActiveLayer(activeLayerId === slab.id ? null : slab.id)}
            >
              <polygon
                points={leftSide}
                fill={highlighted ? '#1B1E17' : '#141611'}
                stroke={highlighted ? '#BED9F4' : '#2A2E24'}
                strokeWidth={highlighted ? 1.25 : 1}
                className={styles.slabSideLeft}
              />
              <polygon
                points={rightSide}
                fill={highlighted ? '#141711' : '#11120D'}
                stroke={highlighted ? '#BED9F4' : '#2A2E24'}
                strokeWidth={highlighted ? 1.25 : 1}
                className={styles.slabSideRight}
              />
              <polygon
                points={top}
                fill={highlighted ? '#1F221A' : '#181A14'}
                stroke={highlighted ? '#BED9F4' : '#2A2E24'}
                strokeWidth={highlighted ? 1.5 : 1}
                className={styles.slabTop}
              />

              <circle
                cx={CX}
                cy={slab.cy}
                r={highlighted ? 3.5 : 2.5}
                fill={highlighted ? '#BED9F4' : '#A6ABA0'}
              />
              <circle
                cx={CX - 48}
                cy={slab.cy}
                r="2"
                fill={highlighted ? '#6EE7B7' : '#2A2E24'}
              />
              <circle
                cx={CX + 48}
                cy={slab.cy}
                r="2"
                fill={highlighted ? '#BED9F4' : '#2A2E24'}
              />

              <line
                x1={CX + RX + 4}
                y1={slab.cy}
                x2={292}
                y2={slab.cy}
                stroke={highlighted ? '#BED9F4' : '#2A2E24'}
                strokeWidth="1"
                className={styles.calloutLine}
              />
              <circle
                cx={292}
                cy={slab.cy}
                r="2"
                fill={highlighted ? '#BED9F4' : '#2A2E24'}
              />

              <text
                x="302"
                y={slab.cy - 4}
                fill={highlighted ? '#BED9F4' : '#A6ABA0'}
                fontFamily="'JetBrains Mono', monospace"
                fontSize="10"
                fontWeight="500"
              >
                {slab.indexLabel}
              </text>
              <text
                x="302"
                y={slab.cy + 11}
                fill={highlighted ? '#FFFBF4' : '#A6ABA0'}
                fontFamily="'JetBrains Mono', monospace"
                fontSize="11"
                fontWeight="500"
              >
                {slab.shortLabel}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );

  if (embedded) {
    return svgViewport;
  }

  return (
    <div className={styles.frame}>
      <div className={styles.frameHeader}>
        <span className={styles.frameTitle}>Obsidian Service Mesh</span>
        <span className={styles.frameMode}>2D Isometric Schematic</span>
      </div>
      {svgViewport}
      <MeshMicroBadge />
    </div>
  );
}
