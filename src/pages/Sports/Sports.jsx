import PageHero from '../../components/PageHero/PageHero';
import { Link } from 'react-router-dom';
import './Sports.css';

const SPORTS = [
  {
    id: 'football',
    icon: '⚽',
    name: 'Football',
    color: '#22c55e',
    tagline: 'The Beautiful Game',
    description:
      'Our football programme caters to all ages and skill levels — from toddlers in our Mini-Kickers classes to adults competing in the regional Sunday League. Train with our UEFA-licensed coaches on our full-size grass pitch and indoor 3G astroturf.',
    highlights: ['Junior Academy (U6–U18)', 'Adult Leagues', 'Skills Clinics', 'Walking Football'],
    sessions: [
      { day: 'Tuesday',  time: '6:00 – 8:00 PM', group: 'Adults' },
      { day: 'Thursday', time: '6:30 – 8:30 PM', group: 'Adults' },
      { day: 'Saturday', time: '9:00 – 11:00 AM', group: 'Juniors' },
      { day: 'Sunday',   time: '10:00 AM – 12:00 PM', group: 'Social' },
    ],
  },
  {
    id: 'swimming',
    icon: '🏊',
    name: 'Swimming',
    color: '#06b6d4',
    tagline: 'Dive Into Excellence',
    description:
      'Our 50m Olympic-standard pool hosts everything from parent-and-baby sessions to national-level competitive squads. Learn-to-swim programmes run year-round for children and adults, taught by our ASA-qualified instructors.',
    highlights: ['Learn to Swim', 'Competitive Squads', 'Adult Lessons', 'Aqua Fitness'],
    sessions: [
      { day: 'Monday',    time: '6:30 – 8:30 AM', group: 'Squads' },
      { day: 'Wednesday', time: '5:00 – 7:00 PM', group: 'Lessons' },
      { day: 'Friday',    time: '6:30 – 8:30 AM', group: 'Squads' },
      { day: 'Saturday',  time: '8:00 – 9:30 AM', group: 'Open Lane' },
    ],
  },
  {
    id: 'tennis',
    icon: '🎾',
    name: 'Tennis',
    color: '#f59e0b',
    tagline: 'Ace Your Game',
    description:
      'Six all-weather courts (3 indoor, 3 outdoor) give you the chance to play year-round. Our LTA-accredited coaches run group lessons for all ages and private one-to-one coaching sessions, plus regular club tournaments.',
    highlights: ['LTA Accredited Coaching', 'Junior Red/Orange/Green', 'Club Tournaments', 'Cardio Tennis'],
    sessions: [
      { day: 'Monday',   time: '7:00 – 9:00 PM', group: 'Adults' },
      { day: 'Wednesday', time: '4:00 – 6:00 PM', group: 'Juniors' },
      { day: 'Saturday', time: '10:00 AM – 12:00 PM', group: 'Mixed' },
      { day: 'Sunday',   time: '2:00 – 4:00 PM', group: 'Social' },
    ],
  },
  {
    id: 'basketball',
    icon: '🏀',
    name: 'Basketball',
    color: '#f97316',
    tagline: 'Hoop Dreams Come True',
    description:
      'Our indoor sports hall hosts a full basketball court with a spring-loaded floor. From our junior Ballers League (U10–U16) to the Open Adult League and weekly recreational sessions, there is a game for every level.',
    highlights: ['Junior Ballers League', 'Adult Open League', 'Skills Academy', '3-on-3 Tournaments'],
    sessions: [
      { day: 'Tuesday',   time: '7:00 – 9:00 PM', group: 'Adults' },
      { day: 'Thursday',  time: '5:00 – 7:00 PM', group: 'Juniors' },
      { day: 'Saturday',  time: '1:00 – 3:00 PM', group: 'Open' },
      { day: 'Sunday',    time: '11:00 AM – 1:00 PM', group: 'Recreational' },
    ],
  },
  {
    id: 'athletics',
    icon: '🏃',
    name: 'Athletics',
    color: '#a855f7',
    tagline: 'Run Your Best',
    description:
      'Our six-lane 400m synthetic athletics track and in-field area for jumps and throws provides a venue for track and field disciplines. Affiliated with UK Athletics, we welcome sprinters, long-distance runners, and field event athletes.',
    highlights: ['Track & Field', 'Road Running Club', 'Cross Country', 'Masters Athletics'],
    sessions: [
      { day: 'Monday',    time: '6:30 – 8:30 PM', group: 'Track Sessions' },
      { day: 'Wednesday', time: '6:00 – 8:00 PM', group: 'Road Running' },
      { day: 'Saturday',  time: '9:00 – 11:00 AM', group: 'Juniors' },
      { day: 'Sunday',    time: '8:00 – 10:00 AM', group: 'Long Run' },
    ],
  },
  {
    id: 'fitness',
    icon: '💪',
    name: 'Fitness',
    color: '#ef4444',
    tagline: 'Transform Your Body',
    description:
      'Our fully equipped fitness centre features 120 stations of cardio and resistance equipment, free weights, functional training rigs, and a dedicated studio for group exercise classes including HIIT, yoga, spin, and Pilates.',
    highlights: ['Modern Gym Equipment', 'Group Exercise Classes', 'Personal Training', 'Nutrition Guidance'],
    sessions: [
      { day: 'Daily',     time: '6:00 AM – 10:00 PM', group: 'Gym Access' },
      { day: 'Mon/Wed/Fri', time: '6:15 AM', group: 'Morning HIIT' },
      { day: 'Tue/Thu',   time: '7:00 PM', group: 'Yoga / Pilates' },
      { day: 'Saturday',  time: '10:00 AM', group: 'Spin Class' },
    ],
  },
];

