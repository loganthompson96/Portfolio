import { useEffect, useRef } from 'react';
import portrait from '../assets/portrait.png';
import { person, sectionColors } from '../content.js';
import styles from './Hero.module.css';

// Each letter falls (or, on the second line, rises) in at its own tilt.
const TILTS = [8, -11, 14, -17, 9, -12, 15, -18];

export default function Hero() {
  const wordRef = useRef(null);

  // The two lines part sideways as you scroll away.
  useEffect(() => {
    const word = wordRef.current;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const [first, second] = word.children;
    const onScroll = () => {
      const y = Math.min(window.scrollY, window.innerHeight);
      first.style.transform = `translateX(${-y * 0.6}px)`;
      second.style.transform = `translateX(${y * 0.6}px)`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  let index = 0;
  return (
    <section id="top" className={styles.hero} data-bg={sectionColors.top}>
      <h1 ref={wordRef} className={`${styles.word} display`} aria-label={person.headline.join(' ')}>
        {person.headline.map((line) => (
          <span key={line} className={styles.line} aria-hidden="true">
            {Array.from(line).map((letter) => {
              const i = index++;
              return (
                <span key={i} className={styles.letter} style={{ '--i': i, '--r': `${TILTS[i % TILTS.length]}deg` }}>
                  {letter}
                </span>
              );
            })}
          </span>
        ))}
      </h1>
      <img className={styles.me} src={portrait} alt={person.name} width="400" height="600" />
      <nav className={styles.cta} aria-label="Quick links">
        <a className={styles.dark} href="#projects">
          See my projects
        </a>
        <a href={person.resume} target="_blank" rel="noopener">
          View my resume
        </a>
        <a href={person.github}>GitHub</a>
        <a href={person.linkedin}>LinkedIn</a>
      </nav>
    </section>
  );
}
