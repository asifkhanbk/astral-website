import { describe, expect, it } from 'vitest';
import { featuredProjectSlugs, projects } from './projects';

describe('project data', () => {
  it('contains the complete 13-project portfolio', () => {
    expect(projects).toHaveLength(13);
    expect(new Set(projects.map(({ slug }) => slug)).size).toBe(13);
  });

  it('defines the approved homepage sequence', () => {
    expect(featuredProjectSlugs).toEqual([
      'one-only-resort',
      'marassi-shore',
      'seef-terrasse',
    ]);
    expect(featuredProjectSlugs.every((slug) => projects.some((project) => project.slug === slug))).toBe(true);
  });

  it('provides meaningful text and image metadata for every project', () => {
    projects.forEach((project) => {
      expect(project.name).toBeTruthy();
      expect(project.type).toBeTruthy();
      expect(project.image).toBeTruthy();
      expect(project.alt.length).toBeGreaterThan(12);
    });
  });
});
