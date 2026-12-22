import { Suspense, lazy, useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2 } from 'lucide-react';
import SceneErrorBoundary from '../components/SceneErrorBoundary';
import ProjectEmblem from '../components/emblems/ProjectEmblem';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { PROJECT_BY_SLUG, PROJECTS } from '../data/projects';
import { STACK_LAYERS } from '../data/stackLayers';
import { useWebglCapability } from '../hooks/useWebglCapability';
import { usePortfolioStore } from '../store/usePortfolioStore';
import styles from './ProjectCaseStudy.module.css';

const CaseStudyEmblemCanvas = lazy(() => import('../scene/CaseStudyEmblemCanvas'));

export default function ProjectCaseStudy() {
  const { slug } = useParams();
  const project = slug ? PROJECT_BY_SLUG[slug] : null;

  const liteMode = usePortfolioStore((state) => state.liteMode);
  const { webglSupported, prefersReducedMotion } = useWebglCapability();
  const [emblemWebglFailed, setEmblemWebglFailed] = useState(false);
  const [activeTabId, setActiveTabId] = useState(null);

  useEffect(() => {
    setEmblemWebglFailed(false);
    setActiveTabId(project?.systemTabs?.[0]?.id ?? null);
    if (project) {
      document.title = `${project.title} — Case Study | ${PORTFOLIO_PROFILE.name}`;
    }
  }, [project]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const nextProject = PROJECTS.find((item) => item.slug !== project.slug) ?? PROJECTS[0];
  const matchedLayers = STACK_LAYERS.filter((layer) => project.heroLayerIds.includes(layer.id));
  const improvementItems = project.improvements ?? project.learnings;
  const activeTab =
    project.systemTabs?.find((tab) => tab.id === activeTabId) ?? project.systemTabs?.[0] ?? null;

  const show3dStage = !liteMode && webglSupported && !prefersReducedMotion && !emblemWebglFailed;
  const fallbackStage = <ProjectEmblem emblem={project.emblem} variant="stage" />;

  return (
    <article className={`container ${styles.page}`} aria-labelledby="case-study-title">
      <Link to="/" className={styles.backLink}>
        <ArrowLeft size={15} aria-hidden="true" />
        <span>Back to Portfolio</span>
      </Link>

      <header className={styles.heroHeader}>
        <div className={styles.headerCopy}>
          <div className={styles.metaRow}>
            <span className={styles.routeBadge}>{project.route}</span>
            <span className={styles.statusBadge}>
              <span className={styles.liveDot} aria-hidden="true" />
              <span>{project.statusLabel}</span>
            </span>
          </div>

          <h1 id="case-study-title" className={styles.title}>
            {project.title}
          </h1>
          <p className={styles.subtitle}>{project.subtitle}</p>

          <div className={styles.actions}>
            <a
              href={project.liveUrl}
              className={styles.primaryAction}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Live Site</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                className={styles.secondaryAction}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Code2 size={16} aria-hidden="true" />
                <span>Source Code</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>

        <div className={styles.visualStage} data-emblem={project.emblem}>
          <div className={styles.stageHeader}>
            <span>Project Preview</span>
            <span className={styles.stageEmblemId}>
              {show3dStage ? '3D View' : '2D View'}
            </span>
          </div>
          <div className={styles.stageBody}>
            {show3dStage ? (
              <SceneErrorBoundary
                onError={() => setEmblemWebglFailed(true)}
                fallback={fallbackStage}
              >
                <Suspense fallback={fallbackStage}>
                  <CaseStudyEmblemCanvas
                    emblem={project.emblem}
                    prefersReducedMotion={prefersReducedMotion}
                    onFallback={() => setEmblemWebglFailed(true)}
                    fallback={fallbackStage}
                  />
                </Suspense>
              </SceneErrorBoundary>
            ) : (
              fallbackStage
            )}
          </div>
          <div className={styles.stageFooter}>
            Layers used: {matchedLayers.map((layer) => layer.title).join(' · ')}
          </div>
        </div>
      </header>

      {project.previewImage ? (
        <figure className={styles.screenshotSection}>
          <figcaption className={styles.screenshotHeader}>
            <span>Live Interface Preview</span>
            <span>{project.liveUrl.replace(/^https?:\/\//, '')}</span>
          </figcaption>
          <img
            src={project.previewImage}
            alt={`${project.title} interface preview`}
            className={styles.screenshotImg}
            loading="lazy"
          />
        </figure>
      ) : null}

      <div className={styles.editorialBody}>
        <section className={styles.editorialSection} aria-labelledby="overview-heading">
          <h2 id="overview-heading" className={styles.sectionLabel}>
            Overview
          </h2>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>{project.summary}</p>
          </div>
        </section>

        <section className={styles.editorialSection} aria-labelledby="problem-heading">
          <h2 id="problem-heading" className={styles.sectionLabel}>
            What It Solves
          </h2>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>{project.problem}</p>
          </div>
        </section>

        <section className={styles.editorialSection} aria-labelledby="architecture-heading">
          <h2 id="architecture-heading" className={styles.sectionLabel}>
            How It Works
          </h2>
          <div className={styles.sectionContent}>
            <p className={styles.prose}>{project.architecture}</p>
            <div className={styles.layerChips} aria-label="Mapped service mesh layers">
              {matchedLayers.map((layer) => (
                <span key={layer.id} className={styles.layerChip}>
                  {layer.slabLabel}
                </span>
              ))}
            </div>

            {activeTab ? (
              <div className={styles.systemBox}>
                <div className={styles.systemTabs} role="tablist" aria-label="System details">
                  {project.systemTabs.map((tab) => {
                    const isSelected = tab.id === activeTab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        className={`${styles.systemTab} ${
                          isSelected ? styles.systemTabActive : ''
                        }`}
                        onClick={() => setActiveTabId(tab.id)}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <p className={styles.systemSummary}>{activeTab.summary}</p>

                <div className={styles.flowSteps} aria-label={`${activeTab.label} steps`}>
                  {activeTab.steps.map((step, idx) => (
                    <span key={step} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span className={styles.flowStep}>{step}</span>
                      {idx < activeTab.steps.length - 1 ? (
                        <span className={styles.flowArrow} aria-hidden="true">
                          -&gt;
                        </span>
                      ) : null}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>

        <section className={styles.editorialSection} aria-labelledby="stack-heading">
          <h2 id="stack-heading" className={styles.sectionLabel}>
            Tech Stack
          </h2>
          <div className={styles.sectionContent}>
            <ul className={styles.stackList} aria-label={`${project.title} technology stack`}>
              {project.stack.map((tech) => (
                <li key={tech} className={styles.stackTag}>
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.editorialSection} aria-labelledby="highlights-heading">
          <h2 id="highlights-heading" className={styles.sectionLabel}>
            Highlights
          </h2>
          <div className={styles.sectionContent}>
            <ul className={styles.bulletList}>
              {project.highlights.map((item) => (
                <li key={item} className={styles.bulletItem}>
                  <span className={styles.bulletMark} aria-hidden="true">
                    //
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.editorialSection} aria-labelledby="improve-heading">
          <h2 id="improve-heading" className={styles.sectionLabel}>
            What I&apos;d Improve Next
          </h2>
          <div className={styles.sectionContent}>
            <ul className={styles.bulletList}>
              {improvementItems.map((item) => (
                <li key={item} className={styles.bulletItem}>
                  <span className={styles.bulletMark} aria-hidden="true">
                    //
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {nextProject ? (
        <nav className={styles.nextProjectBar} aria-label="Next project navigation">
          <span className={styles.nextLabel}>Next Project</span>
          <Link to={nextProject.route} className={styles.nextLink}>
            <div>
              <p className={styles.nextTitle}>{nextProject.title}</p>
              <p className={styles.nextSubtitle}>{nextProject.subtitle}</p>
            </div>
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </nav>
      ) : null}
    </article>
  );
}
