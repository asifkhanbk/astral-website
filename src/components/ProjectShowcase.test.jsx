import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ProjectShowcase } from './ProjectShowcase';

const featuredProjects = [
  {
    slug: 'one-only-resort',
    name: 'One & Only Resort',
    type: 'Swimming pool works',
    featuredImage: '/one-only.webp',
    featuredWidth: 1672,
    featuredHeight: 941,
    alt: 'One and Only Resort pool',
  },
  {
    slug: 'marassi-shore',
    name: 'Marassi Shore',
    type: 'Swimming pool / plant room',
    featuredImage: '/marassi-shore.webp',
    featuredWidth: 1672,
    featuredHeight: 941,
    alt: 'Marassi Shore pool',
  },
  {
    slug: 'seef-terrasse',
    name: 'Seef Terrasse',
    type: 'Infinity pool',
    featuredImage: '/seef-terrasse.webp',
    featuredWidth: 1672,
    featuredHeight: 941,
    alt: 'Seef Terrasse pool',
  },
];

function setReducedMotion(matches) {
  window.matchMedia = vi.fn().mockImplementation(() => ({
    matches,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

describe('ProjectShowcase', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    setReducedMotion(false);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('advances through the approved project sequence every five seconds', () => {
    render(<ProjectShowcase projects={featuredProjects} intervalMs={5000} />);

    expect(screen.getByRole('button', { name: 'Show One & Only Resort' })).toHaveAttribute('aria-pressed', 'true');

    act(() => vi.advanceTimersByTime(5000));
    expect(screen.getByRole('button', { name: 'Show Marassi Shore' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('pauses while hovered and resumes after hover ends', () => {
    render(<ProjectShowcase projects={featuredProjects} intervalMs={5000} />);
    const region = screen.getByRole('region', { name: 'Featured projects' });

    fireEvent.mouseEnter(region);
    act(() => vi.advanceTimersByTime(5000));
    expect(screen.getByRole('button', { name: 'Show One & Only Resort' })).toHaveAttribute('aria-pressed', 'true');

    fireEvent.mouseLeave(region);
    act(() => vi.advanceTimersByTime(5000));
    expect(screen.getByRole('button', { name: 'Show Marassi Shore' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('allows direct selection with labelled progress controls', () => {
    render(<ProjectShowcase projects={featuredProjects} intervalMs={5000} />);

    fireEvent.click(screen.getByRole('button', { name: 'Show Seef Terrasse' }));

    expect(screen.getByRole('button', { name: 'Show Seef Terrasse' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('heading', { name: 'Seef Terrasse' })).toBeInTheDocument();
  });

  it('stays static when reduced motion is preferred', () => {
    setReducedMotion(true);
    render(<ProjectShowcase projects={featuredProjects} intervalMs={5000} />);

    act(() => vi.advanceTimersByTime(10000));

    expect(screen.getByRole('button', { name: 'Show One & Only Resort' })).toHaveAttribute('aria-pressed', 'true');
  });
});
