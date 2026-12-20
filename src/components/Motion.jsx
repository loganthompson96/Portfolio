import { useLayoutEffect, useRef } from 'react';
import { deal, splash } from '../lib/motion.js';
import { NARROW } from '../lib/showcase.js';

/**
 * Two bits of motion for the whole page. Content marked data-deal slides in from alternating
 * sides each time you scroll to its section. A click on anything marked data-splash throws drops
 * from where it landed (a smaller burst for data-splash="small"). With Reduce Motion neither runs, and nothing is ever hidden.
 */
export default function Motion() {
  const layerRef = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    let pressed = null;
    const onDown = (e) => {
      pressed = { x: e.clientX, y: e.clientY };
    };
    const onClick = (e) => {
      const box = e.target.closest?.('[data-splash]');
      if (!box?.animate) return;
      // Pressing Enter on a link clicks it with no position, so splash from its middle.
      const keyed = e.detail === 0;
      // Choosing from the phone menu closes it, and a link that's gone has no middle.
      if (keyed && !box.isConnected) return;
      // Dragging to select a box's text ends in a click too; that isn't a tap on the box.
      if (!keyed && pressed && Math.hypot(e.clientX - pressed.x, e.clientY - pressed.y) > 6) return;
      const r = box.getBoundingClientRect();
      splash(
        layerRef.current,
        keyed ? r.left + r.width / 2 : e.clientX,
        keyed ? r.top + r.height / 2 : e.clientY,
        box.dataset.splash === 'small' ? 0.65 : 1,
      );
      box.animate([{}, { scale: 0.95, offset: 0.3 }, {}], { duration: 260 });
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('click', onClick);

    let observers = [];
    let cards = [];
    const stop = () => {
      observers.forEach((observer) => observer.disconnect());
      for (const el of cards) delete el.dataset.waiting;
    };
    const narrow = window.matchMedia?.(NARROW);
    const start = () => {
      stop();
      // data-deal="narrow" is only for the phone layout, "wide" only for the desktop one.
      const other = narrow?.matches ? 'wide' : 'narrow';
      cards = Array.from(document.querySelectorAll('[data-deal]')).filter((el) => el.dataset.deal !== other);
      const dealer = new IntersectionObserver(
        (entries) =>
          entries
            // Ones the tide already brought in, or that were dealt earlier in this visit, aren't waiting.
            .filter(({ isIntersecting, target }) => isIntersecting && 'waiting' in target.dataset)
            .forEach(({ target }, i) => deal(target, i)),
        // Clear of the bar at the top, and a little way up from the bottom.
        { rootMargin: '-60px 0px -12% 0px' },
      );
      // Once you've moved on to another section, whatever has gone off screen waits again, so it's dealt
      // afresh next time. Nothing replays while you scroll about inside one section.
      let current = null;
      const offScreen = (r) => r.top >= window.innerHeight || r.bottom <= 0;
      const sections = new IntersectionObserver(
        (entries) => {
          current = entries.find((entry) => entry.isIntersecting)?.target ?? current;
          for (const el of cards) {
            if (!current?.contains(el) && offScreen(el.getBoundingClientRect())) el.dataset.waiting = '';
          }
        },
        // The section crossing the middle of the screen is the one you're in.
        { rootMargin: '-50% 0px -50% 0px' },
      );
      const leaver = new IntersectionObserver((entries) => {
        for (const { target, boundingClientRect } of entries) {
          // Off the top or bottom only: a card on its way in starts past the side.
          if (!current?.contains(target) && offScreen(boundingClientRect)) target.dataset.waiting = '';
        }
      });
      for (const el of document.querySelectorAll('[data-bg]')) sections.observe(el);
      for (const el of cards) {
        el.dataset.waiting = '';
        dealer.observe(el);
        leaver.observe(el);
      }
      observers = [dealer, sections, leaver];
    };
    if (window.IntersectionObserver) {
      start();
      narrow?.addEventListener?.('change', start);
    }

    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('click', onClick);
      narrow?.removeEventListener?.('change', start);
      stop();
    };
  }, []);

  return <div ref={layerRef} className="splashes" aria-hidden="true" />;
}
