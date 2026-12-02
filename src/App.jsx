import { useEffect, useState } from 'react';
import { observeReveals } from './motion';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { projects } from './data/projects';
import { products, retailEssentials } from './data/products';
import { capabilities, clientGroups } from './data/company';
import logo from './assets/astral-logo-transparent.png';
import hero from './assets/home-courtyard-1672.webp';
import heroMedium from './assets/home-courtyard-1200.webp';
import heroSmall from './assets/home-courtyard-768.webp';
import courtyard from './assets/arabian-courtyard.webp';
import aboutStory from './assets/about-story-architecture.webp';
import aboutStorySmall from './assets/about-story-architecture-768.webp';
import equipment from './assets/service-engineering-plumbing.webp';
import equipmentSmall from './assets/service-engineering-plumbing-720.webp';
import poolConstruction from './assets/service-pool-construction.webp';
import poolConstructionSmall from './assets/service-pool-construction-720.webp';
import maintenance from './assets/service-maintenance.webp';
import maintenanceSmall from './assets/service-maintenance-720.webp';
import wellness from './assets/service-wellness.webp';
import wellnessSmall from './assets/service-wellness-720.webp';
import waterFeature from './assets/service-water-feature.webp';
import waterFeatureSmall from './assets/service-water-feature-720.webp';
import aboutBanner from './assets/about-banner-new.webp';
import aboutBannerMedium from './assets/about-banner-new-1200.webp';
import aboutBannerSmall from './assets/about-banner-new-768.webp';
import projectsBanner from './assets/projects-banner-new.webp';
import projectsBannerMedium from './assets/projects-banner-new-1200.webp';
import projectsBannerSmall from './assets/projects-banner-new-768.webp';
import productsBanner from './assets/products-banner-new.webp';
import productsBannerMedium from './assets/products-banner-new-1200.webp';
import productsBannerSmall from './assets/products-banner-new-768.webp';
import contactBanner from './assets/contact-architecture.webp';
import contactBannerMedium from './assets/contact-architecture-1200.webp';
import contactBannerSmall from './assets/contact-architecture-768.webp';
import servicesBanner from './assets/services-banner-new.webp';
import servicesBannerMedium from './assets/services-banner-new-1200.webp';
import servicesBannerSmall from './assets/services-banner-new-768.webp';

const nav = [['Home', '/'], ['About Us', '/about'], ['Services', '/services'], ['Projects', '/projects'], ['Products', '/products'], ['Contact', '/contact']];
const slug = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
const expertise = [
  ['Civil Works', 'Pool structures, balance tanks, water features, waterproofing, tiling, and related finishing works.'],
  ['HDPE & Mechanical', 'High-density polyethylene (HDPE) piping, pump rooms, filtration systems, pressure lines, testing, and commissioning.'],
  ['Electrical Systems', 'Pump power supply, underwater lighting, control panels, and automation systems for pools and water features.'],
  ['Plumbing Networks', 'Water supply, drainage, CDP, filtration connections, valves, fittings, rainwater harvesting, and irrigation.'],
];
const values = [
  ['Vision', 'To become a trusted name in the Kingdom of Bahrain for innovative and high quality swimming pool solutions.'],
  ['Mission', 'To deliver reliable pool and plumbing solutions with careful planning, quality materials, and dependable service.'],
  ['Core Values', 'Quality, integrity, clear communication, and customer satisfaction guide our work from planning to after-sales support.'],
];
const why = ['Experienced and dedicated team', 'Customized design approach', 'High-quality materials and equipment', 'Timely project execution', 'Transparent communication', 'Reliable after-sales support'];
const branches = [['Accounts', []], ['Projects', ['Project Manager', 'Site Engineer', 'Site Supervisor', 'Technician', 'Helper 1']], ['Office Administration', ['Logistics', 'Purchase', 'Project Support', 'Document Controller']]];

