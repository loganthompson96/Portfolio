import { useEffect, useRef, useState } from 'react';
import { projects, sectionColors } from '../content.js';
import { NARROW, activeProject, progressFor, screenshotRise, showcaseProgress, swipeOf, waveClip, wrapScreen } from '../lib/showcase.js';
import Icon from './Icon.jsx';
import styles from './Projects.module.css';
import stickers from './Sticker.module.css';

/**
 * A pinned showcase: the section holds still for one screen-height per project.
 * Project names on the left light up in turn, and each project's panel rises over the last
 * behind a wavy edge. In each panel one big screen plays through the app's screens; the bar
 * under the current thumbnail times it, so hovering pauses both. Clicking a thumbnail shows it,
 * and clicking the big screen (or a screen in a phone's row) opens it full size.
 */
export default function Projects() {
  const sectionRef = useRef(null);
  const layersRef = useRef([]);
  const articlesRef = useRef([]);
  const galleriesRef = useRef([]);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [shown, setShown] = useState(() => projects.map(() => 0));
  // The screen open full size: { p: project, k: screen, from: the side it came in from }, or null.
  const [zoom, setZoom] = useState(null);
  const dialogRef = useRef(null);
  const touch = useRef(null);
  const open = Boolean(zoom);

  // The page behind stays put while a screen is open.
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!zoom || !dialog || dialog.open) return;
    if (dialog.showModal) dialog.showModal();
    else dialog.setAttribute('open', '');
  }, [zoom]);

  const closeZoom = () => {
    const dialog = dialogRef.current;
    if (dialog?.close) dialog.close();
    else {
      dialog?.removeAttribute('open');
      setZoom(null);
    }
  };
  const stepZoom = (d) => setZoom((z) => z && { p: z.p, k: wrapScreen(z.k + d, projects[z.p].screens.length), from: d });

  // On a touch screen: swipe sideways for the next or previous screen, or down to close.
  const onTouchStart = (e) => {
    const [t] = e.touches;
    touch.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
  };
  const onTouchEnd = (e) => {
    const from = touch.current;
    touch.current = null;
    // Zoomed in with two fingers, a drag looks around the screen instead.
    if (!from || e.touches.length > 0 || (window.visualViewport?.scale ?? 1) > 1.05) return;
    const [t] = e.changedTouches;
    const swipe = swipeOf(t.clientX - from.x, t.clientY - from.y);
    if (swipe === 'next') stepZoom(1);
    if (swipe === 'previous') stepZoom(-1);
    if (swipe === 'close') closeZoom();
  };

  useEffect(() => {
    const section = sectionRef.current;
    const narrow = window.matchMedia?.(NARROW);
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const count = projects.length;

    const sync = () => {
      // A phone shows every project at once, so none is the current one.
      if (narrow?.matches) {
        setActive(-1);
        return;
      }
      const r = section.getBoundingClientRect();
      setInView(r.top < window.innerHeight && r.bottom > 0);
      const progress = showcaseProgress(r.top, r.height, window.innerHeight);
      const current = activeProject(progress, count);
      setActive(current);
      layersRef.current.forEach((layer, i) => {
        if (!layer || i === 0) return;
        const rise = still ? (i <= current ? 1 : 0) : screenshotRise(progress, i, count);
        layer.style.clipPath = waveClip(rise, progress * count * 6);
      });
    };

    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  /*
   * Safety net for the phone rows of screens: Safari can snap a row to a later screen while its
   * images load. Until the reader swipes a row sideways, put it back on the first screen as each
   * image comes in.
   */
  useEffect(() => {
    const cleanups = galleriesRef.current.filter(Boolean).map((gallery) => {
      let touching = false;
      let swiped = false;
      const down = () => {
        touching = true;
      };
      const up = () => {
        touching = false;
      };
      const scrolled = () => {
        if (touching) swiped = true;
      };
      const wheel = (e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) swiped = true;
      };
      const key = () => {
        swiped = true;
      };
      const reset = () => {
        if (!swiped && gallery.scrollLeft !== 0) gallery.scrollLeft = 0;
      };
      const on = [
        ['touchstart', down],
        ['touchend', up],
        ['touchcancel', up],
        ['pointerdown', down],
        ['pointerup', up],
        ['scroll', scrolled],
        ['wheel', wheel],
        ['keydown', key],
      ];
      const images = Array.from(gallery.querySelectorAll('img'));
      on.forEach(([name, fn]) => gallery.addEventListener(name, fn, { passive: true }));
      images.forEach((img) => img.addEventListener('load', reset));
      return () => {
        on.forEach(([name, fn]) => gallery.removeEventListener(name, fn));
        images.forEach((img) => img.removeEventListener('load', reset));
      };
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  const showScreen = (project, k) =>
    setShown((current) => current.map((v, i) => (i === project ? wrapScreen(k, projects[project].screens.length) : v)));

  /**
   * Scroll to project i. On a wide screen that means the point in the pinned showcase where
   * its panel has fully risen; on a phone, the project itself in the list.
   */
  const goTo = (i, smooth) => {
    const behavior = smooth && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto';
    if (window.matchMedia?.(NARROW).matches) {
      articlesRef.current[i]?.scrollIntoView({ behavior, block: 'start' });
      return;
    }
    const section = sectionRef.current;
    const travel = section.offsetHeight - window.innerHeight;
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + progressFor(i, projects.length) * travel + 1, behavior });
  };

  // A keyboard user tabbing to a project's link is taken to that project, so the link is on screen.
  const onDescriptionFocus = (i) => {
    if (!window.matchMedia?.(NARROW).matches && i !== active) goTo(i, false);
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={styles.section}
      style={{ '--count': projects.length }}
      data-bg={sectionColors.projects}
      aria-labelledby="projects-title"
    >
      <div className={`${styles.pin} lift`}>
        <div>
          <h2 id="projects-title" className={`${styles.title} display`} data-deal data-splash data-lift="title">
            Projects
          </h2>
          <nav aria-label="Jump to a project" data-deal>
            <ol className={styles.names}>
              {projects.map((project, i) => (
                <li key={project.name}>
                  <button
                    type="button"
                    className={`${styles.jump} ${i === active ? styles.on : ''}`}
                    aria-current={i === active ? 'true' : undefined}
                    onClick={() => goTo(i, true)}
                    data-splash
                  >
                    {project.name}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
          {/* Dealt in as one piece beside the stage; on a phone, where it's a long list, bit by bit. */}
          <div className={styles.descriptions} data-deal="wide">
            {projects.map((project, i) => (
              <article
                key={project.name}
                ref={(el) => {
                  articlesRef.current[i] = el;
                }}
                className={`${styles.description} ${i === active ? styles.on : ''}`}
                onFocus={() => onDescriptionFocus(i)}
              >
                <h3 className={`${styles.name} display`} data-deal="narrow" data-splash>{project.name}</h3>
                <p className={styles.kind} data-deal="narrow">{project.kind}</p>
                <ul className={styles.stack} aria-label="Built with" data-deal="narrow">
                  {project.stack.map((tech) => (
                    <li key={tech} data-splash="small" data-lift="tag">{tech}</li>
                  ))}
                </ul>
                <p className={styles.text} data-deal="narrow">{project.description}</p>
                {project.links.length > 0 && (
                  <div className={styles.links} data-deal="narrow">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        aria-label={`${project.name}: ${link.label}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
                {/* On a phone: every screen in a row you swipe sideways. */}
                <div
                  className={styles.gallery}
                  data-deal="narrow"
                  ref={(el) => {
                    galleriesRef.current[i] = el;
                  }}
                >
                  {project.screens.map((screen, k) => (
                    <figure key={screen.label}>
                      <button
                        type="button"
                        className={styles.open}
                        aria-label={`${screen.alt}. View full size`}
                        onClick={() => setZoom({ p: i, k })}
                      >
                        <img
                          className={styles[project.shape]}
                          src={screen.image}
                          alt={screen.alt}
                          width={project.size[0]}
                          height={project.size[1]}
                          loading="lazy"
                        />
                      </button>
                      <figcaption>{screen.label}</figcaption>
                    </figure>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className={styles.stage} data-deal>
          {projects.map((project, i) => (
            <div
              key={project.name}
              ref={(el) => {
                layersRef.current[i] = el;
              }}
              className={`${styles.layer} ${i === active && inView && !zoom ? styles.live : ''}`}
              style={{ background: project.color, clipPath: i === 0 ? undefined : 'inset(100% 0 0 0)' }}
              inert={i !== active}
            >
              <button
                type="button"
                className={styles.main}
                aria-label={`${project.screens[shown[i]].alt}. View full size`}
                onClick={() => setZoom({ p: i, k: shown[i] })}
              >
                {project.screens.map((screen, k) => (
                  <img
                    key={screen.label}
                    className={`${styles.shot} ${styles[project.shape]} ${k === shown[i] ? styles.on : ''}`}
                    src={screen.image}
                    width={project.size[0]}
                    height={project.size[1]}
                    alt={k === shown[i] ? screen.alt : ''}
                  />
                ))}
                <span className={styles.enlarge} aria-hidden="true">
                  <Icon name="expand" size={14} />
                  <span>Full size</span>
                </span>
              </button>
              <div className={styles.strip} role="group" aria-label={`${project.name} screens`}>
                {project.screens.map((screen, k) => (
                  <button
                    key={screen.label}
                    type="button"
                    className={`${styles.thumb} ${k === shown[i] ? styles.on : ''}`}
                    aria-current={k === shown[i] ? 'true' : undefined}
                    onClick={() => showScreen(i, k)}
                    title={screen.label}
                    data-splash="small"
                  >
                    <img
                      className={styles[project.shape]}
                      src={screen.image}
                      alt=""
                      width={project.size[0]}
                      height={project.size[1]}
                      loading="lazy"
                    />
                    <span>{screen.label}</span>
                    {k === shown[i] && <span className={styles.timer} aria-hidden="true" onAnimationEnd={() => showScreen(i, k + 1)} />}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-label={zoom ? `${projects[zoom.p].name}: ${projects[zoom.p].screens[zoom.k].label}` : 'Screenshot'}
        onClose={() => setZoom(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeZoom();
        }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchCancel={() => {
          touch.current = null;
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') stepZoom(-1);
          if (e.key === 'ArrowRight') stepZoom(1);
        }}
      >
        {zoom && (
          <>
            <button type="button" className={`${stickers.sticker} ${styles.close}`} style={{ '--t': '2deg' }} onClick={closeZoom}>
              Close
            </button>
            <img
              key={zoom.k}
              className={`${styles[projects[zoom.p].shape]} ${zoom.from ? styles.slide : ''}`}
              style={{ '--from': zoom.from }}
              src={projects[zoom.p].screens[zoom.k].image}
              alt={projects[zoom.p].screens[zoom.k].alt}
              width={projects[zoom.p].size[0]}
              height={projects[zoom.p].size[1]}
            />
            <div className={styles.zoomBar}>
              <button type="button" className={stickers.sticker} style={{ '--t': '-2deg' }} onClick={() => stepZoom(-1)} aria-label="Previous screen">
                <Icon name="left" size={18} />
              </button>
              <p>
                <strong>{projects[zoom.p].screens[zoom.k].label}</strong>
                <span>
                  {zoom.k + 1} of {projects[zoom.p].screens.length}
                </span>
              </p>
              <button type="button" className={stickers.sticker} style={{ '--t': '2deg' }} onClick={() => stepZoom(1)} aria-label="Next screen">
                <Icon name="right" size={18} />
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
