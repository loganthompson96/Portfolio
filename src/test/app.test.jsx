import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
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

  it('opens the resume from the bar, the quick links and Say hello', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: 'Resume' })).toHaveAttribute('href', person.resume);
    expect(screen.getByRole('link', { name: 'View my resume' })).toHaveAttribute('href', person.resume);
    expect(screen.getByRole('link', { name: 'Resume View the PDF' })).toHaveAttribute('href', person.resume);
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

  it('draws a store for WinCo and a car for American Credit Acceptance', () => {
    render(<App />);
    expect(screen.getByRole('img', { name: 'A grocery store' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'A car' })).toBeInTheDocument();
  });

  it('gives every section its colour, in page order', () => {
    const { container } = render(<App />);
    const colored = Array.from(container.querySelectorAll('[data-bg]'));
    expect(colored.map((el) => el.id)).toEqual(Object.keys(sectionColors));
    expect(colored.map((el) => el.dataset.bg)).toEqual(Object.values(sectionColors));
  });
});
