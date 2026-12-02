import { ArrowLeft } from 'lucide-react';
import { SiteFooter } from '../components/SiteFooter';

const featuredSlugs = ['one-only-resort', 'marassi-shore', 'seef-terrasse'];
const wideIndexes = new Set([0, 4, 8]);
const tallIndexes = new Set([2, 6]);

export function ProjectsPage({ projects }) {
  const featuredProjects = featuredSlugs.map((slug) => projects.find((project) => project.slug === slug));
  const remainingProjects = projects.filter((project) => !featuredSlugs.includes(project.slug));
  const heroProject = featuredProjects.find((project) => project.slug === 'marassi-shore');

  return (
    <>
      <main id="main-content" className="projects-page" tabIndex={-1}>
        <header className="projects-page-hero">
          <img
            src={heroProject.featuredImage}
            alt="Marassi Shore project hero"
            width={heroProject.featuredWidth}
            height={heroProject.featuredHeight}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <div className="projects-page-hero-overlay" aria-hidden="true" />
          <div className="projects-page-hero-copy">
            <p>Selected work across Bahrain</p>
            <h1>Our projects</h1>
            <span>
              Pool, fountain, plumbing, cooling, lighting, and MEP works delivered
              across residential, commercial, hospitality, and public settings.
            </span>
          </div>
          <a href="/">
            <ArrowLeft size={18} aria-hidden="true" focusable="false" /> Back to home
          </a>
        </header>

        <section className="projects-page-featured" aria-label="Featured projects">
          {featuredProjects.map((project, index) => (
            <article
              className={`projects-page-feature${index === 1 ? ' is-reversed' : ''}`}
              key={project.slug}
            >
              <div className="projects-page-feature-image">
                <img
                  src={project.featuredImage}
                  alt={project.alt}
                  width={project.featuredWidth}
                  height={project.featuredHeight}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? 'high' : 'auto'}
                  decoding="async"
                />
              </div>
              <div className="projects-page-feature-copy">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{project.type}</p>
                <h2>{project.name}</h2>
              </div>
            </article>
          ))}
        </section>

        <section className="projects-page-editorial-grid" aria-label="Complete project portfolio">
          {remainingProjects.map((project, index) => {
            const itemClasses = [
              'projects-page-editorial-item',
              wideIndexes.has(index) && 'is-wide',
              tallIndexes.has(index) && 'is-tall',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <article className={itemClasses} key={project.slug}>
                <div className="projects-page-editorial-image">
                  <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
                </div>
                <div className="projects-page-editorial-copy">
                  <span>{String(index + 4).padStart(2, '0')}</span>
                  <p>{project.type}</p>
                  <h2>{project.name}</h2>
                </div>
              </article>
            );
          })}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
