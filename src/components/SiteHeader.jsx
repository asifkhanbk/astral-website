import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLockup } from './BrandLockup';

const items = [
  { label: 'Work', path: '/projects', page: 'projects' },
  { label: 'About', anchor: 'about' },
  { label: 'Capabilities', anchor: 'services' },
  { label: 'Products', path: '/products', page: 'products' },
  { label: 'Contact', anchor: 'contact' },
];

export function SiteHeader({ currentPage }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef(null);
  const panel = useRef(null);
  const pendingAnchor = useRef(null);
  const close = (restoreFocus = true) => { setOpen(false); if (restoreFocus) toggle.current?.focus(); };

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector('a')?.focus();
    const keydown = (event) => {
      if (event.key === 'Escape') close();
      if (event.key !== 'Tab') return;
      const links = [...panel.current.querySelectorAll('a'), toggle.current];
      const index = links.indexOf(document.activeElement);
      event.preventDefault();
      links[(index + (event.shiftKey ? -1 : 1) + links.length) % links.length].focus();
    };
    const resize = () => { if (window.innerWidth > 900) close(); };
    document.addEventListener('keydown', keydown);
    window.addEventListener('resize', resize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', keydown);
      window.removeEventListener('resize', resize);
    };
  }, [open]);

  useEffect(() => {
    if (open || !pendingAnchor.current) return;
    const anchor = pendingAnchor.current;
    pendingAnchor.current = null;
    window.history.pushState({}, '', `#${anchor}`);
    const target = document.getElementById(anchor);
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView?.();
    }
  }, [open]);

  const links = () => items.map((item) => (
    <a key={item.label} href={item.path || `${currentPage === 'home' ? '' : '/'}#${item.anchor}`}
      aria-current={item.page === currentPage ? 'page' : undefined} onClick={(event) => {
        if (!open) return;
        if (item.anchor && currentPage === 'home') {
          event.preventDefault();
          pendingAnchor.current = item.anchor;
        }
        close(!pendingAnchor.current);
      }}>
      {item.label}
    </a>
  ));

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={`cinema-header${scrolled || open || currentPage !== 'home' ? ' is-solid' : ''}`}>
        <a className="cinema-brand" href="/" aria-label="Astral home"><BrandLockup compact /></a>
        <nav className="cinema-desktop-nav" aria-label="Main navigation">{links()}</nav>
        <button className="cinema-menu-toggle" ref={toggle} aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open} aria-controls="cinema-mobile-nav" onClick={() => setOpen(!open)}>
          <span>{open ? 'Close' : 'Menu'}</span>{open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>
      {open && <div className="cinema-mobile-menu" ref={panel} id="cinema-mobile-nav" role="dialog" aria-modal="true" aria-label="Site menu">
        <span className="cinema-eyebrow">Explore Astral</span>
        <nav aria-label="Mobile navigation">{links()}</nav>
        <p>Kingdom of Bahrain</p>
      </div>}
    </>
  );
}
