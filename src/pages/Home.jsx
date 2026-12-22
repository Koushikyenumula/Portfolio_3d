import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import ExperienceStrip from '../components/ExperienceStrip';
import ProjectsShowcase from '../components/ProjectsShowcase';
import SkillsMatrix from '../components/SkillsMatrix';
import CredentialsRow from '../components/CredentialsRow';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { usePortfolioStore } from '../store/usePortfolioStore';

const SECTION_IDS = ['experience', 'projects', 'skills', 'credentials'];

export default function Home() {
  const { hash } = useLocation();
  const setActiveSection = usePortfolioStore((state) => state.setActiveSection);

  useEffect(() => {
    document.title = `${PORTFOLIO_PROFILE.name} — ${PORTFOLIO_PROFILE.headline}`;
  }, []);

  useEffect(() => {
    const hashId = hash ? hash.slice(1) : '';
    if (SECTION_IDS.includes(hashId)) {
      setActiveSection(hashId);
    }
  }, [hash, setActiveSection]);

  useEffect(() => {
    let rafId = null;
    let allowHashClear = !window.location.hash;

    const enableClearTimer = window.setTimeout(() => {
      allowHashClear = true;
    }, 650);

    const updateActiveSection = (fromUserScroll = false) => {
      rafId = null;
      const scrollTop = window.scrollY;

      if (scrollTop < 48) {
        setActiveSection(null);
        if (fromUserScroll && allowHashClear && window.location.hash) {
          window.history.replaceState(null, '', window.location.pathname);
        }
        return;
      }

      const nearBottom =
        window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveSection(SECTION_IDS[SECTION_IDS.length - 1]);
        return;
      }

      const threshold = Math.max(180, window.innerHeight * 0.34);
      let current = null;

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => updateActiveSection(true));
    };

    const initTimer = window.setTimeout(() => updateActiveSection(false), 120);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.clearTimeout(enableClearTimer);
      window.clearTimeout(initTimer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      setActiveSection(null);
    };
  }, [setActiveSection]);

  return (
    <>
      <Hero />
      <ExperienceStrip />
      <ProjectsShowcase />
      <SkillsMatrix />
      <CredentialsRow />
    </>
  );
}
