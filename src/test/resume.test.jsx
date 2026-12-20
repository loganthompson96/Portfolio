import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Resume from '../components/Resume.jsx';
import { person } from '../content.js';

// The PDF itself is drawn by pdf.js in a browser; here it never finishes loading.
vi.mock('pdfjs-dist/legacy/build/pdf.mjs', () => ({ GlobalWorkerOptions: {}, getDocument: () => ({ promise: new Promise(() => {}) }) }));
vi.mock('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url', () => ({ default: 'worker.mjs' }));

describe('Resume page', () => {
  it('has a way back to the portfolio and a download of the PDF', () => {
    render(<Resume />);
    expect(screen.getByRole('link', { name: 'Back to portfolio' })).toHaveAttribute('href', './');
    const download = screen.getByRole('link', { name: 'Download PDF' });
    expect(download).toHaveAttribute('href', person.resume);
    expect(person.resume).toMatch(/\.pdf\?v=[0-9a-f]{8}$/);
    expect(download).toHaveAttribute('download');
    expect(screen.getByText('Loading the resume…')).toBeInTheDocument();
  });
});
