import { ArrowUpRight } from 'lucide-react';
import { products, retailEssentials } from '../data/products';
import { SiteFooter } from '../components/SiteFooter';
import './ProductsPage.css';

export function ProductsPage() {
  return <>
    <main id="main-content" className="cinema-products" tabIndex={-1}>
      <header className="cinema-products-intro"><p className="cinema-eyebrow">Equipment & supply</p><h1>The details that <br /><em>make it work.</em></h1>
        <p>A complete pool supply range for new projects, upgrades, maintenance, and replacement needs.</p>
        <a className="cinema-link" href="/#contact">Discuss your requirements <ArrowUpRight size={18} aria-hidden="true" /></a></header>
      <section className="cinema-product-grid" aria-label="Pool equipment catalogue">{products.map(product => <article key={product.title}>
        <div className="cinema-product-image"><img src={product.image} alt={`${product.title} supplied by Astral Pools and Plumbing`} loading="lazy" decoding="async" width="400" height="400" /></div>
        <div className="cinema-product-copy"><span>{product.group}</span><h2>{product.title}</h2><p>{product.note}</p></div>
      </article>)}</section>
      <section className="cinema-product-essentials" aria-labelledby="essentials-heading"><p className="cinema-eyebrow">Finishes & accessories</p><h2 id="essentials-heading">Every detail, considered.</h2><ul>{retailEssentials.map(item => <li key={item}>{item}</li>)}</ul>
        <p>Astral can source pool products based on your requirement, with guidance on selection, installation, and maintenance.</p></section>
    </main><SiteFooter />
  </>;
}
