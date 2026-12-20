import { jobs, sectionColors } from '../content.js';
import styles from './Experience.module.css';
import stickers from './Sticker.module.css';

// Text still in [square brackets] is an unfilled placeholder: leave it off the page.
const filled = (text) => Boolean(text) && !/^\s*\[/.test(text);

export default function Experience() {
  return (
    <section id="experience" className={styles.section} data-bg={sectionColors.experience} aria-labelledby="experience-title">
      <div className={`${styles.body} lift`}>
        <h2 id="experience-title" className={`${styles.title} display`} data-deal data-splash data-lift="title">
          Experience
        </h2>
        <div>
          {jobs.map((job) => {
            const summary = filled(job.summary) ? job.summary : '';
            const points = job.points.filter(filled);
            const hasMain = Boolean(summary) || points.length > 0;
            // With no points written, the technologies take their place under the summary.
            const tagsInMain = hasMain && points.length === 0;
            const stack = job.stack.length > 0 && (
              <ul className={styles.stack} data-deal aria-label={`Technologies used at ${job.company}`}>
                {job.stack.map((tech) => (
                  <li key={tech} data-splash="small" data-lift="tag">{tech}</li>
                ))}
              </ul>
            );
            const note = job.note && (
              <p className={`${stickers.sticker} ${stickers.seafoam} ${styles.note}`} style={{ '--t': '-2deg' }} data-splash>
                {job.note}
              </p>
            );
            return (
              <article key={job.company} className={`${styles.job} ${tagsInMain && note && job.impact.length === 0 ? styles.noteOnly : ''}`}>
                <header className={styles.head} data-deal>
                  <h3 className={`${styles.name} display`} data-splash data-lift="title">{job.company}</h3>
                  <p className={styles.role}>
                    {[job.role, job.location, job.dates].filter(Boolean).map((part, i) => (
                      <span key={part} className={i === 0 ? styles.title3 : styles.meta}>
                        {part}
                      </span>
                    ))}
                  </p>
                  {/* With nothing written yet the note stands in for the details; otherwise it takes the numbers' place. */}
                  {!hasMain && note}
                </header>
                {hasMain && (
                  <div className={styles.main}>
                    {summary && <p className={styles.summary} data-deal>{summary}</p>}
                    {points.length > 0 && (
                      <ul className={styles.points}>
                        {points.map((point) => (
                          <li key={point} data-deal data-splash>{point}</li>
                        ))}
                      </ul>
                    )}
                    {tagsInMain && stack}
                  </div>
                )}
                <div className={styles.side}>
                  {hasMain && job.impact.length === 0 && note && <div className={styles.noteSlot} data-deal>{note}</div>}
                  {job.impact.length > 0 && (
                    <ul className={styles.impact} aria-label="Impact">
                      {job.impact.map((item) => (
                        <li key={item.value} data-deal data-splash>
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
                      {hasMain && note && <li className={styles.noteItem} data-deal>{note}</li>}
                    </ul>
                  )}
                  {!tagsInMain && stack}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
