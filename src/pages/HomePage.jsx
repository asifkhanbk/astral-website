import { ArrowUpRight } from 'lucide-react';
import { CinematicHero } from '../components/CinematicHero';
import { SiteFooter } from '../components/SiteFooter';
import { projects } from '../data/projects';
import { capabilities, clientGroups } from '../data/company';
import equipmentRoom from '../assets/equipment-room.webp';
import siteService from '../assets/site-service.webp';
import './HomePage.css';

const selected = ['marassi-shore', 'seef-terrasse', 'one-only-resort'].map(slug => projects.find(project => project.slug === slug));

export function HomePage() {
  return (
    <>
      <main id="main-content" className="cinema-home" tabIndex={-1}>
        <CinematicHero />
        <section id="projects" className="cinema-work" aria-labelledby="cinema-work-title">
          <div className="cinema-section-heading">
            <div><p className="cinema-eyebrow">01 / Selected work</p><h2 id="cinema-work-title">Water. Space. <br /><em>Possibility.</em></h2></div>
            <div className="cinema-section-aside"><p>Pool and water environments across residential, hospitality, and commercial settings.</p><a className="cinema-link" href="/projects">View all projects <ArrowUpRight size={18} aria-hidden="true" /></a></div>
          </div>
          <div className="cinema-project-list">
            {selected.map((project, index) => (
              <article className={`cinema-project cinema-project-${index}`} key={project.slug}>
                <a href="/projects" aria-label={`Explore ${project.name}`}>
                  <div className="cinema-project-image"><img src={project.featuredImage || project.image} alt={project.alt}
                    width={project.featuredWidth || 1672} height={project.featuredHeight || 941} loading="lazy" decoding="async" /></div>
                  <div className="cinema-project-caption"><div><span>{project.type}</span><h3>{project.name}</h3></div><ArrowUpRight size={24} aria-hidden="true" /></div>
                </a>
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="cinema-about" aria-labelledby="cinema-about-title">
          <div className="cinema-about-copy"><p className="cinema-eyebrow">02 / The craft beneath</p><h2 id="cinema-about-title">Behind <br /><em>the calm.</em></h2>
            <p>A beautiful pool begins long before the first reflection. It takes careful planning, coordinated systems, and disciplined work on site.</p>
            <p>Astral brings together civil, plumbing, HDPE, electrical, and maintenance teams—from construction through handover and ongoing care.</p>
            <div className="cinema-about-note"><span>Established in 2016</span><span>Kingdom of Bahrain</span></div>
          </div>
          <div className="cinema-about-media"><figure><img src={equipmentRoom} alt="Pool filtration equipment and pipework" width="990" height="1400" loading="lazy" decoding="async" /><figcaption>Precision beneath every surface.</figcaption></figure>
            <figure><img src={siteService} alt="Pool maintenance and site support" width="990" height="1400" loading="lazy" decoding="async" /><figcaption>Care that continues after handover.</figcaption></figure>
          </div>
        </section>
        <section id="services" className="cinema-services" aria-labelledby="cinema-services-title">
          <div className="cinema-section-heading"><div><p className="cinema-eyebrow">03 / Our capabilities</p><h2 id="cinema-services-title">Considered design. <br /><em>Complete delivery.</em></h2></div>
            <p className="cinema-section-aside">From the pool structure to the systems that keep it working, one coordinated partner.</p></div>
          <div className="cinema-capabilities">{capabilities.map(([category, description], index) => (
            <div className="cinema-capability" key={category}><span>{String(index + 1).padStart(2, '0')}</span><h3>{category}</h3><p>{description}</p></div>
          ))}</div>
          <a className="cinema-link" href="/products">Explore pool equipment <ArrowUpRight size={18} aria-hidden="true" /></a>
        </section>
        <section id="clients" className="cinema-trust" aria-labelledby="cinema-trust-title">
          <div className="cinema-section-heading"><div><p className="cinema-eyebrow">04 / Relationships built on trust</p><h2 id="cinema-trust-title">Across Bahrain. <br /><em>Across ambitions.</em></h2></div>
            <p className="cinema-section-aside">Residential, commercial, and institutional project teams supported by clear communication and dependable service.</p></div>
          <div className="cinema-client-groups">{clientGroups.map(group => <div key={group.title}><h3>{group.title}</h3><ul>{group.clients.map(client => <li key={client}>{client}</li>)}</ul></div>)}</div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
