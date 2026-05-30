import { Link } from 'react-router-dom';
import './PageHero.css';

export default function PageHero({ title, subtitle, breadcrumb, accent }) {
  return (
    <section
      className="page-hero"
      style={accent ? { '--hero-accent': accent } : {}}
      aria-label={`${title} page header`}
    >
      <div className="page-hero__overlay" aria-hidden="true" />
      <div className="page-hero__content container">
        {breadcrumb && (
          <nav className="page-hero__breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li><Link to="/">Home</Link></li>
              <li aria-current="page">{breadcrumb}</li>
            </ol>
          </nav>
        )}
        <h1 className="page-hero__title">{title}</h1>
        {subtitle && <p className="page-hero__subtitle">{subtitle}</p>}
      </div>
    </section>
  );
}
