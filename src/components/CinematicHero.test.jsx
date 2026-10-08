import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CinematicHero } from './CinematicHero';

let queries, visibility, disconnected;
beforeEach(() => {
  queries = new Map();
  window.matchMedia = vi.fn((query) => {
    if (!queries.has(query)) {
      const listeners = new Set();
      queries.set(query, { matches: false, media: query, addEventListener: (_, fn) => listeners.add(fn),
        removeEventListener: (_, fn) => listeners.delete(fn), change(value) { this.matches = value; listeners.forEach(fn => fn(this)); } });
    }
    return queries.get(query);
  });
  visibility = null;
  disconnected = false;
  vi.stubGlobal('IntersectionObserver', class {
    constructor(fn) { visibility = fn; }
    observe() {}
    disconnect() { disconnected = true; }
  });
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(function () {
    this.dispatchEvent(new Event('playing')); return Promise.resolve();
  });
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(function () { this.dispatchEvent(new Event('pause')); });
  vi.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => {});
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); delete navigator.connection; });
const enter = () => act(() => visibility([{ isIntersecting: true }]));
const exit = () => act(() => visibility([{ isIntersecting: false }]));

describe('CinematicHero', () => {
  it('shows readable content and a silent inline loop', () => {
    const { container } = render(<CinematicHero />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Extraordinary spaces begin with water.');
    expect(screen.getByRole('link', { name: /Explore our work/ })).toHaveAttribute('href', '/projects');
    const video = container.querySelector('video');
    expect(video.muted).toBe(true);
    expect(video.loop).toBe(true);
    expect(video).toHaveAttribute('playsinline');
    expect(video).toHaveAttribute('src', '/media/astral-water-desktop.mp4');
  });
  it('keeps a manual pause when leaving and returning to the viewport', async () => {
    render(<CinematicHero />); enter();
    fireEvent.click(await screen.findByRole('button', { name: 'Pause background video' }));
    exit(); enter();
    expect(screen.getByRole('button', { name: 'Play background video' })).toBeInTheDocument();
  });
  it('detaches sources when reduced motion changes and disconnects on unmount', () => {
    const { container, unmount } = render(<CinematicHero />); enter();
    act(() => queries.get('(prefers-reduced-motion: reduce)').change(true));
    expect(container.querySelector('video')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toBeVisible();
    unmount(); expect(disconnected).toBe(true);
  });
  it('avoids requesting video for save-data and missing preference APIs', () => {
    Object.defineProperty(navigator, 'connection', { configurable: true, value: { saveData: true } });
    const { container, unmount } = render(<CinematicHero />);
    expect(container.querySelector('video')).not.toBeInTheDocument();
    unmount(); delete navigator.connection; window.matchMedia = undefined;
    const fallback = render(<CinematicHero />);
    expect(fallback.container.querySelector('video')).not.toBeInTheDocument();
  });
  it('keeps the poster and offers play when autoplay is rejected', async () => {
    HTMLMediaElement.prototype.play.mockRejectedValue(new Error('NotAllowedError'));
    render(<CinematicHero />); enter();
    expect(await screen.findByRole('button', { name: 'Play background video' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Swimming pool/ })).toBeVisible();
  });
  it('uses a static poster after a media failure', () => {
    const { container } = render(<CinematicHero />);
    fireEvent.error(container.querySelector('video'));
    expect(container.querySelector('video')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore our work/ })).toBeVisible();
  });
  it('pauses while the document is hidden and resumes when visible', async () => {
    render(<CinematicHero />); enter();
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    fireEvent(document, new Event('visibilitychange'));
    expect(screen.getByRole('button', { name: 'Play background video' })).toBeInTheDocument();
    Object.defineProperty(document, 'hidden', { configurable: true, value: false });
    fireEvent(document, new Event('visibilitychange'));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Pause background video' })).toBeInTheDocument());
  });
  it('starts and stops playback on scroll without IntersectionObserver', () => {
    delete window.IntersectionObserver;
    let top = 1000;
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(() => ({ top, bottom: top + 800, left: 0, right: 1000, width: 1000, height: 800 }));
    render(<CinematicHero />);
    expect(screen.getByRole('button', { name: 'Play background video' })).toBeInTheDocument();
    top = 0; fireEvent.scroll(window);
    expect(screen.getByRole('button', { name: 'Pause background video' })).toBeInTheDocument();
    top = -1000; fireEvent.scroll(window);
    expect(screen.getByRole('button', { name: 'Play background video' })).toBeInTheDocument();
    top = 0; fireEvent.resize(window);
    expect(screen.getByRole('button', { name: 'Pause background video' })).toBeInTheDocument();
  });
  it('selects the lighter video when the viewport changes', () => {
    const { container } = render(<CinematicHero />);
    act(() => queries.get('(max-width: 767px)').change(true));
    expect(container.querySelector('video')).toHaveAttribute('src', '/media/astral-water-mobile.mp4');
  });
});
