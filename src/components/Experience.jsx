import { jobs, sectionColors } from '../content.js';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <section id="experience" className={styles.section} data-bg={sectionColors.experience} aria-labelledby="experience-title">
      <div className={`${styles.body} lift`} data-rise>
        <h2 id="experience-title" className={`${styles.title} display`}>
          Experience
        </h2>
        <div>
          {jobs.map((job) => (
            <article key={job.company} className={styles.job}>
              <header className={styles.head}>
                <p className={styles.dates}>{job.dates}</p>
                <h3 className={`${job.longName ? styles.nameLong : styles.name} display`}>{job.company}</h3>
                <p className={styles.role}>
                  {[job.role, job.location].filter(Boolean).map((part, i) => (
                    <span key={part} className={i === 0 ? styles.title3 : styles.meta}>
                      {part}
                    </span>
                  ))}
                </p>
              </header>
              <div className={styles.main}>
                <p className={styles.summary}>{job.summary}</p>
                {job.points.length > 0 && (
                  <ul className={styles.points}>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
              <div className={styles.side}>
                {job.impact.length > 0 && (
                  <ul className={styles.impact} aria-label="Impact">
                    {job.impact.map((item) => (
                      <li key={item.value}>
                        <span className={`${styles.value} display`}>{item.value}</span> <span className={styles.label}>{item.label}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {job.stack.length > 0 && (
                  <ul className={styles.stack} aria-label={`Technologies used at ${job.company}`}>
                    {job.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
