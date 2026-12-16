import { jobs, sectionColors } from '../content.js';
import styles from './Experience.module.css';
import stickers from './Sticker.module.css';

// Text still in [square brackets] is an unfilled placeholder: leave it off the page.
const filled = (text) => Boolean(text) && !/^\s*\[/.test(text);

export default function Experience() {
  return (
    <section id="experience" className={styles.section} data-bg={sectionColors.experience} aria-labelledby="experience-title">
      <div className={`${styles.body} lift`} data-rise>
        <h2 id="experience-title" className={`${styles.title} display`}>
          Experience
        </h2>
        <div>
          {jobs.map((job) => {
            const summary = filled(job.summary) ? job.summary : '';
            const points = job.points.filter(filled);
            const hasSide = job.impact.length > 0 || job.stack.length > 0;
            return (
              <article key={job.company} className={styles.job}>
                <header className={styles.head}>
                  <h3 className={`${styles.name} display`}>{job.company}</h3>
                  <p className={styles.role}>
                    {[job.role, job.location, job.dates].filter(Boolean).map((part, i) => (
                      <span key={part} className={i === 0 ? styles.title3 : styles.meta}>
                        {part}
                      </span>
                    ))}
                  </p>
                  {!hasSide && job.note && (
                    <p className={`${stickers.sticker} ${stickers.sand} ${styles.note}`} style={{ '--t': '-2deg' }}>
                      {job.note}
                    </p>
                  )}
                </header>
                {(summary || points.length > 0) && (
                  <div className={styles.main}>
                    {summary && <p className={styles.summary}>{summary}</p>}
                    {points.length > 0 && (
                      <ul className={styles.points}>
                        {points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
                <div className={styles.side}>
                  {job.impact.length > 0 && (
                    <ul className={styles.impact} aria-label="Impact">
                      {job.impact.map((item) => (
                        <li key={item.value}>
                          <span className={`${styles.value} display`}>
                            {/* A leading $ is drawn smaller and solid, so the outline doesn't clog it. */}
                            {item.value.startsWith('$') ? (
                              <>
                                <span className={styles.currency}>$</span>
                                {item.value.slice(1)}
                              </>
                            ) : (
                              item.value
                            )}
                          </span> <span className={styles.label}>{item.label}</span>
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
