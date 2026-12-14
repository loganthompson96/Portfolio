import { useEffect, useRef, useState } from 'react';
import { projects, sectionColors } from '../content.js';
import { activeProject, progressFor, screenshotRise, showcaseProgress, waveClip } from '../lib/showcase.js';
import styles from './Projects.module.css';

/** On a narrow or short screen the showcase stops pinning and lists each project in turn. Matches Projects.module.css. */
const NARROW = '(max-width: 820px), (max-height: 600px)';

/**
 * A pinned showcase: the section holds still for one screen-height per project.
 * Project names on the left light up in turn, and each screenshot rises over the last
 * behind a wavy edge, like the waves between sections.
 */
export default function Projects() {
  const sectionRef = useRef(null);
  const layersRef = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const narrow = window.matchMedia?.(NARROW);
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const count = projects.length;

    const sync = () => {
      if (narrow?.matches) return;
      const r = section.getBoundingClientRect();
      const progress = showcaseProgress(r.top, r.height, window.innerHeight);
      const current = activeProject(progress, count);
      setActive(current);
      layersRef.current.forEach((layer, i) => {
        if (!layer || i === 0) return;
        const rise = still ? (i <= current ? 1 : 0) : screenshotRise(progress, i, count);
        layer.style.clipPath = waveClip(rise, progress * count * 6);
        layer.firstChild.style.transform = `translate(-50%, -50%) translateY(${(1 - rise) * 80}px)`;
      });
    };

    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  // A keyboard user tabbing to a project's link is scrolled to that project, so the link is on screen.
  const showProject = (i) => {
    if (window.matchMedia?.(NARROW).matches || i === active) return;
    const section = sectionRef.current;
    const travel = section.offsetHeight - window.innerHeight;
    window.scrollTo({ top: section.offsetTop + progressFor(i, projects.length) * travel + 1 });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={styles.section}
      style={{ '--count': projects.length }}
      data-bg={sectionColors.projects}
      aria-labelledby="projects-title"
    >
      <div className={`${styles.pin} lift`}>
        <div>
          <h2 id="projects-title" className={`${styles.title} display`}>
            Projects
          </h2>
          <ol className={styles.names} aria-hidden="true">
            {projects.map((project, i) => (
              <li key={project.name} className={`display ${i === active ? styles.on : ''}`}>
                {project.name}
              </li>
            ))}
          </ol>
          <div className={styles.descriptions}>
            {projects.map((project, i) => (
              <article
                key={project.name}
                className={`${styles.description} ${i === active ? styles.on : ''}`}
                onFocus={() => showProject(i)}
              >
                <h3 className={`${styles.name} display`}>{project.name}</h3>
                <p className={styles.kind}>{project.kind}</p>
                <p className={styles.text}>{project.description}</p>
                {project.links.length > 0 && (
                  <div className={styles.links}>
                    {project.links.map((link) => (
                      <a key={link.href} href={link.href} aria-label={`${project.name}: ${link.label}`}>
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
                <img
                  className={`${styles.listShot} ${styles[project.shape]}`}
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                />
              </article>
            ))}
          </div>
        </div>
        <div className={styles.stage} aria-hidden="true">
          {projects.map((project, i) => (
            <div
              key={project.name}
              ref={(el) => {
                layersRef.current[i] = el;
              }}
              className={styles.layer}
              style={{ background: project.color, clipPath: i === 0 ? undefined : 'inset(100% 0 0 0)' }}
            >
              <img className={`${styles.shot} ${styles[project.shape]}`} src={project.image} alt="" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
