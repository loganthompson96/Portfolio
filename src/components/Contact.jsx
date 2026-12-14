import { person, sectionColors } from '../content.js';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <footer id="contact" className={styles.contact} data-bg={sectionColors.contact}>
      <div className={`${styles.body} lift`} data-rise>
        <h2 className={`${styles.title} display`}>Say hello</h2>
        <div className={styles.links}>
          <a href={`mailto:${person.email}`}>{person.email}</a>
          <a href={person.github}>{person.github.replace('https://', '')}</a>
          <a href={person.linkedin}>{person.linkedin.replace('https://www.', '').replace(/\/$/, '')}</a>
        </div>
        <div className={styles.resume}>
          <a className={styles.button} href={person.resume} target="_blank" rel="noopener">
            View my resume
          </a>
          <a href={person.resume} download="Logan-Thompson-Resume.pdf">
            Download the PDF
          </a>
        </div>
      </div>
    </footer>
  );
}
