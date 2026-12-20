import { useEffect, useRef } from 'react';
import portrait from '../assets/portrait.png';
import { person, sectionColors } from '../content.js';
import Icon from './Icon.jsx';
import styles from './Hero.module.css';
import stickers from './Sticker.module.css';

// Each letter falls (or, on the second line, rises) in at its own tilt.
const TILTS = [8, -11, 14, -17, 9, -12, 15, -18];

// The same links, in the same order, as the cards in Say hello. Resume is the main one, so it's black.
const QUICK = [
  { href: person.resumePage, label: 'View my resume', icon: 'doc', color: 'black', tilt: '-3deg' },
  { href: `mailto:${person.email}`, label: 'Email me', icon: 'mail', color: 'sand', tilt: '2deg' },
  { href: person.github, label: 'GitHub', icon: 'code', color: 'teal', tilt: '-2deg', external: true },
  { href: person.linkedin, label: 'LinkedIn', icon: 'linkedin', color: '', tilt: '3deg', external: true },
];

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
                <span
                  key={i}
                  className={styles.letter}
                  style={{ '--i': i, '--r': `${TILTS[i % TILTS.length]}deg` }}
                  data-splash
                >
                  {letter}
                </span>
              );
            })}
          </span>
        ))}
      </h1>
      {/* On a phone the photo, card and links are dealt in like the rest of the page. */}
      <img className={styles.me} src={portrait} alt={person.name} width="400" height="600" data-deal="narrow" data-splash />
      {/* After the photo, so on a phone the card can tuck over its bottom edge. */}
      <p className={styles.intro} data-deal="narrow" data-splash>{person.intro}</p>
      <nav className={styles.cta} aria-label="Quick links">
        {QUICK.map(({ href, label, icon, color, tilt, external }) => (
          <a
            key={label}
            className={`${stickers.sticker} ${color ? stickers[color] : ''}`}
            style={{ '--t': tilt }}
            href={href}
            data-deal="narrow"
            data-splash
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <Icon name={icon} />
            {label}
          </a>
        ))}
      </nav>
    </section>
  );
}
