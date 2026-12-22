import { ArrowUpRight } from 'lucide-react';
import { CREDENTIALS } from '../data/credentials';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import styles from './CredentialsRow.module.css';

export default function CredentialsRow() {
  const { ref: revealRef, isVisible } = useRevealOnScroll();

  return (
    <section
      ref={revealRef}
      id="credentials"
      className={`${styles.section} revealSection ${isVisible ? 'revealVisible' : ''}`}
      aria-labelledby="credentials-heading"
    >
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>Achievements</p>
          <h2 id="credentials-heading" className={styles.heading}>
            Certifications &amp; Hackathons
          </h2>
        </div>

        <ul className={styles.list}>
          {CREDENTIALS.map((item) => (
            <li key={item.id} className={styles.item}>
              <div className={styles.itemTop}>
                <span className={styles.category}>{item.category}</span>
                {item.issuer ? <span className={styles.issuer}>{item.issuer}</span> : null}
              </div>

              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.detail}>{item.detail}</p>

              {item.url ? (
                <a
                  href={item.url}
                  className={styles.extLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Verify</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
