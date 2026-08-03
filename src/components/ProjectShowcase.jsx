import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setPrefersReducedMotion(event.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return prefersReducedMotion;
}

export function ProjectShowcase({ projects, intervalMs = 5000 }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || isPaused || projects.length < 2) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % projects.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs, isPaused, prefersReducedMotion, projects.length]);

  if (projects.length === 0) return null;

  return (
    <section
      id="projects"
      className="project-showcase"
      aria-label="Featured projects"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsPaused(false);
      }}
    >
      <div className="project-showcase-slides">
        {projects.map((project, index) => {
          const isActive = index === activeIndex;
          return (
            <figure
              className={`project-showcase-slide${isActive ? ' is-active' : ''}`}
              aria-hidden={!isActive}
              key={project.slug}
            >
              <img
                src={project.featuredImage}
                alt={project.alt}
                width={project.featuredWidth}
                height={project.featuredHeight}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
              <div className="project-showcase-overlay" />
              <figcaption className="project-showcase-copy">
                <span>Selected Project</span>
                <p>{project.type}</p>
                <h2>{project.name}</h2>
                <a href="/projects">
                  Explore all projects <ArrowRight size={18} aria-hidden="true" focusable="false" />
                </a>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <div className="project-showcase-progress" aria-label="Choose featured project">
        {projects.map((project, index) => (
          <button
            type="button"
            aria-label={`Show ${project.name}`}
            aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)}
            key={project.slug}
          >
            <span aria-hidden="true" />
          </button>
        ))}
      </div>
    </section>
  );
}
