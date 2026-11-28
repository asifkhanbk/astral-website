import { describe, expect, it } from 'vitest';
import { featuredProjectSlugs, projects } from './projects';

describe('project data', () => {
  it('contains the complete 15-project portfolio', () => {
    expect(projects).toHaveLength(15);
    expect(new Set(projects.map(({ slug }) => slug)).size).toBe(15);
  });

  it('defines the approved homepage sequence', () => {
    expect(featuredProjectSlugs).toEqual([
      'one-only-resort',
      'marassi-shore',
      'seef-terrasse',
    ]);
    expect(featuredProjectSlugs.every((slug) => projects.some((project) => project.slug === slug))).toBe(true);
  });

  it('uses photo-preserving enhanced versions for small originals', () => {
    for (const slug of ['seef-terrasse', 'park-3-riffa-views', 'marassi-shore']) {
      expect(projects.find(project => project.slug === slug).image).toContain('/enhanced/');
    }
  });

  it('records original image widths to avoid enlarging low-resolution photos', () => {
    expect(projects.find(project => project.slug === 'seef-terrasse').originalWidth).toBe(360);
    expect(projects.every(project => project.originalWidth > 0)).toBe(true);
  });

  it('provides meaningful text and image metadata for every project', () => {
    projects.forEach((project) => {
      expect(project.name).toBeTruthy();
      expect(project.type).toBeTruthy();
      expect(project.image).toBeTruthy();
      expect(project.alt.length).toBeGreaterThan(12);
    });
  });

  it('provides enhanced 16:9 metadata for every featured project', () => {
    const featuredProjects = featuredProjectSlugs.map((slug) =>
      projects.find((project) => project.slug === slug),
    );

    featuredProjects.forEach((project) => {
      expect(project.featuredImage).toBeTruthy();
      expect(project.featuredWidth).toBeGreaterThanOrEqual(1536);
      expect(project.featuredWidth / project.featuredHeight).toBeCloseTo(16 / 9, 2);
    });
  });
});
