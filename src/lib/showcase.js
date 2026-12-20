/*
 * The projects showcase pins to the screen for one screen-height per project.
 * These turn how far through it the reader is into what it shows.
 */

const clamp01 = (v) => Math.min(1, Math.max(0, v));

/** How far through the pinned showcase the reader is, from 0 to 1. */
export function showcaseProgress(sectionTop, sectionHeight, viewportHeight) {
  const travel = sectionHeight - viewportHeight;
  return travel > 0 ? clamp01(-sectionTop / travel) : 0;
}

/** Which project is named and described, a little before its screenshot has fully risen. */
export function activeProject(progress, count) {
  return Math.min(count - 1, Math.max(0, Math.floor(progress * count + 0.3)));
}

/** How far project i's screenshot has risen over the one before, from 0 to 1. The first is always up. */
export function screenshotRise(progress, i, count) {
  if (i === 0) return 1;
  return clamp01((progress * count - i + 0.6) / 0.6);
}

/** The scroll progress at which project i is fully shown, for jumping to it. */
export function progressFor(i, count) {
  return i / count;
}

/** Screen k of n, wrapping round at either end, so "next" after the last is the first. */
export function wrapScreen(k, n) {
  return ((k % n) + n) % n;
}

/** A CSS clip-path that uncovers a layer from the bottom up behind a wavy edge. */
export function waveClip(rise, phase) {
  const top = (1 - rise) * 104;
  const amp = Math.sin(Math.PI * rise) * 4;
  const points = [];
  for (let k = 0; k <= 20; k++) points.push(`${k * 5}% ${(top + Math.sin(k * 0.9 + phase) * amp).toFixed(2)}%`);
  return `polygon(${points.join(',')},100% 100%,0% 100%)`;
}

/** On a narrow or short screen the showcase stops pinning and lists each project in turn. Matches Projects.module.css. */
export const NARROW = '(max-width: 820px), (max-height: 600px)';

/** What a finger that moved (dx, dy) meant: 'next', 'previous', 'close', or null for a tap or a stray drag. */
export function swipeOf(dx, dy) {
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) return dx < 0 ? 'next' : 'previous';
  if (dy > 80 && dy > Math.abs(dx) * 1.3) return 'close';
  return null;
}
