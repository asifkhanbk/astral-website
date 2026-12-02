import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProjectsPage } from './ProjectsPage';

const oneOnlyResort = {
  slug: 'one-only-resort',
  name: 'One & Only Resort',
  type: 'Swimming pool works',
  image: '/one-only-resort.webp',
  alt: 'One & Only Resort pool',
  featuredImage: '/one-only-resort-featured.webp',
  featuredWidth: 1672,
  featuredHeight: 941,
};

const marassiShore = {
  slug: 'marassi-shore',
  name: 'Marassi Shore',
  type: 'Swimming pool / plant room',
  image: '/marassi-shore.webp',
  alt: 'Marassi Shore pool',
  featuredImage: '/marassi-shore-featured.webp',
  featuredWidth: 1672,
  featuredHeight: 941,
};

const seefTerrasse = {
  slug: 'seef-terrasse',
  name: 'Seef Terrasse',
  type: 'Infinity pool',
  image: '/seef-terrasse.webp',
  alt: 'Seef Terrasse pool',
  featuredImage: '/seef-terrasse-featured.webp',
  featuredWidth: 1672,
  featuredHeight: 941,
};

const additionalProjects = Array.from({ length: 10 }, (_, index) => ({
  slug: `additional-project-${index + 1}`,
  name: `Additional Project ${index + 1}`,
  type: `Project type ${index + 1}`,
  image: `/additional-project-${index + 1}.webp`,
  alt: `Additional Project ${index + 1} image`,
}));

const allThirteenProjects = [
  additionalProjects[0],
  marassiShore,
  additionalProjects[1],
  seefTerrasse,
  oneOnlyResort,
  ...additionalProjects.slice(2),
];

describe('ProjectsPage', () => {
  it('renders the approved editorial portfolio structure', () => {
    const { container } = render(<ProjectsPage projects={allThirteenProjects} />);

    expect(screen.getByRole('heading', { name: 'Our projects' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Marassi Shore project hero' })).toHaveAttribute(
      'src',
      marassiShore.featuredImage,
    );
    expect(container.querySelectorAll('.projects-page-feature')).toHaveLength(3);
    expect(container.querySelectorAll('.projects-page-editorial-item')).toHaveLength(10);
    expect(container.querySelectorAll('.projects-page-feature.is-reversed')).toHaveLength(1);
    expect(container.querySelectorAll('.projects-page-editorial-item.is-wide')).toHaveLength(3);
    expect(screen.getAllByRole('article')).toHaveLength(13);
  });

  it('renders every project name and type exactly once inside its article', () => {
    const { container } = render(<ProjectsPage projects={allThirteenProjects} />);
    const articles = container.querySelectorAll('article');

    allThirteenProjects.forEach((project) => {
      const article = Array.from(articles).find((element) => element.textContent?.includes(project.name));

      expect(article).toBeTruthy();
      expect(within(article).getAllByText(project.name, { exact: true })).toHaveLength(1);
      expect(within(article).getAllByText(project.type, { exact: true })).toHaveLength(1);
    });
  });

  it('uses the intended loading priority for feature and gallery images', () => {
    render(<ProjectsPage projects={allThirteenProjects} />);

    expect(screen.getByRole('img', { name: oneOnlyResort.alt })).toHaveAttribute('loading', 'eager');
    expect(screen.getByRole('img', { name: marassiShore.alt })).toHaveAttribute('loading', 'lazy');
    expect(screen.getByRole('img', { name: seefTerrasse.alt })).toHaveAttribute('loading', 'lazy');
    additionalProjects.forEach((project) => {
      expect(screen.getByRole('img', { name: project.alt })).toHaveAttribute('loading', 'lazy');
    });
  });

  it('provides a clear route back to the homepage', () => {
    render(<ProjectsPage projects={allThirteenProjects} />);

    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/');
  });
});
