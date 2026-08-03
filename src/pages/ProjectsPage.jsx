import { ArrowLeft } from 'lucide-react';
import { SiteFooter } from '../components/SiteFooter';

export function ProjectsPage({ projects }) {
  return (
    <>
      <main id="main-content" className="projects-page" tabIndex={-1}>
        <header className="projects-page-hero">
          <div>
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

        <section className="projects-page-gallery" aria-label="Complete project portfolio">
          <div className="projects-page-grid">
            {projects.map((project, index) => (
              <article className="projects-page-item" key={project.slug}>
                <div className="projects-page-image">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    fetchPriority={index === 0 ? 'high' : 'auto'}
                    decoding="async"
                  />
                </div>
                <div className="projects-page-copy">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <p>{project.type}</p>
                    <h2>{project.name}</h2>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
