import { useRef, useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { useWebglCapability } from '../hooks/useWebglCapability';
import { usePortfolioStore } from '../store/usePortfolioStore';
import styles from './ExperienceStrip.module.css';

const TRACK_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'backend', label: 'Java Backend' },
  { id: 'training', label: 'Training & QA' },
];

const WORKFLOW_ITEMS = [
  { label: 'Java', track: 'backend' },
  { label: 'Spring Boot', track: 'backend' },
  { label: 'Git/GitHub', track: 'training' },
  { label: 'Jira/Agile', track: 'training' },
  { label: 'Selenium WebDriver', track: 'training' },
];

const RESPONSIBILITY_TRACKS = ['backend', 'training'];

export default function ExperienceStrip() {
  const [activeTrack, setActiveTrack] = useState('all');
  const stageRef = useRef(null);
  const { ref: revealRef, isVisible } = useRevealOnScroll();

  const liteMode = usePortfolioStore((state) => state.liteMode);
  const { prefersReducedMotion } = useWebglCapability();
  const isMotionPaused = liteMode || prefersReducedMotion;

  const [primaryExperience] = PORTFOLIO_PROFILE.experience;
  const { education } = PORTFOLIO_PROFILE;

  if (!primaryExperience) {
    return null;
  }

  const handlePointerMove = (event) => {
    if (isMotionPaused || !stageRef.current) {
      return;
    }
    const rect = stageRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return;
    }
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    stageRef.current.style.setProperty('--tilt-x', `${(-ny * 3.5).toFixed(2)}deg`);
    stageRef.current.style.setProperty('--tilt-y', `${(nx * 4.5).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    if (!stageRef.current) {
      return;
    }
    stageRef.current.style.setProperty('--tilt-x', '0deg');
    stageRef.current.style.setProperty('--tilt-y', '0deg');
  };

  const backendActive = activeTrack === 'all' || activeTrack === 'backend';
  const trainingActive = activeTrack === 'all' || activeTrack === 'training';

  return (
    <section
      ref={revealRef}
      id="experience"
      className={`${styles.band} revealSection ${isVisible ? 'revealVisible' : ''}`}
      aria-labelledby="experience-heading"
    >
      <div className={`container ${styles.layout}`}>
        <div className={styles.metaColumn}>
          <div className={styles.topMeta}>
            <p className={styles.sectionEyebrow}>Experience</p>
            <span className={styles.periodBadge}>
              <span className={styles.liveDot} aria-hidden="true" />
              <span>{primaryExperience.period}</span>
            </span>
          </div>

          <h2 id="experience-heading" className={styles.company}>
            {primaryExperience.company}
          </h2>
          <p className={styles.role}>{primaryExperience.role}</p>
          <p className={styles.summary}>{primaryExperience.summary}</p>

          <div className={styles.trackTabs} role="group" aria-label="Filter CogFocus work tracks">
            {TRACK_OPTIONS.map((track) => (
              <button
                key={track.id}
                type="button"
                aria-pressed={activeTrack === track.id}
                className={`${styles.trackTab} ${
                  activeTrack === track.id ? styles.trackTabActive : ''
                }`}
                onClick={() => setActiveTrack(track.id)}
              >
                {track.label}
              </button>
            ))}
          </div>

          <div className={styles.educationBox}>
            <span className={styles.eduLabel}>Education</span>
            <p className={styles.eduText}>{education.summary}</p>
          </div>
        </div>

        <div className={styles.stageColumn}>
          <div className={styles.perspectiveWrap}>
            <div
              ref={stageRef}
              className={`${styles.isoStage} ${isMotionPaused ? styles.paused : ''}`}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
            >
              <div className={styles.isoHeader}>
                <span>What I Work On</span>
                <span className={styles.isoMode}>
                  {activeTrack === 'all'
                    ? 'Backend & Training'
                    : activeTrack === 'backend'
                      ? 'Java Backend'
                      : 'Training & QA'}
                </span>
              </div>

              <div className={styles.isoSvgWrap}>
                <svg
                  className={styles.isoSvg}
                  viewBox="0 0 600 190"
                  role="img"
                  aria-label="Isometric workflow diagram showing CogFocus Java backend module engineering alongside Git, Jira Agile, manual QA, and Selenium WebDriver cohort training."
                >
                  {/* Subtle baseline grid */}
                  <line x1="24" y1="96" x2="576" y2="96" stroke="#2A2E24" strokeDasharray="3 4" />

                  {/* Track 01: Java Backend (top isometric rail) */}
                  <g
                    className={`${styles.slabHover} ${
                      activeTrack === 'backend' ? styles.slabElevated : ''
                    } ${!backendActive ? styles.slabDimmed : ''}`}
                  >
                    <text
                      x="24"
                      y="20"
                      fill="#BED9F4"
                      fontFamily="'JetBrains Mono', monospace"
                      fontSize="10"
                      fontWeight="500"
                    >
                      01 // JAVA BACKEND
                    </text>

                    {/* Flow path */}
                    <line
                      x1="168"
                      y1="56"
                      x2="428"
                      y2="56"
                      stroke="#BED9F4"
                      strokeOpacity="0.6"
                      strokeWidth="1.4"
                      className={styles.pulsePath}
                    />

                    {/* Node 1: Java Core */}
                    <polygon
                      points="120,38 168,56 120,74 72,56"
                      fill="#181A14"
                      stroke="#BED9F4"
                      strokeWidth="1.25"
                    />
                    <polygon
                      points="72,56 120,74 120,82 72,64"
                      fill="#141611"
                      stroke="#2A2E24"
                    />
                    <polygon
                      points="120,74 168,56 168,64 120,82"
                      fill="#11120D"
                      stroke="#2A2E24"
                    />
                    <text
                      x="120"
                      y="59"
                      textAnchor="middle"
                      fill="#FFFBF4"
                      fontFamily="'JetBrains Mono', monospace"
                      fontSize="9.5"
                    >
                      JAVA
                    </text>

                    {/* Node 2: Service Logic */}
                    <polygon
                      points="300,38 354,56 300,74 246,56"
                      fill="#1F221A"
                      stroke="#BED9F4"
                      strokeWidth="1.35"
                    />
                    <polygon
                      points="246,56 300,74 300,82 246,64"
                      fill="#141611"
                      stroke="#2A2E24"
                    />
                    <polygon
                      points="300,74 354,56 354,64 300,82"
                      fill="#11120D"
                      stroke="#2A2E24"
                    />
                    <text
                      x="300"
                      y="59"
                      textAnchor="middle"
                      fill="#FFFBF4"
                      fontFamily="'JetBrains Mono', monospace"
                      fontSize="9.5"
                    >
                      MODULES
                    </text>

                    {/* Node 3: Spring APIs */}
                    <polygon
                      points="480,38 532,56 480,74 428,56"
                      fill="#181A14"
                      stroke="#BED9F4"
                      strokeWidth="1.25"
                    />
                    <polygon
                      points="428,56 480,74 480,82 428,64"
                      fill="#141611"
                      stroke="#2A2E24"
                    />
                    <polygon
                      points="480,74 532,56 532,64 480,82"
                      fill="#11120D"
                      stroke="#2A2E24"
                    />
                    <text
                      x="480"
                      y="59"
                      textAnchor="middle"
                      fill="#BED9F4"
                      fontFamily="'JetBrains Mono', monospace"
                      fontSize="9.5"
                    >
                      REST
                    </text>

                    <circle cx="207" cy="56" r="3" fill="#BED9F4" className={styles.pulseNode} />
                    <circle cx="391" cy="56" r="3" fill="#6EE7B7" className={styles.pulseNode} />
                  </g>

                  {/* Track 02: Training & QA Automation (bottom isometric rail) */}
                  <g
                    className={`${styles.slabHover} ${
                      activeTrack === 'training' ? styles.slabElevated : ''
                    } ${!trainingActive ? styles.slabDimmed : ''}`}
                  >
                    <text
                      x="24"
                      y="112"
                      fill="#6EE7B7"
                      fontFamily="'JetBrains Mono', monospace"
                      fontSize="10"
                      fontWeight="500"
                    >
                      02 // TRAINING &amp; QA
                    </text>

                    <line
                      x1="168"
                      y1="148"
                      x2="426"
                      y2="148"
                      stroke="#6EE7B7"
                      strokeOpacity="0.55"
                      strokeWidth="1.4"
                      className={styles.pulsePath}
                    />

                    {/* Node 1: Git / GitHub */}
                    <polygon
                      points="120,130 168,148 120,166 72,148"
                      fill="#181A14"
                      stroke="#6EE7B7"
                      strokeOpacity="0.85"
                      strokeWidth="1.25"
                    />
                    <polygon
                      points="72,148 120,166 120,174 72,156"
                      fill="#141611"
                      stroke="#2A2E24"
                    />
                    <polygon
                      points="120,166 168,148 168,156 120,174"
                      fill="#11120D"
                      stroke="#2A2E24"
                    />
                    <text
                      x="120"
                      y="151"
                      textAnchor="middle"
                      fill="#FFFBF4"
                      fontFamily="'JetBrains Mono', monospace"
                      fontSize="9.5"
                    >
                      GIT/WEB
                    </text>

                    {/* Node 2: Jira / Agile */}
                    <polygon
                      points="300,130 354,148 300,166 246,148"
                      fill="#1F221A"
                      stroke="#BED9F4"
                      strokeWidth="1.25"
                    />
                    <polygon
                      points="246,148 300,166 300,174 246,156"
                      fill="#141611"
                      stroke="#2A2E24"
                    />
                    <polygon
                      points="300,166 354,148 354,156 300,174"
                      fill="#11120D"
                      stroke="#2A2E24"
                    />
                    <text
                      x="300"
                      y="151"
                      textAnchor="middle"
                      fill="#FFFBF4"
                      fontFamily="'JetBrains Mono', monospace"
                      fontSize="9.5"
                    >
                      JIRA/QA
                    </text>

                    {/* Node 3: Selenium */}
                    <polygon
                      points="480,130 534,148 480,166 426,148"
                      fill="#181A14"
                      stroke="#6EE7B7"
                      strokeOpacity="0.9"
                      strokeWidth="1.35"
                    />
                    <polygon
                      points="426,148 480,166 480,174 426,156"
                      fill="#141611"
                      stroke="#2A2E24"
                    />
                    <polygon
                      points="480,166 534,148 534,156 480,174"
                      fill="#11120D"
                      stroke="#2A2E24"
                    />
                    <text
                      x="480"
                      y="151"
                      textAnchor="middle"
                      fill="#6EE7B7"
                      fontFamily="'JetBrains Mono', monospace"
                      fontSize="9.5"
                    >
                      SELENIUM
                    </text>

                    <circle cx="207" cy="148" r="3" fill="#6EE7B7" className={styles.pulseNode} />
                    <circle cx="391" cy="148" r="3" fill="#BED9F4" className={styles.pulseNode} />
                  </g>
                </svg>
              </div>
            </div>
          </div>

          <ul className={styles.bullets}>
            {primaryExperience.responsibilities.map((item, idx) => {
              const itemTrack = RESPONSIBILITY_TRACKS[idx] ?? 'training';
              const isMatch = activeTrack === 'all' || activeTrack === itemTrack;
              const isFocused = activeTrack !== 'all' && activeTrack === itemTrack;

              return (
                <li
                  key={item}
                  className={`${styles.bulletCard} ${
                    isFocused ? styles.bulletCardActive : !isMatch ? styles.bulletCardDimmed : ''
                  }`}
                >
                  <span className={styles.bulletMark} aria-hidden="true">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              );
            })}
          </ul>

          <ul className={styles.workflowTags} aria-label="CogFocus core engineering and QA workflow">
            {WORKFLOW_ITEMS.map((item) => {
              const isHighlighted = activeTrack !== 'all' && activeTrack === item.track;
              return (
                <li
                  key={item.label}
                  className={`${styles.workflowTag} ${
                    isHighlighted ? styles.workflowTagActive : ''
                  }`}
                >
                  {item.label}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
