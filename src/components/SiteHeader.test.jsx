import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SiteHeader } from './SiteHeader';

describe('SiteHeader', () => {
  it('routes secondary page visitors to home sections and the catalogue', () => {
    render(<SiteHeader currentPage="projects" />);
    const nav = within(screen.getByRole('navigation', { name: 'Main navigation' }));
    expect(nav.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/projects');
    expect(nav.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'page');
    expect(nav.getByRole('link', { name: 'Products' })).toHaveAttribute('href', '/products');
    expect(nav.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/#contact');
    expect(screen.getByText('أسترال لبرك السباحة والسباكة ذ.م.م')).toHaveAttribute('dir', 'rtl');
  });
  it('closes the mobile menu with Escape and restores focus', () => {
    render(<SiteHeader currentPage="home" />);
    const toggle = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const nav = screen.getByRole('navigation', { name: 'Mobile navigation' });
    within(nav).getByRole('link', { name: 'Work' }).focus();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveFocus();
    expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument();
  });
  it.each(['products', 'projects'])('keeps the %s header readable over the page background', (page) => {
    const { container } = render(<SiteHeader currentPage={page} />);
    expect(container.querySelector('header')).toHaveClass('is-solid');
  });
  it('scrolls home anchors after closing the mobile menu and unlocking the body', () => {
    window.history.replaceState({}, '', '/');
    const target = document.createElement('section'); target.id = 'contact';
    let overflowAtScroll;
    target.scrollIntoView = () => { overflowAtScroll = document.body.style.overflow; };
    document.body.appendChild(target);
    render(<SiteHeader currentPage="home" />);
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
    const contact = within(screen.getByRole('navigation', { name: 'Mobile navigation' })).getByRole('link', { name: 'Contact' });
    expect(contact).toHaveAttribute('href', '#contact');
    fireEvent.click(contact);
    expect(screen.getByRole('button', { name: 'Open menu' })).toHaveAttribute('aria-expanded', 'false');
    expect(overflowAtScroll).toBe('');
    expect(target).toHaveFocus();
    target.remove(); window.history.replaceState({}, '', '/');
  });
});