function Header({ path }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = e => { if (e.key === 'Escape') { setOpen(false); document.querySelector('.menu-toggle')?.focus(); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  return <><a className="skip" href="#main-content">Skip to content</a><header className="site-header"><a href="/" className="brand"><img src={logo} width="636" height="231" alt="" /><span><strong>ASTRAL</strong><small>Pools and Plumbing W.L.L.</small><small lang="ar" dir="rtl">أسترال لبرك السباحة والسباكة ذ.م.م</small></span></a><button className="menu-toggle" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '×' : '☰'}</span></button><nav id="navigation" className={open ? 'open' : ''} aria-label="Main navigation">{nav.filter(([, href]) => href !== '/contact').map(([label, href]) => <a key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</a>)}<a className="button nav-cta" href="/contact" aria-current={path === '/contact' ? 'page' : undefined}>Get in touch</a></nav></header></>;
}
function Footer({ isContact }) {
  return <footer className="footer" id="contact">
    {!isContact && <div className="wrap footer-invitation"><div><p className="eyebrow">Let’s work together</p><h2>Let’s shape your next exceptional space.</h2></div><a className="button" href="/contact">Start a conversation</a></div>}
    <div className={`wrap footer-main${isContact ? ' footer-main-compact' : ''}`}>
      <div className="footer-intro"><a href="/" className="brand footer-brand"><img src={logo} width="636" height="231" alt="" /><span><strong>ASTRAL</strong><small>Pools and Plumbing W.L.L.</small><small lang="ar" dir="rtl">أسترال لبرك السباحة والسباكة ذ.م.م</small></span></a><p>Swimming pools, plumbing and water solutions across the Kingdom of Bahrain.</p></div>
      <nav className="footer-nav" aria-label="Footer navigation"><h3>Explore</h3>{nav.map(([label,href]) => <a href={href} key={href}>{label}</a>)}</nav>
      {!isContact && <div className="footer-contact"><h3>Get in touch</h3><address>P.O. Box 82365 &nbsp;·&nbsp; C.R. 151782-1<br />Flat 14, Building 446P<br />Road 1206, Block 712, Al Ramli<br />Kingdom of Bahrain</address><a href="tel:+97377088685">+973 7708 8685</a><a href="tel:+97339856743">+973 3985 6743</a><a href="tel:+97333664081">+973 3366 4081</a><a href="mailto:astralpoolsplumbing@gmail.com">astralpoolsplumbing@gmail.com</a></div>}
    </div><div className="wrap footer-bottom"><span>© Astral Pools and Plumbing W.L.L. All rights reserved.</span></div>
  </footer>;
}
function Intro({ eyebrow, title, text }) {
  const isAbout = eyebrow === 'About Astral';
  const isServices = eyebrow === 'What we do';
  const isProjects = eyebrow === 'Our work';
  const isProducts = eyebrow === 'Equipment & supply';
  const isContact = eyebrow === 'Contact Astral';
  return <header className={`page-intro wrap${isAbout ? ' about-intro' : ''}${isServices ? ' services-intro' : ''}${isProjects ? ' projects-intro' : ''}${isProducts ? ' products-intro' : ''}${isContact ? ' contact-intro' : ''}`}>
    {isAbout && <img className="about-intro-image" src={aboutBanner} srcSet={`${aboutBannerSmall} 768w, ${aboutBannerMedium} 1200w, ${aboutBanner} 1672w`} sizes="100vw" width="1672" height="941" alt="" fetchPriority="high" />}
    {isServices && <img className="services-intro-image" src={servicesBanner} srcSet={`${servicesBannerSmall} 768w, ${servicesBannerMedium} 1200w, ${servicesBanner} 1672w`} sizes="100vw" width="1672" height="941" alt="" fetchPriority="high" />}
    {isProjects && <img className="projects-intro-image" src={projectsBanner} srcSet={`${projectsBannerSmall} 768w, ${projectsBannerMedium} 1200w, ${projectsBanner} 1672w`} sizes="100vw" width="1672" height="941" alt="" fetchPriority="high" />}
    {isProducts && <img className="products-intro-image" src={productsBanner} srcSet={`${productsBannerSmall} 768w, ${productsBannerMedium} 1200w, ${productsBanner} 1672w`} sizes="100vw" width="1672" height="941" alt="" fetchPriority="high" />}
    {isContact && <img className="contact-intro-image" src={contactBanner} srcSet={`${contactBannerSmall} 768w, ${contactBannerMedium} 1200w, ${contactBanner} 1671w`} sizes="100vw" width="1671" height="941" alt="" fetchPriority="high" />}
    <span className="lattice intro-lattice" aria-hidden="true"/><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{text && <p>{text}</p>}
  </header>;
}
function ProjectList({ items = projects }) { return <div className="project-grid">{items.map(p => <article className={`project${p.banner ? ` project-banner project-banner--${p.slug}` : ''}`} key={p.slug}><div className="project-image"><img src={p.image} alt={p.alt} loading="lazy" /></div><div className="project-caption"><div><span>{p.type}</span><h3>{p.name}</h3>{p.description && <p>{p.description}</p>}</div></div></article>)}</div>; }
function EngineeringImage() { return <img src={equipment} srcSet={`${equipmentSmall} 720w, ${equipment} 1448w`} sizes="(max-width: 700px) 90vw, 50vw" width="1448" height="1086" alt="Illustrative pool plant room with pumps, filters and pipework" loading="lazy" />; }
function Home() { return <><section className="hero" id="home"><span className="lattice hero-lattice" aria-hidden="true"/><img src={hero} srcSet={`${heroSmall} 768w, ${heroMedium} 1200w, ${hero} 1672w`} sizes="100vw" width="1672" height="941" alt="" fetchPriority="high" /><div className="hero-shade"/><div className="wrap hero-content"><p className="eyebrow">Committed to honesty and integrity</p><h1>Swimming pools &amp; water solutions in Bahrain.</h1><p>Astral Pools and Plumbing W.L.L. brings together pool construction, plumbing, high-density polyethylene (HDPE) piping, mechanical, electrical and plumbing (MEP) works, and maintenance.</p><div className="actions"><a className="button" href="/services">Our services</a><a className="button outline" href="/projects">Explore our projects</a></div></div></section><section className="wrap section home-about" id="about"><span className="lattice about-lattice" aria-hidden="true"/><div><p className="eyebrow">About Astral</p><h2>Built on trust, craft and technical reliability.</h2><p className="lead">Established on 09 September 2016, Astral Pools and Plumbing W.L.L. serves clients across pool construction, plumbing, HDPE, MEP, water features, and maintenance with a focus on reliable workmanship.</p><a className="button" href="/about">Discover our story</a></div><div className="home-about-image"><img src={courtyard} width="1672" height="941" alt="" loading="lazy" /></div></section><section className="section pearl" id="services"><div className="wrap"><div className="section-heading"><div><p className="eyebrow">Our capabilities</p><h2>Water, thoughtfully delivered.</h2><p className="capabilities-intro">From construction to ongoing care, explore our pool, plumbing and water-feature services.</p></div></div><div className="service-list">{capabilities.map(([name, description]) => <div className="capability-item" key={name}><h3>{name}</h3><span>{description}</span></div>)}</div></div></section><section className="wrap section" id="projects"><div className="section-heading"><div><p className="eyebrow">Selected work</p><h2>Spaces shaped by water.</h2></div><a className="text-link" href="/projects">View all projects <ArrowRight className="link-arrow" size={16} aria-hidden="true" focusable="false" /></a></div><ProjectList items={projects.filter(p => ['al-lawzi-rainwater-harvesting', 'wadi-al-sail-rainwater-harvesting', 'marassi-shore', 'seef-terrasse', 'one-only-resort'].includes(p.slug))} /></section><section className="section feature"><div className="feature-copy"><p className="eyebrow">Engineering &amp; execution</p><h2>Considered beneath the surface.</h2><p>Astral brings together civil, plumbing, HDPE, electrical, and maintenance teams so clients can manage related pool works with one partner.</p><a className="text-link" href="/services">Explore our expertise <ArrowRight className="link-arrow" size={16} aria-hidden="true" focusable="false" /></a></div><div className="feature-image"><EngineeringImage /></div></section><section className="wrap section" id="clients"><span className="lattice clients-lattice" aria-hidden="true"/><div className="section-heading"><div><p className="eyebrow">Our clients</p><h2>Relationships built on trust.</h2><p className="clients-intro">Supporting residential, commercial and institutional project teams across Bahrain.</p></div></div><ClientGroups /></section></>; }
function ClientGroups() { return <div className="columns">{clientGroups.map(g => <div key={g.title}><h3>{g.title}</h3><ul>{g.clients.map(c => <li key={c}>{c}</li>)}</ul></div>)}</div>; }
function About() { return <><Intro eyebrow="About Astral" title="Our story" text="Built on trust, craft and technical reliability."/><section className="wrap section about-story"><div className="about-story-copy"><p className="eyebrow">Our story</p><h2>Built for lasting relationships.</h2><p className="lead">Established on 09 September 2016, Astral Pools and Plumbing W.L.L. serves clients across pool construction, plumbing, HDPE, MEP, water features, and maintenance with a focus on reliable workmanship.</p></div><div className="about-story-image"><img src={aboutStory} srcSet={`${aboutStorySmall} 768w, ${aboutStory} 1536w`} sizes="(max-width: 700px) 90vw, 50vw" width="1536" height="1024" alt="Illustrative limestone courtyard with arches, greenery and a water channel" loading="lazy" /></div></section><section className="pearl section fluid-band"><span className="lattice band-lattice" aria-hidden="true"/><div className="wrap columns">{values.map(([title,text]) => <div key={title}><h2 className="small-heading">{title}</h2><p>{text}</p></div>)}</div></section><section className="wrap section split"><div><p className="eyebrow">Why choose us</p><h2>Careful work, clear updates and reliable support.</h2></div><ul className="check-list">{why.map(x => <li key={x}>{x}</li>)}</ul></section><section className="wrap section patterned-section" id="company-structure"><p className="eyebrow">Our company</p><h2>Company structure</h2><p>Clear responsibility from management to site delivery.</p><div className="org-chart" role="group" aria-labelledby="org-management" aria-describedby="org-description"><h3 id="org-management" className="org-root">Executive Management</h3><p id="org-description" className="visually-hidden">Accounts, Projects and Office Administration report to Executive Management. Project roles are listed in reporting order, from Project Manager to Helper 1. Office Administration roles are listed under their department.</p><ul className="org-branches">{branches.map(([name,roles]) => <li key={name}><h4>{name}</h4>{roles.length > 0 && <ol className={name === 'Projects' ? 'org-roles org-roles-chain' : 'org-roles'}>{roles.map(role => <li key={role}>{role}</li>)}</ol>}</li>)}</ul></div></section><section className="wrap section"><p className="eyebrow">Our clients</p><h2>Across sectors, across Bahrain.</h2><ClientGroups /></section></>; }
function ServiceCapabilities({ names }) {
  return <div className="service-capabilities">{capabilities.filter(([name]) => names.includes(name)).map(([name, description]) => <div id={slug(name)} key={name}><h3>{name}</h3><p>{description}</p></div>)}</div>;
}
function Services() {
  return <>
    <Intro eyebrow="What we do" title="Our services" text="A balanced portfolio of pool, plumbing, maintenance and water-feature services." />
    <section className="wrap service-editorial service-pools">
      <div className="service-editorial-image"><img src={poolConstruction} srcSet={`${poolConstructionSmall} 720w, ${poolConstruction} 1448w`} sizes="(max-width: 700px) 90vw, 50vw" width="1448" height="1086" alt="Illustrative swimming pool under construction in a courtyard" loading="lazy" /></div>
      <div><p className="eyebrow">Our services</p><h2>Swimming Pool Construction</h2><ServiceCapabilities names={['Pools']} /></div>
    </section>
    <section className="service-engineering" id="expertise"><div className="wrap service-editorial service-engineering-inner">
      <div><p className="eyebrow">Our expertise</p><h2>Engineering and Infrastructure</h2><ServiceCapabilities names={['Plumbing', 'Systems', 'Climate', 'Infrastructure']} /><h3 className="service-expertise-heading">Technical expertise</h3><div className="service-expertise">{expertise.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div></div>
      <div className="service-editorial-image"><EngineeringImage /></div>
    </div></section>
    <section className="service-wellness"><div className="wrap service-wellness-inner">
      <div className="service-wellness-heading"><p className="eyebrow">Our services</p><h2>Water Features and Wellness</h2></div>
      <div className="service-wellness-grid">
        <div><div className="service-wellness-photo service-wellness-photo-main"><img src={waterFeature} srcSet={`${waterFeatureSmall} 720w, ${waterFeature} 1448w`} sizes="(max-width: 700px) 90vw, 55vw" width="1448" height="1086" alt="Illustrative architectural water feature flowing into a courtyard pool" loading="lazy" /></div><ServiceCapabilities names={['Water Features']} /></div>
        <div className="service-wellness-secondary"><div className="service-wellness-photo"><img src={wellness} srcSet={`${wellnessSmall} 720w, ${wellness} 1448w`} sizes="(max-width: 700px) 90vw, 38vw" width="1448" height="1086" alt="Illustrative sauna, steam room and jacuzzi in a wellness space" loading="lazy" /></div><ServiceCapabilities names={['Wellness']} /></div>
      </div>
    </div></section>
    <section className="wrap service-support" id="assurance"><div className="service-support-copy"><p className="eyebrow">Quality, safety &amp; support</p><h2>Maintenance and Support</h2><div className="assurance-areas"><article><h3>Quality &amp; Safety</h3><p>We focus on safe working practices, suitable materials, and proper checks before handover.</p><ul><li>Tested and durable materials</li><li>Proper waterproofing systems</li><li>Safe electrical and plumbing practices</li><li>Compliance with industry guidelines</li></ul></article><article><h3>Maintenance &amp; Support</h3><ul><li>Regular cleaning and servicing</li><li>Water treatment and balancing</li><li>Equipment inspection and repair</li><li>Annual Maintenance Contracts (AMC)</li></ul></article></div></div><div className="service-support-image"><img src={maintenance} srcSet={`${maintenanceSmall} 720w, ${maintenance} 1448w`} sizes="(max-width: 700px) 90vw, 50vw" width="1448" height="1086" alt="Illustrative pool technician testing water beside a swimming pool" loading="lazy" /></div></section>
  </>;
}
function Projects() { return <><Intro eyebrow="Our work" title="Projects" text="Pool, fountain, plumbing, cooling, lighting and mechanical, electrical and plumbing (MEP) works across Bahrain."/><section className="wrap section project-gallery"><div className="gallery-intro"><p className="eyebrow">Our portfolio</p><h2>Work shaped by water and purpose.</h2></div><ProjectList /></section></>; }
function Products() { return <><Intro eyebrow="Equipment & supply" title="Products" text="Pool equipment, finishes and accessories for new projects, upgrades and maintenance."/><section className="wrap section product-catalogue"><div className="catalogue-intro"><p className="eyebrow">Pool equipment</p><h2>Equipment for every stage.</h2></div><div className="product-grid">{products.map(p => <article key={p.title}><div><img src={p.image} alt={p.title} loading="lazy" /></div><p className="eyebrow">{p.group}</p><h2>{p.title}</h2><p>{p.note}</p></article>)}</div></section><section className="pearl section fluid-band"><span className="lattice band-lattice" aria-hidden="true"/><div className="wrap split"><div><p className="eyebrow">Finishes & accessories</p><h2>Every detail, considered.</h2></div><div><ul className="check-list">{retailEssentials.map(x => <li key={x}>{x}</li>)}</ul><a className="button" href="/contact">Discuss your requirements</a></div></div></section></>; }
function Contact() { return <><Intro eyebrow="Contact Astral" title="Get in touch" text="Discuss your project and requirements with our team."/><section className="wrap section contact-page patterned-section"><div className="contact-introduction"><p className="eyebrow">We’re here to help</p><h2>Let’s start a conversation.</h2><p>We look forward to creating exceptional pool experiences for you.</p></div><div className="contact-directory"><div className="contact-item"><Phone aria-hidden="true"/><div><h3>Call us</h3><a href="tel:+97377088685">+973 7708 8685</a><a href="tel:+97339856743">+973 3985 6743</a><a href="tel:+97333664081">+973 3366 4081</a></div></div><div className="contact-item"><Mail aria-hidden="true"/><div><h3>Email us</h3><a href="mailto:astralpoolsplumbing@gmail.com">astralpoolsplumbing@gmail.com</a></div></div><div className="contact-item"><MapPin aria-hidden="true"/><div><h3>Visit us</h3><address>P.O. Box 82365 · C.R. 151782-1<br/>Flat 14, Building 446P<br/>Road 1206, Block 712, Al Ramli<br/>Kingdom of Bahrain</address></div></div></div></section></>; }
export default function App({ initialPath }) {
  const path = (initialPath || window.location.pathname).replace(/\/+$/, '') || '/';
  let page = path === '/' ? <Home/> : path === '/about' || path === '/company-structure' ? <About/> : path === '/services' || path.startsWith('/services/') ? <Services/> : path === '/projects' || path.startsWith('/projects/') ? <Projects/> : path === '/products' ? <Products/> : path === '/contact' ? <Contact/> : <Intro eyebrow="Page not found" title="Page not found" text="Please use the navigation to explore Astral."/>;
  useEffect(() => {
    if (!window.IntersectionObserver || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const targets = document.querySelectorAll(".section-heading h2, .feature-copy h2, .about-story-copy h2, .fluid-band h2, .service-editorial h2, .service-wellness-heading h2, .service-support-copy > h2, .gallery-intro h2, .catalogue-intro h2, .home-about-image, .feature-image, .about-story-image, .service-editorial-image, .service-wellness-photo, .service-support-image");
    return observeReveals(targets, callback => new IntersectionObserver(callback, { threshold: 0.12 }));
  }, [path]);
  useEffect(() => {
    const legacy = { '#team': '/about#company-structure', '#expertise': '/services#expertise', '#assurance': '/services#assurance', '#why-us': '/about', '#products': '/products' };
    if (path === '/' && legacy[window.location.hash]) window.location.replace(legacy[window.location.hash]);
    else if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView?.();
  }, [path]);
  return <><Header path={path}/><main id="main-content">{page}</main><Footer isContact={path === '/contact'}/></>;
}
