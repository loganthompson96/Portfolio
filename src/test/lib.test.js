import { describe, expect, it } from 'vitest';
import { WAVE_REACH, inkFor, sectionAt, stir, tideLineY, waveEdgeY, waveSwell } from '../lib/scene.js';
import { activeProject, progressFor, screenshotRise, showcaseProgress, swipeOf, waveClip, wrapScreen } from '../lib/showcase.js';

describe('section waves', () => {
  it('is flat when a section has just appeared and once it reaches the top', () => {
    expect(waveSwell(800, 800)).toBeCloseTo(0);
    expect(waveSwell(0, 800)).toBeCloseTo(0);
    expect(waveEdgeY(123, 0, 800, 5000)).toBeCloseTo(0);
  });

  it('swells most halfway up the screen', () => {
    expect(waveSwell(400, 800)).toBeCloseTo(1);
  });

  it('never reaches past the padding around a section edge, so it covers no text', () => {
    for (let x = 0; x <= 2000; x += 7) {
      for (const t of [0, 1234, 98765]) {
        const offset = waveEdgeY(x, 400, 800, t) - 400;
        expect(Math.abs(offset)).toBeLessThanOrEqual(WAVE_REACH);
      }
    }
  });
});

describe('background lines', () => {
  it('centres each line on its own row when nothing moves', () => {
    expect(tideLineY(0, 16, 0, 800, 0)).toBeCloseTo(25 + Math.sin(0) * 18 + Math.sin(0) * 8);
  });

  it('stirs most right under the pointer', () => {
    expect(stir(100, 100, 100, 100)).toBe(1);
    expect(stir(100, 100, 600, 100)).toBeLessThan(0.01);
  });

  it('draws white over dark colours and black over light ones', () => {
    expect(inkFor('#062A3A')).toBe('255,255,255');
    expect(inkFor('#CDEFEA')).toBe('0,0,0');
  });

  it('finds the section at a height on screen', () => {
    expect(sectionAt(300, [-900, 200, 1200])).toBe(1);
    expect(sectionAt(100, [-900, 200, 1200])).toBe(0);
  });
});

describe('projects showcase', () => {
  it('reads a swipe, and leaves taps and stray drags alone', () => {
    expect(swipeOf(-90, 20)).toBe('next');
    expect(swipeOf(90, -20)).toBe('previous');
    expect(swipeOf(10, 140)).toBe('close');
    for (const [dx, dy] of [[0, 0], [12, 8], [60, 60], [0, -200]]) expect(swipeOf(dx, dy)).toBeNull();
  });

  it('runs from 0 to 1 while the section is pinned', () => {
    expect(showcaseProgress(100, 4000, 1000)).toBe(0);
    expect(showcaseProgress(-1500, 4000, 1000)).toBe(0.5);
    expect(showcaseProgress(-5000, 4000, 1000)).toBe(1);
  });

  it('names each project in turn and ends on the last', () => {
    expect(activeProject(0, 4)).toBe(0);
    expect(activeProject(0.5, 4)).toBe(2);
    expect(activeProject(1, 4)).toBe(3);
  });

  it('has each screenshot fully up by the time its project is reached', () => {
    expect(screenshotRise(0, 0, 4)).toBe(1);
    expect(screenshotRise(0, 1, 4)).toBe(0);
    for (let i = 1; i < 4; i++) expect(screenshotRise(progressFor(i, 4), i, 4)).toBe(1);
  });

  it('wraps from the last screen to the first and back', () => {
    expect(wrapScreen(3, 3)).toBe(0);
    expect(wrapScreen(-1, 3)).toBe(2);
    expect(wrapScreen(1, 3)).toBe(1);
  });

  it('hides a layer completely before it rises', () => {
    expect(waveClip(0, 0)).toContain('0% 104.00%');
    expect(waveClip(1, 0)).toContain('0% 0.00%');
  });
});
