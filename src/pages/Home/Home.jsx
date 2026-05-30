import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

/* ── Data ── */
const STATS = [
  { value: '2,400+', label: 'Active Members' },
  { value: '6',      label: 'Sports Programs' },
  { value: '48',     label: 'Championships' },
  { value: '20+',    label: 'Years of Excellence' },
];

const FEATURES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: 'Expert Coaching',
    body: 'Our certified coaches hold national and international qualifications. Individual attention helps every member reach their personal best.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
      </svg>
    ),
    title: 'World-Class Facilities',
    body: 'Six indoor courts, a 50m Olympic pool, a full athletics track, state-of-the-art gym equipment, and comfortable changing suites.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    title: 'All Fitness Levels',
    body: 'Whether you are a complete beginner or a competitive athlete, our tailored programmes and flexible schedules fit your life.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: 'Flexible Schedules',
    body: 'Early-bird sessions starting at 6 am and evening classes until 10 pm, seven days a week. Sport fits around your timetable.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Safe & Inclusive',
    body: 'Apex is a welcoming space for everyone. We are proud to be a fully accredited, DBS-checked club with safeguarding at the core.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
    title: 'Community Spirit',
    body: 'From club socials and charity runs to youth programmes, Apex is more than a gym — it is a community you will love being part of.',
  },
];

const EVENTS = [
  {
    id: 1,
    date: { day: '28', month: 'Jun' },
    tag: 'Athletics',
    tagColor: 'cyan',
    title: 'Night Run 5K',
    location: 'Athletics Track',
    time: '8:00 PM',
    spots: 12,
  },
  {
    id: 2,
    date: { day: '03', month: 'Jul' },
    tag: 'Swimming',
    tagColor: 'blue',
    title: 'Summer Swimming Gala',
    location: 'Olympic Pool',
    time: '10:00 AM',
    spots: 8,
  },
  {
    id: 3,
    date: { day: '15', month: 'Jul' },
    tag: 'Multi-Sport',
    tagColor: 'orange',
    title: 'Annual Summer Tournament',
    location: 'Main Stadium',
    time: '9:00 AM',
    spots: 24,
  },
];

const SPORTS_SHOWCASE = [
  { id: 1, name: 'Football',   icon: '⚽', color: '#22c55e', desc: '8 teams · All ages' },
  { id: 2, name: 'Swimming',   icon: '🏊', color: '#06b6d4', desc: 'Olympic pool · Lessons' },
  { id: 3, name: 'Tennis',     icon: '🎾', color: '#f59e0b', desc: '6 courts · Coaching' },
  { id: 4, name: 'Basketball', icon: '🏀', color: '#f97316', desc: 'Indoor · Leagues' },
  { id: 5, name: 'Athletics',  icon: '🏃', color: '#a855f7', desc: 'Track · Field events' },
  { id: 6, name: 'Fitness',    icon: '💪', color: '#ef4444', desc: 'Gym · Classes' },
];

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sophie Harris',
    role: 'Swimmer, 3 years',
    quote: 'Joining Apex was the best decision I ever made. The coaches pushed me to compete at national level and the community here is incredible.',
    initials: 'SH',
    color: '#06b6d4',
  },
  {
    id: 2,
    name: 'Marcus Okafor',
    role: 'Football player, 5 years',
    quote: 'From the facilities to the coaching staff, everything is top quality. My kids also attend the junior academy — they absolutely love it.',
    initials: 'MO',
    color: '#22c55e',
  },
  {
    id: 3,
    name: 'Elena Novak',
    role: 'Fitness member, 1 year',
    quote: 'I was a complete beginner when I joined. The staff made me feel welcome from day one and I have already achieved goals I never thought possible.',
    initials: 'EN',
    color: '#f97316',
  },
];

