/*
 * What the banana slug does when you click him. `slug` is his button, `goo` the layer his slime is
 * drawn in, which covers the whole section, behind him and over everything else.
 */

const SVG = 'http://www.w3.org/2000/svg';
const random = (a, b) => a + Math.random() * (b - a);
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const run = (el, frames, duration, options) => el.animate(frames, { duration, easing: 'ease-in-out', ...options }).finished;

/** Where the slug is inside the goo layer, and how big both are. */
function place(slug, goo) {
  const a = goo.getBoundingClientRect();
  const b = slug.getBoundingClientRect();
  return { x: b.left - a.left, y: b.top - a.top, slugWidth: b.width, slugHeight: b.height, width: a.width, height: a.height };
}

/** A closed, lumpy outline about r across from its middle, flatter than it is wide. */
export function blobPath(r, lumps = 14) {
  const points = Array.from({ length: lumps }, (_, i) => {
    const angle = (i / lumps) * Math.PI * 2;
    const reach = r * (i % 2 ? random(0.72, 0.86) : random(1, 1.3));
    return [Math.cos(angle) * reach * 1.15, Math.sin(angle) * reach * 0.75];
  });
  const text = ([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  const middle = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const curves = points.map((p, i) => `Q${text(p)} ${text(middle(p, points[(i + 1) % lumps]))}`);
  return `M${text(middle(points[lumps - 1], points[0]))}${curves.join('')}Z`;
}

/** One lump of slime: it flies from (x0, y0) to (x, y), splats, runs, then slides away. */
async function glob(goo, x0, y0, x, y, r, delay) {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('width', 1);
  svg.setAttribute('height', 1);
  svg.style.left = `${x}px`;
  svg.style.top = `${y}px`;

  const add = (tag, attributes) => {
    const el = document.createElementNS(SVG, tag);
    for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, value);
    svg.append(el);
    return el;
  };
  const blob = blobPath(r);
  const runs = [-0.62, 0, 0.6].map((side) => ({ at: (side + random(-0.12, 0.12)) * r, length: r * random(0.8, 2.3), width: r * random(0.2, 0.36) }));
  const specks = [-1, 1].map((side) => ({ cx: side * r * random(1.45, 1.8), cy: r * random(-0.7, 0.5), r: r * random(0.09, 0.17) }));
  const drips = [];
  // Every shape in black first, then again in slime, so together they get a single outline.
  for (const [color, edge] of [['#000', 6], ['var(--slime)', 0]]) {
    for (const { at, length, width } of runs) {
      const drip = add('path', { d: `M${at} 0V${length}`, fill: 'none', stroke: color, 'stroke-width': width + edge, 'stroke-linecap': 'round', 'stroke-dasharray': `${length} ${length + 99}` });
      drip.style.strokeDashoffset = length;
      drips.push({ drip, length });
    }
    add('path', { d: blob, fill: color, stroke: color, 'stroke-width': edge, 'stroke-linejoin': 'round' });
    for (const speck of specks) add('circle', { ...speck, r: speck.r + edge / 2, fill: color });
  }
  add('ellipse', { cx: -r * 0.4, cy: -r * 0.3, rx: r * 0.26, ry: r * 0.1, fill: '#fff', opacity: 0.8, transform: `rotate(-14 ${-r * 0.4} ${-r * 0.3})` });

  await wait(delay);
  goo.append(svg);
  const [dx, dy] = [x0 - x, y0 - y];
  const peak = Math.min(0, dy) - random(60, 150);
  await run(
    svg,
    [
      { transform: `translate(${dx}px, ${dy}px) scale(0.2)`, easing: 'ease-out' },
      { transform: `translate(${dx * 0.45}px, ${peak}px) scale(0.42)`, offset: 0.5, easing: 'ease-in' },
      { transform: 'none' },
    ],
    random(420, 620),
    { easing: 'linear' },
  );
  run(svg, [{ transform: 'scale(1.35, 0.7)' }, { transform: 'scale(0.9, 1.12)', offset: 0.5 }, {}], 320);
  await Promise.all(
    drips.map(({ drip, length }) => run(drip, [{ strokeDashoffset: length }, { strokeDashoffset: 0 }], 1300, { easing: 'cubic-bezier(0.3, 0, 0.4, 1)', fill: 'forwards' })),
  );
  await run(svg, [{}, { transform: 'translateY(50px) scale(0.8, 1.1)', opacity: 0 }], 600, { easing: 'ease-in', fill: 'forwards' });
  svg.remove();
}

/** He squishes, and slime flies off all over the section. */
export async function splat(slug, goo) {
  const at = place(slug, goo);
  const squish = run(
    slug,
    [{}, { transform: 'scale(1.22, 0.6)', offset: 0.22 }, { transform: 'scale(0.86, 1.28)', offset: 0.48 }, { transform: 'scale(1.06, 0.94)', offset: 0.72 }, {}],
    650,
  );
  await wait(150);
  const small = at.width < 600;
  const count = small ? 9 : 14;
  const globs = Array.from({ length: count }, (_, i) =>
    glob(
      goo,
      at.x + at.slugWidth * random(0.3, 0.85),
      at.y + at.slugHeight * 0.65,
      // One to each strip across the section, so they spread out evenly.
      (at.width * (i + random(0.2, 0.8))) / count,
      at.height * random(0.1, 0.8),
      random(18, small ? 32 : 50),
      (i % 4) * 35,
    ),
  );
  await Promise.all([squish, ...globs]);
}

/** He shoots off the right side and comes back in from the left, leaving a trail that fades. */
export async function lap(slug, goo) {
  const at = place(slug, goo);
  // His belly is 150 of the drawing's 170 down.
  const ground = at.y + (at.slugHeight * 150) / 170;
  const tail = at.x + at.slugWidth * 0.06;
  const trail = (left, width, duration, easing) => {
    const el = document.createElement('div');
    Object.assign(el.style, { left: `${left}px`, width: `${width}px`, top: `${ground - 12}px` });
    goo.append(el);
    run(el, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], duration, { easing, fill: 'backwards' });
    return el;
  };
  const ready = { transform: 'translateX(-26px) scale(0.78, 1.16) skewX(8deg)' };
  const fast = (x) => ({ transform: `translateX(${x}px) scale(1.4, 0.8) skewX(-12deg)` });
  const hold = { fill: 'forwards' };

  await run(slug, [{}, ready], 420, { ...hold, easing: 'ease-out' });
  const away = 'cubic-bezier(0.6, 0, 0.9, 0.6)';
  const right = trail(tail, at.width - tail + 20, 520, away);
  await run(slug, [ready, fast(at.width - at.x + at.slugWidth * 0.3)], 520, { ...hold, easing: away });
  await wait(260);
  const home = 'cubic-bezier(0.1, 0.6, 0.3, 1)';
  const left = trail(-20, tail + 40, 760, home);
  await run(slug, [fast(-(at.x + at.slugWidth * 1.3)), { transform: 'translateX(14px) scale(0.84, 1.12) skewX(6deg)', offset: 0.8 }, { transform: 'none' }], 950, { ...hold, easing: home });
  for (const animation of slug.getAnimations()) if (animation.effect.getTiming().fill === 'forwards') animation.cancel();
  await wait(500);
  await Promise.all([right, left].map((el) => run(el, [{}, { opacity: 0, translate: '0 10px' }], 700, hold)));
  right.remove();
  left.remove();
}
