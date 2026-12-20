/*
 * The deal and the splash (see Motion.jsx for when they run).
 * Anything marked data-deal waits, unseen, under data-waiting until it is dealt.
 */

/** Deal one element in from the side, like a card: odd ones from the right, even ones from the left. */
export function deal(el, i) {
  delete el.dataset.waiting;
  const side = i % 2 ? 1 : -1;
  el.animate?.([{ opacity: 0, translate: `${side * 110}% 30px`, rotate: `${side * 20}deg` }, { opacity: 1, offset: 0.3 }, {}], {
    duration: 620,
    delay: Math.min(i, 8) * 90,
    easing: 'cubic-bezier(0.2, 1.15, 0.35, 1)',
    fill: 'backwards',
  });
}

/** Show whatever is waiting on screen right now, with no animation: the tide carries a finished screen. */
export function settle() {
  for (const el of document.querySelectorAll('[data-waiting]')) {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) delete el.dataset.waiting;
  }
}

const DROPS = 12;
const COLORS = ['--coral', '--sand', '--paper', '--seafoam'];

/** A ring and a burst of drops at (x, y) on screen, `size` times the usual, drawn into `layer` and cleared away when they land. */
export function splash(layer, x, y, size = 1) {
  const add = (width, background, frames, duration) => {
    const d = width * size;
    const el = document.createElement('i');
    Object.assign(el.style, { left: `${x - d / 2}px`, top: `${y - d / 2}px`, width: `${d}px`, height: `${d}px`, background });
    layer.append(el);
    el.animate(frames, { duration, easing: 'cubic-bezier(0.15, 0.7, 0.4, 1)', fill: 'forwards' }).onfinish = () => el.remove();
  };
  add(150, 'transparent', [{ scale: 0.05, opacity: 1 }, { scale: 1, opacity: 0 }], 600);
  for (let i = 0; i < DROPS; i++) {
    const angle = (i / DROPS) * Math.PI * 2 + Math.random() * 0.4;
    const reach = (55 + Math.random() * 60) * size;
    const dx = Math.cos(angle) * reach;
    const dy = Math.sin(angle) * reach;
    add(
      9 + Math.random() * 12,
      `var(${COLORS[i % COLORS.length]})`,
      [
        { translate: '0 0', scale: 1 },
        { translate: `${dx}px ${dy - 22 * size}px`, scale: 1, offset: 0.55 },
        { translate: `${dx * 1.15}px ${dy + 46 * size}px`, scale: 0 },
      ],
      720,
    );
  }
}
