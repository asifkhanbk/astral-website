import { render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';

beforeEach(() => {
  vi.stubGlobal('IntersectionObserver', class { observe() {} disconnect() {} });
});
afterEach(() => { vi.unstubAllGlobals(); window.history.replaceState({}, '', '/'); });

describe('site routes', () => {
  it.each(['/', '/#contact'])('loads the cinematic homepage directly at %s', (path) => {
    window.history.replaceState({}, '', path);
    const { container } = render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Extraordinary spaces begin with water.');
    expect(container.querySelector('#contact')).toBeInTheDocument();
  });
  it.each(['/projects', '/projects/'])('preserves portfolio entry at %s', (path) => {
    window.history.replaceState({}, '', path); render(<App />);
    expect(screen.getByRole('heading', { name: 'Our projects' })).toBeInTheDocument();
    expect(within(screen.getByRole('navigation', { name: 'Main navigation' })).getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'page');
  });
  it.each(['/products', '/products/'])('loads the catalogue directly at %s', (path) => {
    window.history.replaceState({}, '', path); render(<App />);
    expect(screen.getByRole('heading', { name: 'Pool Pumps' })).toBeInTheDocument();
    expect(within(screen.getByRole('navigation', { name: 'Main navigation' })).getByRole('link', { name: 'Products' })).toHaveAttribute('aria-current', 'page');
  });
});
