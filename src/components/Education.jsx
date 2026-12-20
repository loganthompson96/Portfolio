import { education, sectionColors } from '../content.js';
import BananaSlug from './BananaSlug.jsx';
import styles from './Education.module.css';

export default function Education() {
  return (
    <section id="education" className={styles.section} data-bg={sectionColors.education} aria-labelledby="education-title">
      <div className={`${styles.body} lift`}>
        <div className={styles.text}>
          <h2 id="education-title" className={`${styles.title} display`} data-deal data-splash data-lift="title">
            Education
          </h2>
          <ul className={styles.schools}>
            {education.map(({ school, study, dates }) => (
              <li key={school} data-deal>
                <h3 className={`${styles.school} display`} data-splash data-lift="title">{school}</h3>
                <p className={styles.study}>
                  <span className={styles.field}>{study}</span>
                  <span>{dates}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
        <BananaSlug />
      </div>
    </section>
  );
}
