import { useEffect, useRef, useState } from 'react';
import { person } from '../content.js';
import Icon from './Icon.jsx';
import styles from './Resume.module.css';
import stickers from './Sticker.module.css';

const PORTFOLIO = './';

/*
 * Back to the portfolio. When the reader came from it, going back in history returns them to
 * where they were on the page; otherwise the link opens the portfolio from the top.
 */
function goBack(event) {
  const home = new URL(PORTFOLIO, window.location.href);
  let from;
  try {
    from = new URL(document.referrer);
  } catch {
    return;
  }
  const fromHome = from.origin === home.origin && (from.pathname === home.pathname || from.pathname === `${home.pathname}index.html`);
  if (fromHome && window.history.length > 1) {
    event.preventDefault();
    window.history.back();
  }
}

/* Draw each page of the PDF to a canvas as wide as the column, with its links on top. */
async function drawPdf(holder, signal) {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const { default: worker } = await import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url');
  pdfjs.GlobalWorkerOptions.workerSrc = worker;
  const pdf = await pdfjs.getDocument(person.resume).promise;
  const width = holder.clientWidth;
  const ratio = window.devicePixelRatio || 1;
  const sheets = [];
  for (let n = 1; n <= pdf.numPages; n += 1) {
    const page = await pdf.getPage(n);
    if (signal.aborted) return;
    const base = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({ scale: width / base.width });
    const sheet = document.createElement('div');
    sheet.className = styles.sheet;
    sheet.style.aspectRatio = `${base.width} / ${base.height}`;
    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(viewport.width * ratio);
    canvas.height = Math.floor(viewport.height * ratio);
    canvas.setAttribute('aria-hidden', 'true');
    sheet.append(canvas);
    await page.render({ canvas, viewport, transform: ratio === 1 ? null : [ratio, 0, 0, ratio, 0, 0] }).promise;
    for (const note of await page.getAnnotations()) {
      if (note.subtype !== 'Link' || !note.url) continue;
      const [x1, y1, x2, y2] = viewport.convertToViewportRectangle(note.rect);
      const link = document.createElement('a');
      link.className = styles.hotspot;
      link.href = note.url;
      if (!note.url.startsWith('mailto:')) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      link.setAttribute('aria-label', note.url.replace(/^mailto:/, ''));
      Object.assign(link.style, {
        left: `${(Math.min(x1, x2) / width) * 100}%`,
        top: `${(Math.min(y1, y2) / viewport.height) * 100}%`,
        width: `${(Math.abs(x2 - x1) / width) * 100}%`,
        height: `${(Math.abs(y2 - y1) / viewport.height) * 100}%`,
      });
      sheet.append(link);
    }
    sheets.push(sheet);
  }
  if (!signal.aborted) holder.replaceChildren(...sheets);
}

export default function Resume() {
  const holderRef = useRef(null);
  const [state, setState] = useState('loading');

  useEffect(() => {
    const holder = holderRef.current;
    let controller;
    let drawnWidth = 0;
    const draw = () => {
      // Redraw only when the column changes width, so the text stays sharp.
      if (Math.abs(holder.clientWidth - drawnWidth) < 40) return;
      drawnWidth = holder.clientWidth;
      controller?.abort();
      controller = new AbortController();
      const { signal } = controller;
      drawPdf(holder, signal).then(
        () => !signal.aborted && setState('ready'),
        () => !signal.aborted && setState('failed'),
      );
    };
    draw();
    let timer;
    const resized = () => {
      clearTimeout(timer);
      timer = setTimeout(draw, 200);
    };
    window.addEventListener('resize', resized);
    return () => {
      controller?.abort();
      clearTimeout(timer);
      window.removeEventListener('resize', resized);
    };
  }, []);

  return (
    <div className={styles.page}>
      <header className={styles.bar}>
        <a className={`${stickers.sticker} ${stickers.black}`} style={{ '--t': '-2deg' }} href={PORTFOLIO} onClick={goBack}>
          <Icon name="back" />
          Back to portfolio
        </a>
        <a className={stickers.sticker} style={{ '--t': '2deg' }} href={person.resume} download>
          <Icon name="download" />
          Download PDF
        </a>
      </header>
      <main className={styles.main}>
        <h1 className="visually-hidden">{person.name}&apos;s resume</h1>
        <div className={styles.holder} ref={holderRef} aria-busy={state === 'loading'} />
        {state === 'loading' && <p className={styles.status}>Loading the resume…</p>}
        {state === 'failed' && (
          <p className={styles.status}>
            The resume didn&apos;t load here. <a href={person.resume}>Open the PDF</a> instead.
          </p>
        )}
      </main>
    </div>
  );
}
