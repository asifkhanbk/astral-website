import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SiteFooter } from './SiteFooter';

describe('SiteFooter', () => {
  it('renders the shared promise, contact details, and footer photograph', () => {
    const { container } = render(<SiteFooter />);
    expect(screen.getByText('Our Promise')).toBeInTheDocument();
    expect(screen.getByText('Contact Us')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Refined indoor-outdoor pool with architectural lighting' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Telephone +973 7708 8685' })).toHaveAttribute('href', 'tel:+97377088685');
    expect(container.querySelector('.contact-wave')).not.toBeInTheDocument();
  });
});
