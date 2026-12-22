import { STACK_LAYERS } from '../data/stackLayers';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { usePortfolioStore } from '../store/usePortfolioStore';
import styles from './SkillsMatrix.module.css';

export default function SkillsMatrix() {
  const activeLayerId = usePortfolioStore((state) => state.activeLayerId);
  const hoveredProjectId = usePortfolioStore((state) => state.hoveredProjectId);
  const setActiveLayer = usePortfolioStore((state) => state.setActiveLayer);
  const { ref: revealRef, isVisible } = useRevealOnScroll();

  return (
    <section
      ref={revealRef}
      id="skills"
      className={`${styles.section} revealSection ${isVisible ? 'revealVisible' : ''}`}
      aria-labelledby="skills-heading"
    >
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>Skills &amp; Tools</p>
          <h2 id="skills-heading" className={styles.heading}>
            My Tech Stack
          </h2>
          <p className={styles.lead}>
            The languages, frameworks, and tools I work with day-to-day. Select any group to
            inspect its focus area.
          </p>
        </div>

        <div className={styles.grid}>
          {STACK_LAYERS.map((layer) => {
            const isSelected = activeLayerId === layer.id;
            const isProjectMatch =
              hoveredProjectId !== null && layer.projectIds.includes(hoveredProjectId);
            const isActive = isSelected || isProjectMatch;

            return (
              <div
                key={layer.id}
                className={`${styles.columnCard} ${isActive ? styles.columnActive : ''}`}
              >
                <button
                  type="button"
                  aria-pressed={isSelected}
                  className={styles.columnTrigger}
                  onClick={() => setActiveLayer(isSelected ? null : layer.id)}
                >
                  <span className={styles.slabCode}>{layer.slabLabel}</span>
                  <h3 className={styles.columnTitle}>{layer.title}</h3>
                  <p className={styles.columnSummary}>{layer.summary}</p>

                  <ul className={styles.skillTags} aria-label={`${layer.title} technologies`}>
                    {layer.skills.map((skill) => (
                      <li key={skill} className={styles.skillTag}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </button>

                <div className={styles.columnFooter}>
                  <span className={styles.projectRef}>Used in: {layer.projectLabel}</span>
                  {isActive ? (
                    <a href="#hero-heading" className={styles.meshJumpLink}>
                      ↑ See in 3D
                    </a>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
