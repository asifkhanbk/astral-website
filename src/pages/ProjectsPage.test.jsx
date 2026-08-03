import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProjectsPage } from './ProjectsPage';

const projects = [
  {
    slug: 'project-one',
    name: 'Project One',
    type: 'Swimming pool works',
    image: '/project-one.webp',
    alt: 'Swimming pool at Project One',
  },
  {
    slug: 'project-two',
    name: 'Project Two',
    type: 'Water feature works',
    image: '/project-two.webp',
    alt: 'Water feature at Project Two',
  },
];

describe('ProjectsPage', () => {
  it('renders every project with its name and work type', () => {
    render(<ProjectsPage projects={projects} />);

    expect(screen.getByRole('heading', { name: 'Our projects' })).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(2);
    expect(screen.getByRole('heading', { name: 'Project One' })).toBeInTheDocument();
    expect(screen.getByText('Swimming pool works')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Project Two' })).toBeInTheDocument();
    expect(screen.getByText('Water feature works')).toBeInTheDocument();
  });

  it('eager-loads the leading image and lazy-loads the remaining gallery', () => {
    render(<ProjectsPage projects={projects} />);

    expect(screen.getByRole('img', { name: projects[0].alt })).toHaveAttribute('loading', 'eager');
    expect(screen.getByRole('img', { name: projects[1].alt })).toHaveAttribute('loading', 'lazy');
  });

  it('provides a clear route back to the homepage', () => {
    render(<ProjectsPage projects={projects} />);

    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/');
  });
});
