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
    expect(screen.getByRole('img', { name: 'A banana slug crawling' })).toBeInTheDocument();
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
    const [drivewise] = projects;
    const strip = screen.getByRole('group', { name: `${drivewise.name} screens` });
    const second = drivewise.screens[1];
    fireEvent.click(within(strip).getByRole('button', { name: second.label }));
    expect(within(strip).getByRole('button', { name: second.label })).toHaveAttribute('aria-current', 'true');
    expect(within(strip).getByRole('button', { name: drivewise.screens[0].label })).not.toHaveAttribute('aria-current');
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

  it('opens the big screen full size and steps through the rest', () => {
    render(<App />);
    const [drivewise] = projects;
    fireEvent.click(screen.getAllByRole('button', { name: `${drivewise.screens[0].alt}. View full size` })[0]);
    const dialog = screen.getByRole('dialog', { name: `${drivewise.name}: ${drivewise.screens[0].label}` });
    expect(within(dialog).getByRole('img', { name: drivewise.screens[0].alt })).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('button', { name: 'Next screen' }));
    expect(within(dialog).getByRole('img', { name: drivewise.screens[1].alt })).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog', { name: /DriveWise/ })).not.toBeInTheDocument();
  });
});