export default function Sports() {
  return (
    <>
      <PageHero
        title="Our Sports Programmes"
        subtitle="Six world-class disciplines under one roof. Find your sport, find your community."
        breadcrumb="Sports"
        accent="#22c55e"
      />

      <section className="section sports-overview" aria-label="Sports programme overview">
        <div className="container">
          <nav className="sports-nav" aria-label="Sports quick links">
            {SPORTS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="sports-nav__item"
                style={{ '--sport-col': s.color }}
              >
                <span className="sports-nav__icon" aria-hidden="true">{s.icon}</span>
                <span>{s.name}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {SPORTS.map((sport, idx) => (
        <section
          key={sport.id}
          id={sport.id}
          className={['section sport-section', idx % 2 === 1 ? 'section--alt' : ''].join(' ')}
          aria-labelledby={`${sport.id}-heading`}
        >
          <div className="container sport-section__grid">
            <div className={`sport-section__content ${idx % 2 === 1 ? 'sport-section__content--flip' : ''}`}>
              <div className="sport-section__header">
                <span className="sport-section__icon" aria-hidden="true" style={{ background: sport.color + '1a', color: sport.color }}>
                  {sport.icon}
                </span>
                <div>
                  <span className="section-label" style={{ color: sport.color, background: sport.color + '18' }}>
                    {sport.tagline}
                  </span>
                  <h2 id={`${sport.id}-heading`} className="section-title" style={{ marginBottom: 0 }}>
                    {sport.name}
                  </h2>
                </div>
              </div>
              <p className="sport-section__desc">{sport.description}</p>
              <ul className="sport-highlights" aria-label={`${sport.name} highlights`}>
                {sport.highlights.map((h) => (
                  <li key={h} className="sport-highlight" style={{ '--hcol': sport.color }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill={sport.color} aria-hidden="true">
                      <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                    </svg>
                    {h}
                  </li>
                ))}
              </ul>
              <Link to="/membership" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                Join This Programme
              </Link>
            </div>

            <div className="sport-section__schedule">
              <h3 className="sport-section__schedule-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={sport.color} strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8"  y1="2" x2="8"  y2="6"/>
                  <line x1="3"  y1="10" x2="21" y2="10"/>
                </svg>
                Session Schedule
              </h3>
              <ul className="schedule-list" aria-label={`${sport.name} sessions`}>
                {sport.sessions.map((sess) => (
                  <li key={sess.day + sess.time} className="schedule-item" style={{ '--sc': sport.color }}>
                    <div className="schedule-item__day">{sess.day}</div>
                    <div className="schedule-item__details">
                      <span className="schedule-item__time">{sess.time}</span>
                      <span className="schedule-item__group">{sess.group}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="section section--dark" style={{ textAlign: 'center' }} aria-labelledby="sports-cta-heading">
        <div className="container">
          <h2 id="sports-cta-heading" className="section-title section-title--light">
            Not Sure Where to Start?
          </h2>
          <p className="section-subtitle section-subtitle--light" style={{ marginBottom: '32px' }}>
            Book a free taster session in any discipline and meet our coaches before you commit.
          </p>
          <Link to="/contact" className="btn btn-primary btn-lg">Book a Taster Session</Link>
        </div>
      </section>
    </>
  );
}
