import { useEffect } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProductsPage } from './pages/ProductsPage';
import { projects } from './data/projects';

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const currentPage = path === '/projects' ? 'projects' : path === '/products' ? 'products' : 'home';

  useEffect(() => {
    if (!window.location.hash) return undefined;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView?.();
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return <>
    <SiteHeader currentPage={currentPage} />
    {currentPage === 'projects' ? <ProjectsPage projects={projects} /> : currentPage === 'products' ? <ProductsPage /> : <HomePage />}
  </>;
}
