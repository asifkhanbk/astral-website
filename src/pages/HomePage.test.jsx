import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HomePage } from './HomePage';

describe('HomePage', () => {
  it('presents work before the engineering story and keeps contact anchors ready', () => {
    const { container } = render(<HomePage />);
    const order = [...container.querySelectorAll('section[id]')].map(section => section.id);
    expect(order).toEqual(['home', 'projects', 'about', 'services', 'clients', 'closing-note', 'contact']);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Extraordinary spaces begin with water.');
    expect(screen.getByRole('heading', { name: 'Behind the calm.' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Pool Pumps' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore pool equipment/ })).toHaveAttribute('href', '/products');
    expect(screen.getByRole('link', { name: /View all projects/ })).toHaveAttribute('href', '/projects');
    expect(screen.getByText('أسترال لبرك السباحة والسباكة ذ.م.م')).toHaveAttribute('lang', 'ar');
  });
});
