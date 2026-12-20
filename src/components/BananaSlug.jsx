import { useRef } from 'react';
import { lap, splat } from '../lib/slug.js';
import styles from './BananaSlug.module.css';

// What he does when clicked, in turn.
const TRICKS = [splat, lap];

/**
 * UC Santa Cruz's mascot, inching along its own slime trail. Click him and he either splats slime
 * all over the section or speeds off one side and back in from the other. With Reduce Motion on
 * he's only a picture. The goo layer fills the positioned box he's placed in, out to the screen's sides.
 */
export default function BananaSlug() {
  const slugRef = useRef(null);
  const buttonRef = useRef(null);
  const gooRef = useRef(null);
  const clicks = useRef(0);
  const busy = useRef(false);
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  const perform = async () => {
    if (busy.current || !buttonRef.current.animate) return;
    busy.current = true;
    // He stops inching about, so he sets off from where he'll come back to.
    slugRef.current.dataset.busy = '';
    try {
      await TRICKS[clicks.current++ % TRICKS.length](buttonRef.current, gooRef.current);
    } finally {
      busy.current = false;
      delete slugRef.current?.dataset.busy;
    }
  };

  const drawing = (
  <svg viewBox="0 0 440 170" {...(still ? { role: 'img', 'aria-label': 'A banana slug crawling' } : { 'aria-hidden': true })} className={styles.svg}>
    <path d="M10 150 L 330 150" stroke="rgb(0 0 0 / 0.18)" strokeWidth="6" strokeLinecap="round" fill="none" />
    <g className={styles.body}>
      <path
        d="M24 142 C 70 118, 150 112, 230 116 C 300 119, 346 106, 374 82 C 392 66, 414 74, 410 96 C 404 122, 364 140, 300 144 L 40 148 C 26 148, 16 146, 24 142 Z"
        fill="#FDC700"
        stroke="#000000"
        strokeWidth="3"
      />
      <ellipse cx="316" cy="104" rx="58" ry="24" fill="#E8B400" />
      <ellipse cx="150" cy="128" rx="7" ry="4" fill="#7A5A00" />
      <ellipse cx="206" cy="124" rx="9" ry="5" fill="#7A5A00" />
      <ellipse cx="300" cy="100" rx="8" ry="4" fill="#7A5A00" />
      <ellipse cx="96" cy="136" rx="6" ry="3" fill="#7A5A00" />
      <g className={styles.stalk}>
        <path d="M392 78 L 404 34" stroke="#FDC700" strokeWidth="7" strokeLinecap="round" />
        <circle cx="405" cy="31" r="7" fill="#000000" />
      </g>
      <g className={`${styles.stalk} ${styles.late}`}>
        <path d="M380 80 L 382 38" stroke="#FDC700" strokeWidth="7" strokeLinecap="round" />
        <circle cx="382" cy="35" r="7" fill="#000000" />
      </g>
      <path d="M408 96 L 432 90" stroke="#FDC700" strokeWidth="5" strokeLinecap="round" />
    </g>
  </svg>
  );

  return (
    <>
      <div ref={slugRef} className={styles.slug} data-deal>
        {still ? (
          drawing
        ) : (
          <button ref={buttonRef} type="button" className={styles.button} aria-label="Banana slug" onClick={perform}>
            {drawing}
          </button>
        )}
      </div>
      <div ref={gooRef} className={styles.goo} aria-hidden="true" />
    </>
  );
}
