import PageHero from '../../components/PageHero/PageHero';
import { Link } from 'react-router-dom';
import './About.css';

const VALUES = [
  {
    icon: '🏆',
    title: 'Excellence',
    body: 'We hold ourselves and our members to the highest standards, always striving to be better than yesterday.',
  },
  {
    icon: '🤝',
    title: 'Inclusion',
    body: 'Sport is for everyone. We welcome athletes of all ages, backgrounds, and ability levels without exception.',
  },
  {
    icon: '💡',
    title: 'Innovation',
    body: 'We invest continuously in facilities, coaching methods, and technology so our members always have the best tools.',
  },
  {
    icon: '🌱',
    title: 'Community',
    body: 'Beyond sport, we build lasting relationships — with our members, the local area, and partner organisations.',
  },
];

const TEAM = [
  { name: 'James Patterson',  role: 'Club Manager',       initials: 'JP', color: '#0f2b4a', joined: '2005' },
  { name: 'Sarah Chen',       role: 'Sports Director',    initials: 'SC', color: '#f97316', joined: '2008' },
  { name: 'Marcus Williams',  role: 'Head Football Coach',initials: 'MW', color: '#22c55e', joined: '2010' },
  { name: 'Elena Rodriguez',  role: 'Head Swimming Coach',initials: 'ER', color: '#06b6d4', joined: '2012' },
  { name: 'Tom Okafor',       role: 'Fitness Director',   initials: 'TO', color: '#a855f7', joined: '2014' },
  { name: 'Priya Sharma',     role: 'Community Manager',  initials: 'PS', color: '#f59e0b', joined: '2016' },
];

const MILESTONES = [
  { year: '2005', text: 'Apex Athletic Club founded with 120 founding members and 2 sports programmes.' },
  { year: '2009', text: 'Olympic pool and athletics track opened, doubling our capacity.' },
  { year: '2013', text: 'Achieved National Sports Club of the Year award for the first time.' },
  { year: '2017', text: 'Junior Academy launched — now over 400 young athletes annually.' },
  { year: '2021', text: 'Major expansion: new indoor courts and state-of-the-art fitness centre.' },
  { year: '2025', text: '20th anniversary — 2,400+ members, 48 championships, and counting.' },
];

export default function About() {
  return (
    <>
      <PageHero
        title="About Apex Athletic Club"
        subtitle="Two decades of sport, community, and excellence — and we are just getting started."
        breadcrumb="About"
      />

      {/* ── Our Story ── */}
      <section className="section about-story" aria-labelledby="story-heading">
        <div className="container about-story__grid">
          <div className="about-story__text">
            <span className="section-label">Our Story</span>
            <h2 id="story-heading" className="section-title">Built on a Passion for Sport</h2>
            <p>
              Apex Athletic Club was founded in 2005 by a group of local sports enthusiasts
              who shared a simple belief: every person, regardless of age or ability, deserves
              access to high-quality sporting facilities and expert coaching.
            </p>
            <p>
              From a single rented sports hall with fewer than 150 members, we have grown
              into a fully-equipped, award-winning club spanning four acres in the heart of
              Sportsville. Today, over 2,400 members train with us every week across six
              disciplines.
            </p>
            <p>
              We are proud to have produced 48 regional and national champions, but we measure
              our greatest success by the confidence, friendships, and healthy habits our
              members build for life.
            </p>
            <Link to="/membership" className="btn btn-primary" style={{ marginTop: '8px' }}>
              Become a Member
            </Link>
          </div>
          <div className="about-story__visual" aria-hidden="true">
            <div className="about-story__image-wrap">
              <div className="about-story__img-placeholder">
                <span>Est. 2005</span>
                <strong>Apex Athletic Club</strong>
              </div>
              <div className="about-story__badge">
                <span className="about-story__badge-num">20+</span>
                <span className="about-story__badge-text">Years of<br/>Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Milestones ── */}
      <section className="section section--alt milestones" aria-labelledby="milestones-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">Our Journey</span>
            <h2 id="milestones-heading" className="section-title">Key Milestones</h2>
          </header>
          <ol className="timeline" aria-label="Club history timeline">
            {MILESTONES.map(({ year, text }) => (
              <li key={year} className="timeline__item">
                <div className="timeline__year" aria-label={`Year ${year}`}>{year}</div>
                <div className="timeline__dot" aria-hidden="true" />
                <p className="timeline__text">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="section values" aria-labelledby="values-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">What We Stand For</span>
            <h2 id="values-heading" className="section-title">Our Core Values</h2>
            <p className="section-subtitle">
              These four principles guide every decision we make at Apex.
            </p>
          </header>
          <ul className="values__grid" role="list">
            {VALUES.map((v) => (
              <li key={v.title} className="value-card">
                <span className="value-card__icon" aria-hidden="true">{v.icon}</span>
                <h3 className="value-card__title">{v.title}</h3>
                <p className="value-card__body">{v.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="section section--alt team" aria-labelledby="team-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">The People Behind Apex</span>
            <h2 id="team-heading" className="section-title">Meet Our Team</h2>
            <p className="section-subtitle">
              Dedicated professionals who bring passion and expertise to every session.
            </p>
          </header>
          <ul className="team__grid" role="list">
            {TEAM.map((member) => (
              <li key={member.name} className="team-card card">
                <div
                  className="team-card__avatar"
                  style={{ background: member.color }}
                  aria-hidden="true"
                >
                  {member.initials}
                </div>
                <div className="team-card__info">
                  <h3 className="team-card__name">{member.name}</h3>
                  <p className="team-card__role">{member.role}</p>
                  <p className="team-card__joined">Member since {member.joined}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section about-cta section--dark" aria-labelledby="about-cta-heading">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 id="about-cta-heading" className="section-title section-title--light">
            Come and See For Yourself
          </h2>
          <p className="section-subtitle section-subtitle--light" style={{ marginBottom: '32px' }}>
            Book a free guided tour and trial session — no commitment required.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact"    className="btn btn-primary btn-lg">Book a Tour</Link>
            <Link to="/membership" className="btn btn-outline-white btn-lg">View Plans</Link>
          </div>
        </div>
      </section>
    </>
  );
}
