import { education, sectionColors } from '../content.js';
import BananaSlug from './BananaSlug.jsx';
import styles from './Education.module.css';

export default function Education() {
  return (
    <section id="education" className={styles.section} data-bg={sectionColors.education} aria-labelledby="education-title">
      <div className={`${styles.body} lift`} data-rise>
        <div className={styles.text}>
          <h2 id="education-title" className={`${styles.title} display`}>
            Education
          </h2>
          <h3 className={`${styles.school} display`}>{education.school}</h3>
          <p className={styles.degree}>{education.degree}</p>
          <p className={styles.blurb}>{education.blurb}</p>
        </div>
        <BananaSlug />
      </div>
    </section>
  );
}
