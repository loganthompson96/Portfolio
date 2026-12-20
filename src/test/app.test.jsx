import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App from '../App.jsx';
import { jobs, person, projects, sectionColors } from '../content.js';

describe('App', () => {
  it('opens with the headline and the photo', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'Software Engineer' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: person.name })).toBeInTheDocument();
  });

  it('lists every job and project', () => {
    render(<App />);
    for (const job of jobs) expect(screen.getByRole('heading', { name: job.company })).toBeInTheDocument();
    for (const project of projects) expect(screen.getByRole('heading', { name: project.name })).toBeInTheDocument();
  });

  it('keeps education out of experience', () => {
    render(<App />);
    expect(document.getElementById('experience')).not.toHaveTextContent('UC Santa Cruz');
    expect(screen.getByRole('button', { name: 'Banana slug' })).toBeInTheDocument();
  });

  it('links to email, GitHub and LinkedIn', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: `Email ${person.email}` })).toHaveAttribute('href', `mailto:${person.email}`);
    expect(screen.getByRole('link', { name: 'GitHub loganthompson96' })).toHaveAttribute('href', person.github);
    expect(screen.getByRole('link', { name: 'LinkedIn loganthompson96' })).toHaveAttribute('href', person.linkedin);
    for (const link of screen.getAllByRole('link', { name: 'LinkedIn' })) expect(link).toHaveAttribute('href', person.linkedin);
  });

  it('opens the resume page, in the same tab, from the quick links and Say hello', () => {
    render(<App />);
    for (const name of ['View my resume', 'Resume View the PDF']) {
      const link = screen.getByRole('link', { name });
      expect(link).toHaveAttribute('href', person.resumePage);
      expect(link).not.toHaveAttribute('target');
    }
  });

  it('opens every link to another site in a new tab', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
    const outside = Array.from(document.querySelectorAll('a[href]')).filter((a) => !/^(#|mailto:)/.test(a.getAttribute('href')) && a.getAttribute('href') !== person.resumePage);
    expect(outside.length).toBeGreaterThan(5);
    for (const link of outside) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link.getAttribute('rel')).toContain('noopener');
    }
  });

  it('shows what each job was for, its impact and its technologies', () => {
    render(<App />);
    const aca = screen.getByRole('heading', { name: 'American Credit Acceptance' }).closest('article');
    expect(aca).toHaveTextContent('servicing side');
    expect(within(aca).getByRole('list', { name: 'Impact' })).toHaveTextContent('$2.9M');
    expect(within(aca).getByRole('list', { name: 'Technologies used at American Credit Acceptance' })).toHaveTextContent('Angular');
  });

  it('opens and closes the phone menu', () => {
    render(<App />);
    const open = screen.getByRole('button', { name: 'Menu' });
    expect(open).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(open);
    const menu = screen.getByRole('dialog', { name: 'Menu' });
    expect(within(menu).getByRole('link', { name: 'Say hello' })).toHaveAttribute('href', '#contact');
    expect(within(menu).getByRole('button', { name: 'Close' })).toHaveFocus();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog', { name: 'Menu' })).not.toBeInTheDocument();
    fireEvent.click(open);
    fireEvent.click(within(screen.getByRole('dialog', { name: 'Menu' })).getByRole('link', { name: 'Projects' }));
    expect(screen.queryByRole('dialog', { name: 'Menu' })).not.toBeInTheDocument();
  });

  it("links each project's public pages and shows every one of its screens", () => {
    render(<App />);
    for (const project of projects) {
      for (const link of project.links) {
        expect(screen.getByRole('link', { name: `${project.name}: ${link.label}` })).toHaveAttribute('href', link.href);
      }
      expect(project.screens.length).toBeGreaterThan(1);
      for (const shot of project.screens) expect(screen.getAllByAltText(shot.alt).length).toBeGreaterThan(0);
    }
  });

  it('shows a screen when its thumbnail is clicked', () => {
    render(<App />);
    const [first] = projects;
    const strip = screen.getByRole('group', { name: `${first.name} screens` });
    const second = first.screens[1];
    fireEvent.click(within(strip).getByRole('button', { name: second.label }));
    expect(within(strip).getByRole('button', { name: second.label })).toHaveAttribute('aria-current', 'true');
    expect(within(strip).getByRole('button', { name: first.screens[0].label })).not.toHaveAttribute('aria-current');
  });

  it('gives every section its colour, in page order', () => {
    const { container } = render(<App />);
    const colored = Array.from(container.querySelectorAll('[data-bg]'));
    expect(colored.map((el) => el.id)).toEqual(Object.keys(sectionColors));
    expect(colored.map((el) => el.dataset.bg)).toEqual(Object.values(sectionColors));
  });

  it('carries you to a section on a tide, inside a view transition', async () => {
    let finish;
    document.startViewTransition = vi.fn((update) => {
      update();
      return { finished: new Promise((resolve) => (finish = resolve)) };
    });
    try {
      render(<App />);
      const bar = screen.getAllByRole('navigation', { name: 'Sections' })[0];
      // jsdom has no layout, so place Projects: first on screen, then a screen away.
      const projectsSection = document.getElementById('projects');
      const place = (top) => (projectsSection.getBoundingClientRect = () => ({ top, bottom: top + 3000 }));
      projectsSection.scrollIntoView = vi.fn();
      place(-400);
      fireEvent.click(within(bar).getByRole('link', { name: 'Projects' }));
      expect(document.startViewTransition).not.toHaveBeenCalled();
      expect(projectsSection.scrollIntoView).toHaveBeenCalledWith({ block: 'start', behavior: 'smooth' });
      window.location.hash = '';
      place(2000);
      vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(9000);
      fireEvent.click(within(bar).getByRole('link', { name: 'Projects' }));
      expect(document.startViewTransition).toHaveBeenCalledTimes(1);
      expect(window.location.hash).toBe('#projects');
      expect(document.documentElement).toHaveClass('tide');
      await act(async () => finish());
      expect(document.documentElement).not.toHaveClass('tide');
    } finally {
      delete document.startViewTransition;
      window.location.hash = '';
    }
  });

  it('deals content in each time its section comes back, and leaves it alone in between', () => {
    const made = [];
    window.IntersectionObserver = class {
      constructor(callback) {
        this.callback = callback;
        this.seen = [];
        made.push(this);
      }
      observe(el) {
        this.seen.push(el);
      }
      disconnect() {}
    };
    const animate = vi.fn(() => ({}));
    Element.prototype.animate = animate;
    try {
      const { unmount } = render(<App />);
      const heading = screen.getByText('Education', { selector: 'h2' });
      const section = document.getElementById('education');
      const experience = document.getElementById('experience');
      const tell = (target, isIntersecting) => act(() => made.find((o) => o.seen.includes(target)).callback([{ target, isIntersecting }]));
      const place = (top) => (heading.getBoundingClientRect = () => ({ top, bottom: top + 100 }));
      expect(heading).toHaveAttribute('data-waiting');
      tell(heading, false);
      expect(heading).toHaveAttribute('data-waiting');
      tell(heading, true);
      expect(heading).not.toHaveAttribute('data-waiting');
      expect(animate).toHaveBeenCalledTimes(1);
      // Scrolling about inside the section: no second entrance.
      tell(section, true);
      place(-500);
      tell(heading, false);
      tell(heading, true);
      expect(animate).toHaveBeenCalledTimes(1);
      // In another section but still on screen: it stays put.
      place(100);
      tell(experience, true);
      expect(heading).not.toHaveAttribute('data-waiting');
      // Gone, then back: dealt again.
      place(5000);
      tell(experience, true);
      expect(heading).toHaveAttribute('data-waiting');
      tell(heading, true);
      expect(heading).not.toHaveAttribute('data-waiting');
      expect(animate).toHaveBeenCalledTimes(2);
      unmount();
    } finally {
      delete window.IntersectionObserver;
      delete Element.prototype.animate;
    }
  });

  it('hides nothing and throws no drops with Reduce Motion on', () => {
    const matchMedia = window.matchMedia;
    window.matchMedia = (query) => ({ matches: query.includes('reduce'), media: query, addEventListener() {}, removeEventListener() {} });
    const observe = vi.fn();
    window.IntersectionObserver = class {
      observe = observe;
      disconnect() {}
    };
    const animate = vi.fn(() => ({}));
    Element.prototype.animate = animate;
    try {
      const { container, unmount } = render(<App />);
      fireEvent.click(container.querySelector('[data-splash]'));
      expect(container.querySelector('[data-waiting]')).toBeNull();
      expect(animate).not.toHaveBeenCalled();
      // The slug is only a picture then.
      expect(screen.getByRole('img', { name: 'A banana slug crawling' })).toBeInTheDocument();
      unmount();
    } finally {
      window.matchMedia = matchMedia;
      delete window.IntersectionObserver;
      delete Element.prototype.animate;
    }
  });

  it('has the slug splat slime, then do a lap, and ignore clicks while he is busy', async () => {
    vi.useFakeTimers();
    Element.prototype.animate = vi.fn(() => ({ finished: Promise.resolve() }));
    Element.prototype.getAnimations = () => [];
    try {
      const { container, unmount } = render(<App />);
      const slug = screen.getByRole('button', { name: 'Banana slug' });
      const goo = slug.parentElement.nextElementSibling;
      const most = { svg: 0, div: 0 };
      const watch = new MutationObserver(() => {
        for (const tag of ['svg', 'div']) most[tag] = Math.max(most[tag], goo.querySelectorAll(`:scope > ${tag}`).length);
      });
      watch.observe(goo, { childList: true });
      fireEvent.click(slug);
      fireEvent.click(slug);
      await vi.advanceTimersByTimeAsync(3000);
      expect(most.svg).toBeGreaterThan(0);
      expect(most.div).toBe(0);
      fireEvent.click(slug);
      await vi.advanceTimersByTimeAsync(3000);
      expect(most.div).toBe(2);
      expect(goo).toBeEmptyDOMElement();
      expect(container.querySelector('[data-busy]')).toBeNull();
      unmount();
    } finally {
      vi.useRealTimers();
      delete Element.prototype.animate;
      delete Element.prototype.getAnimations;
    }
  });

  it('splashes where a box is clicked', () => {
    const animate = vi.fn(() => ({}));
    Element.prototype.animate = animate;
    try {
      const { container, unmount } = render(<App />);
      // Dragging to select text isn't a click on the box.
      fireEvent(document, new MouseEvent('pointerdown', { clientX: 100, clientY: 100 }));
      fireEvent.click(screen.getByText(jobs[0].points[0]), { detail: 1, clientX: 200, clientY: 100 });
      expect(container.querySelector('.splashes i')).toBeNull();
      fireEvent(document, new MouseEvent('pointerdown', { clientX: 200, clientY: 100 }));
      fireEvent.click(screen.getByText(jobs[0].points[0]), { detail: 1, clientX: 200, clientY: 100 });
      const drops = container.querySelectorAll('.splashes i');
      expect(drops).toHaveLength(13);
      expect(drops[0].style.left).toBe('125px');
      fireEvent.click(screen.getByRole('img', { name: person.name }), { detail: 1, clientX: 200, clientY: 100 });
      expect(container.querySelectorAll('.splashes i')).toHaveLength(26);
      // Anything you press to go somewhere or do something is left alone.
      fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
      expect(container.querySelector(':is(a, button)[data-splash], :is(a, button) [data-splash], [data-splash] :is(a, button)')).toBeNull();
      unmount();
    } finally {
      delete Element.prototype.animate;
    }
  });

  it('opens the big screen full size and steps through the rest', () => {
    render(<App />);
    const [first] = projects;
    fireEvent.click(screen.getAllByRole('button', { name: `${first.screens[0].alt}. View full size` })[0]);
    const dialog = screen.getByRole('dialog', { name: `${first.name}: ${first.screens[0].label}` });
    expect(within(dialog).getByRole('img', { name: first.screens[0].alt })).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('button', { name: 'Next screen' }));
    expect(within(dialog).getByRole('img', { name: first.screens[1].alt })).toBeInTheDocument();
    const swipe = (x, y) => {
      fireEvent.touchStart(dialog, { touches: [{ clientX: 200, clientY: 200 }] });
      fireEvent.touchEnd(dialog, { touches: [], changedTouches: [{ clientX: 200 + x, clientY: 200 + y }] });
    };
    swipe(120, 5);
    expect(within(dialog).getByRole('img', { name: first.screens[0].alt })).toBeInTheDocument();
    swipe(-120, 5);
    expect(within(dialog).getByRole('img', { name: first.screens[1].alt })).toBeInTheDocument();
    expect(document.body.style.overflow).toBe('hidden');
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog', { name: new RegExp(first.name) })).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
  });
});
