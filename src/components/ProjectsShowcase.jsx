import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { usePortfolioStore } from '../store/usePortfolioStore';
import ProjectEmblem from './emblems/ProjectEmblem';
import styles from './ProjectsShowcase.module.css';

export default function ProjectsShowcase() {
  const hoveredProjectId = usePortfolioStore((state) => state.hoveredProjectId);
  const setHoveredProject = usePortfolioStore((state) => state.setHoveredProject);
  const { ref: revealRef, isVisible } = useRevealOnScroll();

  return (
    <section
      ref={revealRef}
      id="projects"
      className={`${styles.section} revealSection ${isVisible ? 'revealVisible' : ''}`}
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>Projects</p>
          <h2 id="projects-heading" className={styles.heading}>
            Featured Projects
          </h2>
          <p className={styles.lead}>
            Two projects I&apos;ve built and shipped—check out the details or try them live.
          </p>
        </div>

        <div className={styles.grid}>
          {PROJECTS.map((project) => {
            const isHighlighted = hoveredProjectId === project.id;
            const liveHost = project.liveUrl.replace(/^https?:\/\//, '');

            return (
              <article
                key={project.id}
                className={`${styles.card} ${isHighlighted ? styles.cardActive : ''}`}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                onFocus={() => setHoveredProject(project.id)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setHoveredProject(null);
                  }
                }}
              >
                <div className={styles.cardTop}>
                  <span className={styles.statusBadge}>
                    <span className={styles.liveDot} aria-hidden="true" />
                    <span>{project.statusLabel}</span>
                  </span>

                  {project.id === 'portfolio' ? (
                    <span className={styles.companionPill}>Interactive 3D + 2D</span>
                  ) : (
                    <span className={styles.emblemCode}>Full-Stack AI App</span>
                  )}
                </div>

                <div className={styles.emblemFrame} data-emblem={project.emblem}>
                  <div className={styles.stageVisual}>
                    <ProjectEmblem
                      emblem={project.emblem}
                      variant="preview"
                      screenshotSrc={project.previewImage ?? null}
                      screenshotAlt={`${project.title} preview`}
                    />
                  </div>
                  <div className={styles.emblemMeta}>
                    <span className={styles.emblemCode}>
                      {project.id === 'velloxprep' ? 'Full-Stack · Java & React' : 'Frontend · 3D Web'}
                    </span>
                    <span className={styles.emblemDomain}>{liveHost}</span>
                  </div>
                </div>

                <div className={styles.cardBody}>
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <p className={styles.cardSubtitle}>{project.subtitle}</p>
                  <p className={styles.cardSummary}>{project.summary}</p>
                </div>

                <ul className={styles.stackList} aria-label={`${project.title} technology stack`}>
                  {project.stack.map((tech) => (
                    <li key={tech} className={styles.stackPill}>
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className={styles.cardActions}>
                  <Link to={project.route} className={styles.caseStudyLink}>
                    <span>Project Details</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>

                  <a
                    href={project.liveUrl}
                    className={styles.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
