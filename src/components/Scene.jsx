import { useEffect, useRef } from 'react';
import { inkFor, riseProgress, sectionAt, tideLineY, waveEdgeY } from '../lib/scene.js';

const LINES = 16;
const STEP = 16;

/**
 * The moving background, fixed behind everything. It paints each section's colour
 * (from its data-bg), rolls the next section in on a wave as it comes up the screen,
 * and draws flowing lines across the page, black over light colours and white over dark.
 * The black lines are fainter, so they don't fight the text on the light sections.
 * Content marked data-rise lifts into place as its section arrives.
 */
export default function Scene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext?.('2d');
    if (!ctx) return undefined;

    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const pointer = { x: -9999, y: -9999 };
    let sections = [];
    let colors = [];
    let inks = [];
    let risers = [];
    let width = 0;
    let height = 0;
    let frame = 0;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sections = Array.from(document.querySelectorAll('[data-bg]'));
      colors = sections.map((s) => s.dataset.bg);
      inks = colors.map(inkFor);
      risers = Array.from(document.querySelectorAll('[data-rise]'));
    };

    const draw = (t) => {
      // Phones can settle on their final viewport without a resize event (the page loads zoomed out,
      // then snaps to the screen width), which would leave the drawing stretched and every wave too high.
      if (canvas.clientWidth !== width || canvas.clientHeight !== height) resize();
      const tops = sections.map((s) => s.getBoundingClientRect().top);
      let current = 0;
      tops.forEach((top, k) => {
        if (top <= 0) current = k;
      });
      ctx.fillStyle = colors[current];
      ctx.fillRect(0, 0, width, height);

      // Each section below rolls in over the last on its own wave.
      for (let k = current + 1; k < tops.length && tops[k] < height; k++) {
        ctx.fillStyle = colors[k];
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let x = 0; x <= width + 20; x += 20) ctx.lineTo(x, waveEdgeY(x, tops[k], height, t));
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fill();
      }

      ctx.lineWidth = 2;
      for (let k = 0; k < LINES; k++) {
        const base = ((k + 0.5) * height) / LINES;
        const ink = inks[sectionAt(base, tops)];
        ctx.strokeStyle = `rgba(${ink},${ink === '0,0,0' ? 0.11 : 0.22})`;
        ctx.beginPath();
        for (let x = 0; x <= width + STEP; x += STEP) {
          const y = tideLineY(k, LINES, x, height, t, window.scrollY, pointer.x, pointer.y);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      if (!still) {
        for (const el of risers) {
          const q = riseProgress(el.parentElement.getBoundingClientRect().top, height);
          el.style.transform = `translateY(${(1 - q) * 120}px)`;
          el.style.opacity = String(0.15 + 0.85 * q);
        }
      }
    };

    const loop = (t) => {
      draw(t);
      frame = requestAnimationFrame(loop);
    };
    const drawStill = () => draw(0);
    const onPointer = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onResize = () => {
      resize();
      if (still) drawStill();
    };

    resize();
    window.addEventListener('resize', onResize);
    if (still) {
      drawStill();
      window.addEventListener('scroll', drawStill, { passive: true });
    } else {
      window.addEventListener('pointermove', onPointer, { passive: true });
      frame = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', drawStill);
      window.removeEventListener('pointermove', onPointer);
      for (const el of risers) {
        el.style.transform = '';
        el.style.opacity = '';
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="scene" aria-hidden="true" />;
}
