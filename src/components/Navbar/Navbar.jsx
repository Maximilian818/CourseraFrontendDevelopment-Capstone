import { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const NAV_LINKS = [
  { path: '/',           label: 'Home' },
  { path: '/about',      label: 'About' },
  { path: '/sports',     label: 'Sports' },
  { path: '/events',     label: 'Events' },
  { path: '/membership', label: 'Membership' },
  { path: '/contact',    label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  /* Close mobile menu on route change */
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  /* Add shadow when page is scrolled */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* Trap focus inside mobile menu when open */
  useEffect(() => {
    if (!menuOpen) return;
    const focusable = menuRef.current?.querySelectorAll(
      'a[href], button, [tabindex]:not([tabindex="-1"])'
    );
    focusable?.[0]?.focus();

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  /* Lock body scroll when menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const isHome = pathname === '/';

  return (
    <header
      className={[
        'navbar',
        scrolled || !isHome ? 'navbar--solid' : '',
        menuOpen ? 'navbar--menu-open' : '',
      ].join(' ')}
      role="banner"
    >
      <div className="navbar__inner container">
        {/* Logo */}
        <Link to="/" className="navbar__logo" aria-label="Apex Athletic Club — home">
          <span className="navbar__logo-icon" aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="16" fill="#f97316" />
              <path d="M10 22 L16 8 L22 22 M12.5 17.5 H19.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="navbar__logo-text">
            APEX <span className="navbar__logo-thin">Athletic</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__links" role="list">
            {NAV_LINKS.map(({ path, label }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  end={path === '/'}
                  className={({ isActive }) =>
                    ['navbar__link', isActive ? 'navbar__link--active' : ''].join(' ')
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop CTA */}
        <div className="navbar__actions">
          <Link to="/membership" className="btn btn-primary btn-sm">
            Join Now
          </Link>
        </div>

        {/* Hamburger Button */}
        <button
          ref={toggleRef}
          className={['navbar__toggle', menuOpen ? 'navbar__toggle--open' : ''].join(' ')}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <span className="navbar__burger" aria-hidden="true" />
          <span className="navbar__burger" aria-hidden="true" />
          <span className="navbar__burger" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={['navbar__overlay', menuOpen ? 'navbar__overlay--open' : ''].join(' ')}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-menu"
        ref={menuRef}
        className={['navbar__mobile', menuOpen ? 'navbar__mobile--open' : ''].join(' ')}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          <ul role="list">
            {NAV_LINKS.map(({ path, label }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  end={path === '/'}
                  className={({ isActive }) =>
                    ['navbar__mobile-link', isActive ? 'navbar__mobile-link--active' : ''].join(' ')
                  }
                  tabIndex={menuOpen ? 0 : -1}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <Link
          to="/membership"
          className="btn btn-primary"
          style={{ marginTop: '16px', justifyContent: 'center' }}
          tabIndex={menuOpen ? 0 : -1}
        >
          Join Now
        </Link>
      </div>
    </header>
  );
}
