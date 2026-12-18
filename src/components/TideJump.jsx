import { useEffect, useRef, useState } from 'react';
import styles from './TideJump.module.css';

// How long the tide takes to cover the screen, and to pull away again. Keep in step with TideJump.module.css.
export const RISE_MS = 520;
export const CLEAR_MS = 560;

// One wave edge, drawn twice across so it can drift sideways while the tide moves.
const WAVE = 'M0 30 C60 6 120 6 180 30 S300 54 360 30 S480 6 540 30 S660 54 720 30 V60 H0 Z';

/**
 * Jumping to a section from a link (the bar, the phone menu, the name sticker) doesn't cut
 * straight there. The section's colour rolls up the screen on a wave, the page moves to it
 * underneath, and the tide pulls away off the top. With Reduce Motion on, links jump as usual.
 */
export default function TideJump() {
  const [tide, setTide] = useState(null);
  const busy = useRef(false);

  useEffect(() => {
    const timers = [];
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.('a[href^="#"]');
      const hash = link?.getAttribute('href');
      const target = hash && hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
      // Only whole sections, which carry their colour in data-bg.
      if (!target?.dataset.bg) return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
      e.preventDefault();
      if (busy.current) return;
      busy.current = true;
      setTide({ color: target.dataset.bg, phase: 'rise' });
      timers.push(
        setTimeout(() => {
          // Behind the tide: the same jump the link would have made, history and focus point included.
          if (window.location.hash === hash) target.scrollIntoView?.({ block: 'start' });
          else window.location.hash = hash;
          setTide((t) => t && { ...t, phase: 'clear' });
        }, RISE_MS),
        setTimeout(() => {
          setTide(null);
          busy.current = false;
        }, RISE_MS + CLEAR_MS),
      );
    };
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (!tide) return null;
  return (
    <div className={`${styles.tide} ${styles[tide.phase]}`} style={{ '--tide': tide.color }} aria-hidden="true" data-testid="tide">
      <svg className={`${styles.wave} ${styles.top}`} viewBox="0 0 1440 60" preserveAspectRatio="none">
        <path d={WAVE} />
        <path d={WAVE} transform="translate(720 0)" />
      </svg>
      <svg className={`${styles.wave} ${styles.bottom}`} viewBox="0 0 1440 60" preserveAspectRatio="none">
        <path d={WAVE} />
        <path d={WAVE} transform="translate(720 0)" />
      </svg>
    </div>
  );
}
