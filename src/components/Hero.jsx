import { Suspense, lazy, useState } from 'react';
import { ArrowRight, FileDown, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { useWebglCapability } from '../hooks/useWebglCapability';
import { usePortfolioStore } from '../store/usePortfolioStore';
import HeroStaticSvg from './HeroStaticSvg';
import MeshMicroBadge from './MeshMicroBadge';
import SceneErrorBoundary from './SceneErrorBoundary';
import styles from './Hero.module.css';

const HeroCanvas = lazy(() => import('../scene/HeroCanvas'));

export default function Hero() {
  const { name, headline, links } = PORTFOLIO_PROFILE;
  const { resumePdfUrl } = links;

  const liteMode = usePortfolioStore((state) => state.liteMode);
  const { webglSupported, prefersReducedMotion } = useWebglCapability();
  const [webglFailed, setWebglFailed] = useState(false);

  const shouldMount3d = !liteMode && webglSupported && !prefersReducedMotion && !webglFailed;

  const hintText = shouldMount3d
    ? 'Click any layer above or slab in 3D to explore my stack.'
    : 'Click any layer above to explore my stack.';

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>Hyderabad · Java &amp; Full-Stack</span>
          </p>

          <h1 id="hero-heading" className={styles.title}>
            {name}
          </h1>

          <p className={styles.positioning}>{headline}</p>

          <p className={styles.lead}>
            I build Java &amp; Spring Boot backend services and full-stack web apps. Currently a Java
            Backend Intern &amp; Trainer at CogFocus, and a 2027 B.Tech ECE student at IARE,
            Hyderabad.
          </p>

          <div className={styles.ctas}>
            <a href="#projects" className={styles.primaryCta}>
              <span>View Projects</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>

            {resumePdfUrl ? (
              <a
                href={resumePdfUrl}
                className={styles.secondaryCta}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileDown size={16} aria-hidden="true" />
                <span>Download CV</span>
              </a>
            ) : (
              <a href="#contact" className={styles.secondaryCta}>
                <Mail size={16} aria-hidden="true" />
                <span>Get in Touch</span>
              </a>
            )}
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.meshStage}>
            {shouldMount3d ? (
              <SceneErrorBoundary
                onError={() => setWebglFailed(true)}
                fallback={<HeroStaticSvg embedded />}
              >
                <Suspense fallback={<HeroStaticSvg embedded />}>
                  <HeroCanvas
                    prefersReducedMotion={prefersReducedMotion}
                    onFallback={() => setWebglFailed(true)}
                    fallback={<HeroStaticSvg embedded />}
                  />
                </Suspense>
              </SceneErrorBoundary>
            ) : (
              <HeroStaticSvg embedded />
            )}
          </div>

          <p className={styles.meshCaption}>Hover or select layers to inspect.</p>

          <div className={styles.controlDock}>
            <MeshMicroBadge hint={hintText} />
          </div>
        </div>
      </div>
    </section>
  );
}
