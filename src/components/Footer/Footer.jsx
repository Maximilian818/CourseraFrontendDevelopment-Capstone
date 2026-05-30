import { Link } from 'react-router-dom';
import './Footer.css';

const QUICK_LINKS = [
  { path: '/',           label: 'Home' },
  { path: '/about',      label: 'About Us' },
  { path: '/sports',     label: 'Sports' },
  { path: '/events',     label: 'Events' },
  { path: '/membership', label: 'Membership' },
  { path: '/contact',    label: 'Contact' },
];

const SPORTS = [
  'Football', 'Swimming', 'Tennis',
  'Basketball', 'Athletics', 'Fitness',
];

const SOCIALS = [
  {
    label: 'Facebook',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
  },
  {
    label: 'Instagram',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    ),
  },
  {
    label: 'X (Twitter)',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    label: 'YouTube',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
        <polygon fill="white" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/>
      </svg>
    ),
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" aria-label="Site footer">
      <div className="footer__main container">
        <div className="footer__brand">
          <Link to="/" className="footer__logo" aria-label="Apex Athletic Club — home">
            <span className="footer__logo-icon" aria-hidden="true">
              <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="16" fill="#f97316"/>
                <path d="M10 22 L16 8 L22 22 M12.5 17.5 H19.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span>
              <span className="footer__logo-name">APEX</span>{' '}
              <span className="footer__logo-sub">Athletic</span>
            </span>
          </Link>
          <p className="footer__tagline">
            Where Champions Are Made. Inspiring athletes of all levels since 2005.
          </p>
          <ul className="footer__socials" aria-label="Social media links">
            {SOCIALS.map(({ label, icon }) => (
              <li key={label}>
                <a
                  href="#"
                  className="footer__social-btn"
                  aria-label={label}
                  onClick={(e) => e.preventDefault()}
                >
                  {icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav className="footer__col" aria-label="Quick links">
          <h3 className="footer__heading">Quick Links</h3>
          <ul>
            {QUICK_LINKS.map(({ path, label }) => (
              <li key={path}>
                <Link to={path} className="footer__link">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer__col" aria-label="Sports programs">
          <h3 className="footer__heading">Sports</h3>
          <ul>
            {SPORTS.map((sport) => (
              <li key={sport}>
                <Link to="/sports" className="footer__link">{sport}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="footer__col footer__contact" aria-label="Contact information">
          <h3 className="footer__heading">Contact</h3>
          <ul>
            <li className="footer__contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>14 Champions Way,<br />Sportsville, SP1 2AC</span>
            </li>
            <li className="footer__contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.55 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.46 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <a href="tel:+441234567890" className="footer__link">+44 (0)1234 567 890</a>
            </li>
            <li className="footer__contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              <a href="mailto:info@apexathletic.club" className="footer__link">info@apexathletic.club</a>
            </li>
            <li className="footer__contact-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
              <span>Mon–Fri: 6am–10pm<br />Sat–Sun: 7am–8pm</span>
            </li>
          </ul>
        </address>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">
            &copy; {year} Apex Athletic Club. All rights reserved.
          </p>
          <nav aria-label="Legal navigation">
            <ul className="footer__legal">
              <li><a href="#" className="footer__link" onClick={(e) => e.preventDefault()}>Privacy Policy</a></li>
              <li><a href="#" className="footer__link" onClick={(e) => e.preventDefault()}>Terms of Use</a></li>
              <li><a href="#" className="footer__link" onClick={(e) => e.preventDefault()}>Cookie Settings</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
