import { usePortfolioStore } from '../../store/usePortfolioStore';
import styles from './Emblems.module.css';

export default function VelloxLoopEmblem({ variant = 'compact' }) {
  const liteMode = usePortfolioStore((state) => state.liteMode);
  const pausedClass = liteMode ? styles.paused : '';

  if (variant === 'preview') {
    return (
      <svg
        className={`${styles.previewSvg} ${pausedClass}`}
        viewBox="0 0 420 168"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <rect width="420" height="168" fill="#11120D" />

        {/* Subtle architectural reference grid */}
        <line x1="20" y1="84" x2="400" y2="84" stroke="#2A2E24" strokeDasharray="3 4" />
        <line x1="210" y1="16" x2="210" y2="152" stroke="#2A2E24" strokeDasharray="3 4" />

        {/* Left Client Node */}
        <g>
          <polygon
            points="66,64 98,78 66,92 34,78"
            fill="#181A14"
            stroke="#BED9F4"
            strokeOpacity="0.65"
            strokeWidth="1.15"
          />
          <polygon
            points="34,78 66,92 66,102 34,88"
            fill="#141611"
            stroke="#2A2E24"
            strokeWidth="1"
          />
          <polygon
            points="66,92 98,78 98,88 66,102"
            fill="#11120D"
            stroke="#2A2E24"
            strokeWidth="1"
          />
          <text
            x="66"
            y="122"
            textAnchor="middle"
            fill="#A6ABA0"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="9.5"
            fontWeight="500"
          >
            CLIENT UI
          </text>
        </g>

        {/* Right Spring Boot / Uptime Node */}
        <g>
          <polygon
            points="354,64 386,78 354,92 322,78"
            fill="#181A14"
            stroke="#BED9F4"
            strokeOpacity="0.65"
            strokeWidth="1.15"
          />
          <polygon
            points="322,78 354,92 354,102 322,88"
            fill="#141611"
            stroke="#2A2E24"
            strokeWidth="1"
          />
          <polygon
            points="354,92 386,78 386,88 354,102"
            fill="#11120D"
            stroke="#2A2E24"
            strokeWidth="1"
          />
          <text
            x="354"
            y="122"
            textAnchor="middle"
            fill="#A6ABA0"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="9.5"
            fontWeight="500"
          >
            SPRING API
          </text>
        </g>

        {/* Horizontal API route lines */}
        <line x1="98" y1="84" x2="152" y2="84" stroke="#BED9F4" strokeOpacity="0.55" strokeWidth="1.25" />
        <line x1="268" y1="84" x2="322" y2="84" stroke="#BED9F4" strokeOpacity="0.55" strokeWidth="1.25" />

        {/* Central Dual Concentric Request Loop */}
        <g className={styles.orbitOuter}>
          <circle
            cx="210"
            cy="84"
            r="56"
            fill="#181A14"
            fillOpacity="0.45"
            stroke="#BED9F4"
            strokeWidth="1.35"
            strokeDasharray="24 7 48 7"
          />
          <circle cx="266" cy="84" r="3.2" fill="#BED9F4" />
        </g>

        <g className={styles.orbitInner}>
          <circle
            cx="210"
            cy="84"
            r="36"
            fill="none"
            stroke="#BED9F4"
            strokeWidth="1.25"
            strokeOpacity="0.78"
            strokeDasharray="16 5 28 5"
          />
          <circle cx="174" cy="84" r="2.8" fill="#FFFBF4" />
        </g>

        {/* Center REST / AI Core */}
        <circle cx="210" cy="84" r="14" fill="#181A14" stroke="#BED9F4" strokeWidth="1.35" />
        <circle cx="210" cy="84" r="4.5" fill="#6EE7B7" className={styles.heartbeat} />

        {/* Top subtle telemetry labels */}
        <text
          x="20"
          y="24"
          fill="#BED9F4"
          fontFamily="'JetBrains Mono', monospace"
          fontSize="9.5"
          fontWeight="500"
        >
          REQ // REST LOOP
        </text>
        <g transform="translate(324, 16)">
          <circle cx="4" cy="4" r="3" fill="#6EE7B7" />
          <text
            x="12"
            y="7.5"
            fill="#A6ABA0"
            fontFamily="'JetBrains Mono', monospace"
            fontSize="9.5"
            fontWeight="500"
          >
            UPTIME OK
          </text>
        </g>
      </svg>
    );
  }

  const isStage = variant === 'stage';

  return (
    <svg
      className={`${isStage ? styles.stageSvg : styles.compactSvg} ${pausedClass}`}
      viewBox={isStage ? '0 0 260 160' : '0 0 68 52'}
      aria-hidden="true"
    >
      {isStage ? (
        <>
          <rect x="1" y="1" width="258" height="158" rx="6" fill="#11120D" stroke="#2A2E24" />
          <line x1="34" y1="80" x2="226" y2="80" stroke="#2A2E24" strokeDasharray="3 4" />
          <line x1="130" y1="22" x2="130" y2="138" stroke="#2A2E24" strokeDasharray="3 4" />

          <g className={styles.orbitOuter}>
            <circle
              cx="130"
              cy="80"
              r="50"
              fill="#181A14"
              fillOpacity="0.5"
              stroke="#BED9F4"
              strokeWidth="1.25"
              strokeDasharray="18 6 42 6"
            />
            <circle cx="180" cy="80" r="3" fill="#BED9F4" />
          </g>

          <g className={styles.orbitInner}>
            <circle
              cx="130"
              cy="80"
              r="32"
              fill="none"
              stroke="#BED9F4"
              strokeWidth="1.25"
              strokeOpacity="0.72"
              strokeDasharray="14 5 26 5"
            />
            <circle cx="98" cy="80" r="2.75" fill="#FFFBF4" />
          </g>

          <circle cx="130" cy="80" r="10" fill="#181A14" stroke="#BED9F4" strokeWidth="1.25" />
          <circle cx="130" cy="80" r="4" fill="#6EE7B7" className={styles.heartbeat} />
        </>
      ) : (
        <>
          <rect x="1" y="1" width="66" height="50" rx="4" fill="#11120D" stroke="#2A2E24" />
          <g className={styles.orbitOuter}>
            <circle
              cx="34"
              cy="26"
              r="18"
              fill="#181A14"
              stroke="#BED9F4"
              strokeWidth="1.15"
              strokeDasharray="10 4 18 4"
            />
            <circle cx="52" cy="26" r="1.75" fill="#BED9F4" />
          </g>
          <g className={styles.orbitInner}>
            <circle
              cx="34"
              cy="26"
              r="11"
              fill="none"
              stroke="#BED9F4"
              strokeWidth="1.15"
              strokeOpacity="0.7"
              strokeDasharray="8 4 12 4"
            />
            <circle cx="23" cy="26" r="1.5" fill="#FFFBF4" />
          </g>
          <circle cx="34" cy="26" r="4.5" fill="#181A14" stroke="#BED9F4" strokeWidth="1" />
          <circle cx="34" cy="26" r="2.2" fill="#6EE7B7" className={styles.heartbeat} />
        </>
      )}
    </svg>
  );
}
