import { useEffect, useRef } from 'react';
import { jobs, sectionColors } from '../content.js';
import styles from './Experience.module.css';
import JobArt from './JobArt.jsx';

export default function Experience() {
  const listRef = useRef(null);

  // Each job's drawing drives in from the left as the job scrolls into view.
  useEffect(() => {
    const list = listRef.current;
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (still || typeof IntersectionObserver !== 'function') return undefined;
    const items = Array.from(list.children);
    list.dataset.reveal = 'true';
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.dataset.in = 'true';
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.35 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className={styles.section} data-bg={sectionColors.experience} aria-labelledby="experience-title">
      <div className={`${styles.body} lift`} data-rise>
        <h2 id="experience-title" className={`${styles.title} display`}>
          Experience
        </h2>
        <div ref={listRef}>
          {jobs.map((job) => (
            <article key={job.company} className={styles.job}>
              <div>
                <p className={styles.dates}>{job.dates}</p>
                <div className={styles.art}>
                  <JobArt kind={job.art} />
                </div>
              </div>
              <div>
                <h3 className={`${job.longName ? styles.nameLong : styles.name} display`}>{job.company}</h3>
                <p className={styles.role}>{job.role}</p>
              </div>
              <div className={styles.detail}>
                <p className={styles.summary}>{job.summary}</p>
                <ul className={styles.points}>
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
