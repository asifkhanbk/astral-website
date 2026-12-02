import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('revamp routes', () => {
  it('puts working call and email actions on the contact page', () => {
    window.history.pushState({}, '', '/contact');
    render(<App />);
    expect(screen.getByRole('main').querySelector('a[href="tel:+97377088685"]')).not.toBeNull();
    expect(screen.getByRole('main').querySelector('a[href="mailto:astralpoolsplumbing@gmail.com"]')).not.toBeNull();
    expect(screen.getByRole('contentinfo').querySelector('a.button[href="/contact"]')).toBeNull();
    expect(screen.getByRole('contentinfo').querySelector('a[href^="tel:"]')).toBeNull();
    expect(screen.getByRole('contentinfo').querySelector('a[href^="mailto:"]')).toBeNull();
  });

  it('provides footer navigation and contact actions', () => {
    window.history.pushState({}, '', '/');
    render(<App />);
    expect(screen.getByRole('navigation', { name: 'Footer navigation' })).toBeInTheDocument();
    expect(screen.getByRole('contentinfo').querySelector('a[href="mailto:astralpoolsplumbing@gmail.com"]')).not.toBeNull();
  });

  it('shows project photos without links to individual pages', () => {
    window.history.pushState({}, '', '/projects');
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Marassi Shore' })).toBeInTheDocument();
    expect(document.querySelector('a[href^="/projects/"]')).toBeNull();
    expect(screen.getByAltText(/Project sign for the Al Lawzi/).closest('a')).toBeNull();
    expect(screen.queryByText(/Select a photograph to view it larger/i)).not.toBeInTheDocument();
  });

  it('keeps every service on the Services page without separate service links', () => {
    window.history.pushState({}, '', '/services');
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Plumbing' })).toBeInTheDocument();
    expect(document.querySelector('a[href^="/services/"]')).toBeNull();
  });

  it('includes the company structure on the About page', () => {
    render(<App initialPath="/about" />);
    expect(screen.getByRole('heading', { name: 'Company structure' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Executive Management' })).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Executive Management' })).toHaveAccessibleDescription(/Accounts, Projects and Office Administration report to Executive Management/);
  });

  it.each([
    ['/about', /Our story/i],
    ['/services', /Our services/i],
    ['/services/pools', /Our services/i],
    ['/company-structure', /Our story/i],
    ['/contact', /Get in touch/i],
    ['/projects/marassi-shore', /^Projects$/i],
  ])('renders %s directly', (path, heading) => {
    window.history.pushState({}, '', path);
    render(<App />);
    expect(screen.getByRole('heading', { name: heading, level: 1 })).toBeInTheDocument();
  });
});