/* ── Intersection Observer hook for scroll animations ── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); observer.disconnect(); } },
      { threshold }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

/* ── Sub-components ── */
function EventCard({ event }) {
  const tagClass = {
    cyan:   'event-tag--cyan',
    blue:   'event-tag--blue',
    orange: 'event-tag--orange',
  }[event.tagColor] || '';

  return (
    <article className="event-card card" aria-label={`Event: ${event.title}`}>
      <div className="event-card__date" aria-label={`Date: ${event.date.day} ${event.date.month}`}>
        <span className="event-card__day">{event.date.day}</span>
        <span className="event-card__month">{event.date.month}</span>
      </div>
      <div className="event-card__body">
        <span className={`event-tag ${tagClass}`}>{event.tag}</span>
        <h3 className="event-card__title">{event.title}</h3>
        <ul className="event-card__meta">
          <li>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            {event.location}
          </li>
          <li>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            {event.time}
          </li>
          <li>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
            </svg>
            {event.spots} spots left
          </li>
        </ul>
        <Link to="/events" className="btn btn-sm btn-secondary" style={{ marginTop: '12px' }}>
          Learn More
        </Link>
      </div>
    </article>
  );
}

/* ── Main Component ── */
export default function Home() {
  const [featuresRef, featuresInView] = useInView();
  const [eventsRef,   eventsInView]   = useInView();
  const [sportsRef,   sportsInView]   = useInView();
  const [testiRef,    testiInView]    = useInView();

  return (
    <>
      {/* ── Hero ── */}
      <section className="hero" aria-label="Welcome to Apex Athletic Club">
        <div className="hero__bg" aria-hidden="true">
          <div className="hero__circle hero__circle--1" />
          <div className="hero__circle hero__circle--2" />
          <div className="hero__circle hero__circle--3" />
        </div>

        <div className="hero__content container">
          <div className="hero__text">
            <span className="hero__kicker animate-fade-in-up">Est. 2005 · Sportsville</span>
            <h1 className="hero__title animate-fade-in-up animate-delay-1">
              Where <span className="hero__title-accent">Champions</span><br />
              Are Made
            </h1>
            <p className="hero__subtitle animate-fade-in-up animate-delay-2">
              Join over 2,400 members at Apex Athletic Club — a world-class facility
              offering football, swimming, tennis, basketball, athletics, and fitness
              programmes for all ages and abilities.
            </p>
            <div className="hero__actions animate-fade-in-up animate-delay-3">
              <Link to="/membership" className="btn btn-primary btn-lg">Join Today</Link>
              <Link to="/sports"     className="btn btn-outline-white btn-lg">Explore Sports</Link>
            </div>
          </div>

          <div className="hero__visual" aria-hidden="true">
            <div className="hero__sport-grid">
              {SPORTS_SHOWCASE.map((s) => (
                <div
                  key={s.id}
                  className="hero__sport-pill"
                  style={{ '--pill-color': s.color }}
                >
                  <span className="hero__sport-icon">{s.icon}</span>
                  <span>{s.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hero__scroll-indicator" aria-hidden="true">
          <div className="hero__scroll-dot" />
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="stats-bar" aria-label="Club statistics">
        <div className="container stats-bar__inner">
          {STATS.map((s) => (
            <div key={s.label} className="stat-item">
              <span className="stat-item__value">{s.value}</span>
              <span className="stat-item__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section
        ref={featuresRef}
        className={['section features', featuresInView ? 'in-view' : ''].join(' ')}
        aria-labelledby="features-heading"
      >
        <div className="container">
          <header className="section-header">
            <span className="section-label">Why Choose Apex</span>
            <h2 id="features-heading" className="section-title">Everything You Need to Excel</h2>
            <p className="section-subtitle">
              We combine elite facilities, expert coaching, and a supportive community
              so every member can thrive.
            </p>
          </header>
          <ul className="features__grid" role="list">
            {FEATURES.map((f, i) => (
              <li key={f.title} className="feature-card" style={{ '--i': i }}>
                <div className="feature-card__icon" aria-hidden="true">
                  {f.icon}
                </div>
                <h3 className="feature-card__title">{f.title}</h3>
                <p className="feature-card__body">{f.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Upcoming Events ── */}
      <section
        ref={eventsRef}
        className={['section section--alt upcoming-events', eventsInView ? 'in-view' : ''].join(' ')}
        aria-labelledby="events-heading"
      >
        <div className="container">
          <header className="section-header">
            <span className="section-label">On the Calendar</span>
            <h2 id="events-heading" className="section-title">Upcoming Events</h2>
            <p className="section-subtitle">
              From competitions to social nights, there is always something happening at Apex.
            </p>
          </header>
          <div className="events-grid" role="list">
            {EVENTS.map((event) => (
              <div key={event.id} role="listitem">
                <EventCard event={event} />
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/events" className="btn btn-secondary">View All Events</Link>
          </div>
        </div>
      </section>

      {/* ── Sports Showcase ── */}
      <section
        ref={sportsRef}
        className={['section sports-showcase', sportsInView ? 'in-view' : ''].join(' ')}
        aria-labelledby="sports-heading"
      >
        <div className="container">
          <header className="section-header">
            <span className="section-label">Our Programmes</span>
            <h2 id="sports-heading" className="section-title">Six Sports, One Club</h2>
            <p className="section-subtitle">
              From elite competition to recreational play, discover the programme that suits you.
            </p>
          </header>
          <ul className="sports-grid" role="list">
            {SPORTS_SHOWCASE.map((sport, i) => (
              <li key={sport.id} className="sport-card" style={{ '--sport-color': sport.color, '--i': i }}>
                <Link to="/sports" className="sport-card__link">
                  <div className="sport-card__icon" aria-hidden="true">{sport.icon}</div>
                  <h3 className="sport-card__name">{sport.name}</h3>
                  <p className="sport-card__desc">{sport.desc}</p>
                  <span className="sport-card__cta" aria-hidden="true">Explore →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section
        ref={testiRef}
        className={['section section--alt testimonials', testiInView ? 'in-view' : ''].join(' ')}
        aria-labelledby="testimonials-heading"
      >
        <div className="container">
          <header className="section-header">
            <span className="section-label">Member Stories</span>
            <h2 id="testimonials-heading" className="section-title">Hear From Our Community</h2>
          </header>
          <ul className="testimonials__grid" role="list">
            {TESTIMONIALS.map((t, i) => (
              <li key={t.id} className="testimonial-card card" style={{ '--i': i }}>
                <blockquote className="testimonial-card__quote">
                  <div className="testimonial-card__stars" aria-label="5 out of 5 stars">
                    {'★'.repeat(5)}
                  </div>
                  <p>"{t.quote}"</p>
                  <footer className="testimonial-card__author">
                    <div
                      className="testimonial-card__avatar"
                      style={{ background: t.color }}
                      aria-hidden="true"
                    >
                      {t.initials}
                    </div>
                    <div>
                      <cite className="testimonial-card__name">{t.name}</cite>
                      <span className="testimonial-card__role">{t.role}</span>
                    </div>
                  </footer>
                </blockquote>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="cta-banner section--dark" aria-labelledby="cta-heading">
        <div className="cta-banner__bg" aria-hidden="true" />
        <div className="container cta-banner__inner">
          <div className="cta-banner__text">
            <h2 id="cta-heading" className="section-title section-title--light">
              Ready to Start Your Journey?
            </h2>
            <p className="section-subtitle section-subtitle--light">
              Join Apex today and access all facilities from just £29 per month.
              No joining fee this month.
            </p>
          </div>
          <div className="cta-banner__actions">
            <Link to="/membership" className="btn btn-primary btn-lg">View Membership Plans</Link>
            <Link to="/contact"    className="btn btn-outline-white btn-lg">Book a Tour</Link>
          </div>
        </div>
      </section>
    </>
  );
}
