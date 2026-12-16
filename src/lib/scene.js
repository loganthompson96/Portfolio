/*
 * The maths behind the moving background: the wave each section rolls in on,
 * the lines that flow across the page, and which colour of line suits each section.
 */

const clamp01 = (v) => Math.min(1, Math.max(0, v));

/**
 * How far a section has come up the screen, from 0 (its top at the bottom edge) to 1 (at the top).
 * The wave is tallest halfway and flat at both ends, so a section settles with a straight edge.
 */
export function waveSwell(top, viewportHeight) {
  return Math.sin(Math.PI * clamp01(1 - top / viewportHeight));
}

/**
 * How far the wave may reach either side of a section's top edge. It paints the new section's colour,
 * so it must stay inside the blank padding between two sections: reach further up and it covers the
 * end of the section above (its text vanishes when the colours match), further down and it hides the
 * start of this one. Every section keeps at least 44px of padding at its top and bottom.
 */
export const WAVE_REACH = 44;

/** The height, at x, of the wave a section rolls in on while its top is at `top`. */
export function waveEdgeY(x, top, viewportHeight, t) {
  const bump = waveSwell(top, viewportHeight);
  const wave = Math.sin(x * 0.006 + t * 0.002) * 0.72 + Math.sin(x * 0.017 - t * 0.003) * 0.28;
  return top + wave * WAVE_REACH * bump;
}

/** How strongly the pointer stirs a line at (x, y): 1 right under it, fading out about 250px away. */
export function stir(x, y, px, py) {
  return Math.exp(-((x - px) ** 2 + (y - py) ** 2) / 26000);
}

/** The height, at x, of background line k of `count`, drawn across a viewport `height` tall. */
export function tideLineY(k, count, x, height, t, scrollY = 0, px = -9999, py = -9999) {
  const base = ((k + 0.5) * height) / count;
  return (
    base +
    Math.sin(x * 0.005 + t * 0.0012 + k * 0.5 + scrollY * 0.003) * 18 +
    Math.sin(x * 0.013 - t * 0.0009 + k) * 8 +
    stir(x, base, px, py) * 40 * Math.sin(t * 0.004 + x * 0.02)
  );
}

/** "r,g,b" for lines over a section of this colour: white over dark colours, black over light ones. */
export function inkFor(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.4 ? '255,255,255' : '0,0,0';
}

/** The index of the section at height y on screen, given each section's top. */
export function sectionAt(y, tops) {
  for (let k = tops.length - 1; k >= 0; k--) if (tops[k] <= y) return k;
  return 0;
}

/** How far a section's content has risen into place, from 0 (just below the screen) to 1. */
export function riseProgress(top, viewportHeight) {
  return clamp01((viewportHeight - top) / (viewportHeight * 0.7));
}
