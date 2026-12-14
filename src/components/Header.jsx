import { person } from '../content.js';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={`${styles.header} lift`}>
      <a href="#top" className={styles.name}>
        {person.name}
      </a>
      <nav aria-label="Sections" className={styles.nav}>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href={person.resume} target="_blank" rel="noopener">
          Resume
        </a>
        <a href={person.github}>GitHub</a>
        <a href={person.linkedin}>LinkedIn</a>
      </nav>
      <a href="#contact" className={styles.hello}>
        Say hello
      </a>
    </header>
  );
}
