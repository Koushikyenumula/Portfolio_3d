import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FileDown, Mail, Menu, X } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { usePortfolioStore } from '../store/usePortfolioStore';
import styles from './Navbar.module.css';

const NAV_ITEMS = [
  { id: 'experience', label: 'Experience', href: '/#experience' },
  { id: 'projects', label: 'Projects', href: '/#projects' },
  { id: 'skills', label: 'Skills', href: '/#skills' },
  { id: 'credentials', label: 'Credentials', href: '/#credentials' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hoveredNavId, setHoveredNavId] = useState(null);
  const [plateMetrics, setPlateMetrics] = useState({ left: 0, width: 0, visible: false });

  const { pathname, hash } = useLocation();
  const liteMode = usePortfolioStore((state) => state.liteMode);
  const activeSection = usePortfolioStore((state) => state.activeSection);
  const setActiveSection = usePortfolioStore((state) => state.setActiveSection);
  const toggleLiteMode = usePortfolioStore((state) => state.toggleLiteMode);

  const menuButtonRef = useRef(null);
  const drawerRef = useRef(null);
  const navRailRef = useRef(null);
  const navLinkRefs = useRef({});
  const wasOpenRef = useRef(false);

  const { email, resumePdfUrl } = PORTFOLIO_PROFILE.links;

  const targetSectionId =
    pathname === '/' ? hoveredNavId || activeSection : null;

  const updatePlateMetrics = useCallback(() => {
    const railNode = navRailRef.current;
    const targetNode = targetSectionId ? navLinkRefs.current[targetSectionId] : null;

    if (!railNode || !targetNode) {
      setPlateMetrics((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }

    setPlateMetrics({
      left: targetNode.offsetLeft,
      width: targetNode.offsetWidth,
      visible: true,
    });
  }, [targetSectionId]);

  useLayoutEffect(() => {
    updatePlateMetrics();
  }, [updatePlateMetrics]);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 8);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 768) {
        setDrawerOpen(false);
      }
      updatePlateMetrics();
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [updatePlateMetrics]);

  useEffect(() => {
    if (!drawerOpen) {
      if (wasOpenRef.current) {
        menuButtonRef.current?.focus();
      }
      wasOpenRef.current = false;
      return undefined;
    }

    wasOpenRef.current = true;
    const drawerNode = drawerRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

    const focusables = drawerNode
      ? Array.from(drawerNode.querySelectorAll(focusableSelector))
      : [];

    if (focusables.length > 0) {
      focusables[0].focus();
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        setDrawerOpen(false);
        return;
      }

      if (event.key === 'Tab' && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen]);

  const handleNavClick = (sectionId) => {
    setDrawerOpen(false);
    setActiveSection(sectionId);
    if (pathname === '/' && hash === `#${sectionId}`) {
      document.getElementById(sectionId)?.scrollIntoView({ block: 'start' });
    }
  };

  const handleBrandClick = () => {
    setDrawerOpen(false);
    setActiveSection(null);
    if (pathname === '/') {
      window.scrollTo({ top: 0 });
    }
  };

  const isPreviewOnly = Boolean(hoveredNavId) && hoveredNavId !== activeSection;

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.brand} onClick={handleBrandClick}>
          <svg
            className={styles.brandIcon}
            viewBox="0 0 18 18"
            aria-hidden="true"
          >
            <polygon
              points="9,11 16,13.8 9,16.6 2,13.8"
              fill="#181A14"
              stroke="#2A2E24"
              strokeWidth="1"
            />
            <polygon
              points="9,7 16,9.8 9,12.6 2,9.8"
              fill="#181A14"
              stroke="#BED9F4"
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            <g className={styles.brandTopSlab}>
              <polygon
                points="9,2.5 16,5.3 9,8.1 2,5.3"
                fill="#1F221A"
                stroke="#BED9F4"
                strokeWidth="1.2"
              />
              <circle cx="9" cy="5.3" r="1.15" fill="#6EE7B7" />
            </g>
          </svg>
          <span>{PORTFOLIO_PROFILE.name}</span>
        </Link>

        <nav
          ref={navRailRef}
          className={styles.desktopNav}
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredNavId(null)}
        >
          <span
            aria-hidden="true"
            className={`${styles.navPlate} ${
              plateMetrics.visible ? styles.navPlateVisible : ''
            } ${isPreviewOnly ? styles.navPlatePreview : ''}`}
            style={{
              width: `${plateMetrics.width}px`,
              transform: `translate3d(${plateMetrics.left}px, 0, 0)`,
            }}
          />

          {NAV_ITEMS.map((item) => {
            const isActive = pathname === '/' && activeSection === item.id;
            return (
              <Link
                key={item.href}
                ref={(el) => {
                  navLinkRefs.current[item.id] = el;
                }}
                to={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                onMouseEnter={() => setHoveredNavId(item.id)}
                onClick={() => handleNavClick(item.id)}
              >
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className={styles.actions}>
          {email ? (
            <a
              href={`mailto:${email}`}
              className={styles.iconLink}
              aria-label={`Email ${PORTFOLIO_PROFILE.name}`}
              title={`Email ${PORTFOLIO_PROFILE.name}`}
            >
              <Mail size={16} aria-hidden="true" />
            </a>
          ) : null}

          <button
            type="button"
            className={styles.modeToggle}
            aria-pressed={liteMode}
            onClick={toggleLiteMode}
            aria-label={
              liteMode
                ? 'Lite 2D mode active. Activate to enable 3D service mesh.'
                : '3D mode active. Activate to switch to Lite 2D static schematic.'
            }
          >
            <span className={styles.modeDot} aria-hidden="true" />
            <span>{liteMode ? 'Lite 2D' : '3D On'}</span>
          </button>

          {resumePdfUrl ? (
            <a
              href={resumePdfUrl}
              className={styles.cvLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileDown size={14} aria-hidden="true" />
              <span>CV</span>
            </a>
          ) : null}

          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            {drawerOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {drawerOpen ? (
        <div
          className={styles.drawerBackdrop}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setDrawerOpen(false);
            }
          }}
        >
          <div
            ref={drawerRef}
            id="mobile-nav-drawer"
            className={styles.drawer}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className={styles.drawerHeader}>
              <span className={styles.drawerTitle}>Navigation</span>
              <button
                type="button"
                className={styles.menuButton}
                aria-label="Close navigation menu"
                onClick={() => setDrawerOpen(false)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className={styles.drawerLinks}>
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === '/' && activeSection === item.id;
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`${styles.drawerLink} ${isActive ? styles.drawerLinkActive : ''}`}
                    onClick={() => handleNavClick(item.id)}
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true">-&gt;</span>
                  </Link>
                );
              })}
            </nav>

            {(email || resumePdfUrl) ? (
              <div className={styles.drawerExtras}>
                {email ? (
                  <a
                    href={`mailto:${email}`}
                    className={styles.drawerLink}
                    onClick={() => setDrawerOpen(false)}
                  >
                    <span>Email</span>
                    <Mail size={16} aria-hidden="true" />
                  </a>
                ) : null}

                {resumePdfUrl ? (
                  <a
                    href={resumePdfUrl}
                    className={styles.drawerLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setDrawerOpen(false)}
                  >
                    <span>Download CV</span>
                    <FileDown size={16} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </header>
  );
}
