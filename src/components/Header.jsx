import { useEffect, useRef, useState } from 'react';
import { person, sectionColors } from '../content.js';
import Icon from './Icon.jsx';
import styles from './Header.module.css';
import stickers from './Sticker.module.css';

const SECTIONS = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
];

// The phone menu: every section of the page, as big stickers. Resume, email, GitHub and LinkedIn are by the photo and in Say hello.
const MENU = [...SECTIONS.map((s) => ({ href: `#${s.id}`, label: s.label })), { href: '#contact', label: 'Say hello' }];
const MENU_COLORS = ['', 'coral', '', 'teal'];

export default function Header() {
  const barRef = useRef(null);
  const menuButtonRef = useRef(null);
  const closeRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [under, setUnder] = useState(sectionColors.top);
  const [current, setCurrent] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Once you scroll, the bar fills with the colour of the section beneath it and tags the one you're reading.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 30);
      const edge = barRef.current?.getBoundingClientRect().bottom ?? 0;
      const beneath = Array.from(document.querySelectorAll('[data-bg]')).find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= edge && r.bottom > edge;
      });
      if (beneath) setUnder(beneath.dataset.bg);
      // Say hello is too short to reach the top of the screen, so it counts once it fills the lower half,
      // or the page has reached its end. Nothing in the bar is tagged then: Say hello is the sticker.
      const contact = document.getElementById('contact')?.getBoundingClientRect();
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const onContact = atEnd || (contact && contact.top <= window.innerHeight / 2);
      const reading = onContact
        ? null
        : SECTIONS.find(({ id }) => {
            const r = document.getElementById(id)?.getBoundingClientRect();
            return r && r.top <= 140 && r.bottom > 140;
          });
      setCurrent(reading ? reading.id : null);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // While the menu is open the page behind it stays put, and Escape closes it.
  useEffect(() => {
    if (!menuOpen) return undefined;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  const tone = under === sectionColors.projects ? styles.dark : under === sectionColors.education ? styles.sandy : '';

  return (
    <>
      <header
        ref={barRef}
        className={`${styles.bar} ${scrolled ? styles.scrolled : ''} ${tone}`}
        style={{ '--under': under }}
      >
        <div className={styles.inner}>
          <a href="#top" className={stickers.sticker} style={{ '--t': '-2deg' }} data-splash>
            {person.name}
          </a>
          <nav aria-label="Sections" className={styles.nav}>
            {SECTIONS.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className={current === id ? styles.on : ''}
                aria-current={current === id ? 'location' : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <a href="#contact" className={`${stickers.sticker} ${stickers.coral} ${styles.hello}`} style={{ '--t': '2deg' }} data-splash>
            <Icon name="hello" size={18} />
            Say hello
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className={`${stickers.sticker} ${styles.menuButton}`}
            style={{ '--t': '2deg' }}
            aria-expanded={menuOpen}
            aria-controls="menu"
            onClick={() => setMenuOpen(true)}
            data-splash
          >
            <Icon name="menu" size={18} />
            Menu
          </button>
        </div>
      </header>
      {menuOpen && (
        <div id="menu" className={styles.menu} role="dialog" aria-modal="true" aria-label="Menu">
          <div className={styles.menuTop}>
            <a href="#top" className={stickers.sticker} style={{ '--t': '-2deg' }} data-splash onClick={() => setMenuOpen(false)}>
              {person.name}
            </a>
            <button ref={closeRef} type="button" className={`${stickers.sticker} ${stickers.black}`} style={{ '--t': '2deg' }} onClick={closeMenu} data-splash>
              Close
            </button>
          </div>
          <nav aria-label="Sections" className={styles.menuLinks}>
            {MENU.map(({ href, label }, i) => (
              <a
                key={label}
                href={href}
                className={`${stickers.sticker} ${stickers.big} display ${MENU_COLORS[i] ? stickers[MENU_COLORS[i]] : ''}`}
                style={{ '--t': `${[-3, 2, -2, 3, -1.5, 2.5, -2.5][i]}deg` }}
                onClick={() => setMenuOpen(false)}
                data-splash
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
