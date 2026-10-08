import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProductsPage } from './ProductsPage';

describe('ProductsPage', () => {
  it('retains the complete catalogue and directs supply enquiries to contact', () => {
    render(<ProductsPage />);
    for (const title of ['Pool Pumps', 'Filters', 'Chillers', 'Pool Heaters', 'Underwater Lights', 'Dosing Systems', 'SS Ladders', 'Pool Accessories', 'Floating Hose']) {
      expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
    }
    for (const item of ['Tiles', 'Mosaic finishes', 'Valves and fittings', 'Pool covers', 'Cleaning equipment', 'Wellness equipment']) expect(screen.getByText(item)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Discuss your requirements/ })).toHaveAttribute('href', '/#contact');
    expect(screen.getByRole('link', { name: 'Telephone +973 7708 8685' })).toHaveAttribute('href', 'tel:+97377088685');
  });
});
