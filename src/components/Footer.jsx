import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, FileDown, Mail, Printer } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import styles from './Footer.module.css';

export default function Footer() {
  const { name, headline, availability, education, links } = PORTFOLIO_PROFILE;
  const { email, githubUrl, linkedinUrl, resumePdfUrl } = links;
  const [copied, setCopied] = useState(false);

  const currentYear = new Date().getFullYear();

  useEffect(() => {
    if (!copied) {
      return undefined;
    }
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyEmail = async () => {
    if (!email || typeof navigator === 'undefined' || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.identity}>
            <p className={styles.name}>{name}</p>
            <p className={styles.role}>
              {headline} · {education.location}
            </p>
            {availability.active ? (
              <p className={styles.availability}>
                <span className={styles.liveDot} aria-hidden="true" />
                <span>{availability.label}</span>
              </p>
            ) : null}
          </div>

          <div className={styles.linksGroup} aria-label="Direct contact and profiles">
            {email ? (
              <>
                <a href={`mailto:${email}`} className={styles.linkItem}>
                  <Mail size={14} aria-hidden="true" />
                  <span>{email}</span>
                </a>
                <button
                  type="button"
                  className={`${styles.linkButton} ${copied ? styles.linkButtonCopied : ''}`}
                  onClick={handleCopyEmail}
                  aria-live="polite"
                >
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  <span>{copied ? 'Copied!' : 'Copy Email'}</span>
                </button>
              </>
            ) : null}

            {githubUrl ? (
              <a
                href={githubUrl}
                className={styles.linkItem}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>GitHub</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ) : null}

            {linkedinUrl ? (
              <a
                href={linkedinUrl}
                className={styles.linkItem}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ) : null}

            {resumePdfUrl ? (
              <a
                href={resumePdfUrl}
                className={styles.linkItem}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileDown size={14} aria-hidden="true" />
                <span>Download CV</span>
              </a>
            ) : null}

            <button
              type="button"
              className={styles.linkButton}
              onClick={() => window.print()}
            >
              <Printer size={14} aria-hidden="true" />
              <span>Print Page</span>
            </button>
          </div>
        </div>

        <div className={styles.metaBar}>
          <p>© {currentYear} {name}. All rights reserved.</p>
          <p className={styles.a11yNote}>
            Use the 3D On / Lite 2D toggle in the header to switch views.
          </p>
        </div>
      </div>
    </footer>
  );
}
