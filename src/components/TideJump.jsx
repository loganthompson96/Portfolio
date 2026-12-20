import { useEffect } from 'react';
import { settle } from '../lib/motion.js';

/** Whether you're already in a section: it's across the middle of the screen, or the page can't scroll any nearer to it. */
function isHere(section) {
  const { top, bottom } = section.getBoundingClientRect();
  const middle = window.innerHeight / 2;
  if (top <= middle && bottom > middle) return true;
  const furthest = document.documentElement.scrollHeight - window.innerHeight;
  return Math.abs(Math.min(window.scrollY + top, furthest) - window.scrollY) < 4;
}

/**
 * Jumping to a section from a link (the bar, the phone menu, the name sticker) doesn't cut
 * straight there. The browser snapshots the screen before and after the jump, and the new
 * screen, the section itself, rises over the old one behind a wave edge (the tide styles in
 * global.css). A section above you comes down from the top instead. A link to the section you're
 * already in just glides back to its top. Browsers without view transitions, and Reduce Motion,
 * jump as usual.
 */
export default function TideJump() {
  useEffect(() => {
    let busy = false;
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.('a[href^="#"]');
      const hash = link?.getAttribute('href');
      const target = hash && hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
      // Only whole sections, which carry their colour in data-bg.
      if (!target?.dataset.bg || !document.startViewTransition) return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
      e.preventDefault();
      if (busy) return;
      if (isHere(target)) {
        if (window.location.hash !== hash) window.history.pushState(null, '', hash);
        target.scrollIntoView?.({ block: 'start', behavior: 'smooth' });
        return;
      }
      busy = true;
      const root = document.documentElement;
      // A section above you comes down from the top instead.
      const above = target.getBoundingClientRect().top < 0;
      root.classList.add('tide');
      root.classList.toggle('tide-down', above);
      // The same jump the link would have made, history and focus point included.
      const jump = () => {
        if (window.location.hash === hash) target.scrollIntoView?.({ block: 'start' });
        else window.location.hash = hash;
        settle();
      };
      const done = () => {
        root.classList.remove('tide', 'tide-down');
        busy = false;
      };
      const transition = document.startViewTransition(jump);
      transition.finished.then(done, done);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
