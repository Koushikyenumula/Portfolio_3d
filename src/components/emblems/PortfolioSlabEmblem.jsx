import styles from './Emblems.module.css';

const PREVIEW_SLABS = [
  { cy: 40, label: '01 CLIENT', stroke: '#BED9F4', fill: '#1F221A', top: true },
  { cy: 68, label: '02 API', stroke: '#BED9F4', fill: '#181A14', opacity: 0.72 },
  { cy: 96, label: '03 BACKEND', stroke: '#BED9F4', fill: '#181A14', opacity: 0.55 },
  { cy: 124, label: '04 DATA/QA', stroke: '#BED9F4', fill: '#181A14', opacity: 0.42 },
];

export default function PortfolioSlabEmblem({ variant = 'compact' }) {
  if (variant === 'preview') {
    return (
      <svg
        className={`${styles.previewSvg} ${styles.animatedStage}`}
        viewBox="0 0 340 168"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <rect width="340" height="168" fill="#11120D" />
        <line x1="126" y1="22" x2="126" y2="146" stroke="#2A2E24" strokeDasharray="3 4" />

        {/* Render bottom-to-top */}
        {[...PREVIEW_SLABS].reverse().map((slab) => {
          const pts = `126,${slab.cy - 20} 196,${slab.cy} 126,${slab.cy + 20} 56,${slab.cy}`;
          return (
            <g key={slab.label} className={slab.top ? styles.slabTop : undefined}>
              <polygon
                points={pts}
                fill={slab.fill}
                stroke={slab.stroke}
                strokeOpacity={slab.opacity ?? 0.95}
                strokeWidth={slab.top ? 1.4 : 1.15}
              />
              <circle
                cx="126"
                cy={slab.cy}
                r={slab.top ? 3 : 2}
                fill={slab.top ? '#FFFBF4' : '#BED9F4'}
                fillOpacity={slab.opacity ?? 1}
              />
              <line
                x1="204"
                y1={slab.cy}
                x2="224"
                y2={slab.cy}
                stroke={slab.top ? '#BED9F4' : '#2A2E24'}
                strokeWidth="1"
              />
              <text
                x="230"
                y={slab.cy + 3.5}
                fill={slab.top ? '#FFFBF4' : '#A6ABA0'}
                fontFamily="'JetBrains Mono', monospace"
                fontSize="9.5"
                fontWeight="500"
              >
                {slab.label}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }

  const isStage = variant === 'stage';

  return (
    <svg
      className={isStage ? `${styles.stageSvg} ${styles.animatedStage}` : styles.compactSvg}
      viewBox={isStage ? '0 0 260 160' : '0 0 68 52'}
      aria-hidden="true"
    >
      {isStage ? (
        <>
          <rect x="1" y="1" width="258" height="158" rx="6" fill="#11120D" stroke="#2A2E24" />
          <line x1="130" y1="26" x2="130" y2="136" stroke="#2A2E24" strokeDasharray="3 4" />
          <polygon
            points="130,96 194,116 130,136 66,116"
            fill="#181A14"
            stroke="#2A2E24"
            strokeWidth="1.25"
          />
          <polygon
            points="130,76 194,96 130,116 66,96"
            fill="#181A14"
            stroke="#2A2E24"
            strokeWidth="1.25"
          />
          <polygon
            points="130,56 194,76 130,96 66,76"
            fill="#181A14"
            stroke="#BED9F4"
            strokeWidth="1.25"
            opacity="0.72"
          />
          <g className={styles.slabTop}>
            <polygon
              points="130,34 194,54 130,74 66,54"
              fill="#1F221A"
              stroke="#BED9F4"
              strokeWidth="1.5"
            />
            <circle cx="130" cy="54" r="3" fill="#FFFBF4" />
          </g>
        </>
      ) : (
        <>
          <rect x="1" y="1" width="66" height="50" rx="4" fill="#11120D" stroke="#2A2E24" />
          <polygon
            points="34,27 52,33 34,39 16,33"
            fill="#181A14"
            stroke="#2A2E24"
            strokeWidth="1"
          />
          <polygon
            points="34,20 52,26 34,32 16,26"
            fill="#181A14"
            stroke="#BED9F4"
            strokeWidth="1"
            opacity="0.72"
          />
          <g className={styles.slabTop}>
            <polygon
              points="34,12 52,18 34,24 16,18"
              fill="#1F221A"
              stroke="#BED9F4"
              strokeWidth="1.25"
            />
            <circle cx="34" cy="18" r="1.5" fill="#FFFBF4" />
          </g>
        </>
      )}
    </svg>
  );
}
