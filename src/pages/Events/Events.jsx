import { useState } from 'react';
import PageHero from '../../components/PageHero/PageHero';
import { Link } from 'react-router-dom';
import './Events.css';

const ALL_EVENTS = [
  {
    id: 1,
    title: 'Junior Football Camp',
    category: 'Sports',
    sport: 'Football',
    date: '2026-06-10',
    displayDate: '10 June 2026',
    time: '9:00 AM – 4:00 PM',
    location: 'Main Football Pitch',
    description: 'A full-day skills camp for U8–U14 players. UEFA-licensed coaches focus on technical skills, teamwork, and game understanding. Lunch included.',
    spots: 20,
    price: '£45',
    tag: 'Sports',
    color: '#22c55e',
  },
  {
    id: 2,
    title: 'Gym Masterclass: Strength Training',
    category: 'Training',
    sport: 'Fitness',
    date: '2026-06-18',
    displayDate: '18 June 2026',
    time: '7:00 – 8:30 PM',
    location: 'Fitness Centre',
    description: 'Led by our head strength coach, this 90-minute masterclass covers compound lifts, form correction, programming principles, and nutrition basics.',
    spots: 15,
    price: '£18',
    tag: 'Training',
    color: '#ef4444',
  },
  {
    id: 3,
    title: 'Night Run 5K',
    category: 'Sports',
    sport: 'Athletics',
    date: '2026-06-28',
    displayDate: '28 June 2026',
    time: '8:00 – 10:00 PM',
    location: 'Athletics Track & Park Route',
    description: 'A fun, illuminated evening 5K suitable for all running abilities. Prizes for top finishers in each age category. Headtorch provided, fancy dress encouraged!',
    spots: 12,
    price: '£10',
    tag: 'Sports',
    color: '#a855f7',
  },
  {
    id: 4,
    title: 'Summer Swimming Gala',
    category: 'Sports',
    sport: 'Swimming',
    date: '2026-07-03',
    displayDate: '3 July 2026',
    time: '10:00 AM – 4:00 PM',
    location: 'Olympic Pool',
    description: 'Our annual club-wide swimming gala featuring heats and finals across all age groups and distances. Family spectators welcome. Café open all day.',
    spots: 8,
    price: 'Free',
    tag: 'Sports',
    color: '#06b6d4',
  },
  {
    id: 5,
    title: 'Annual Summer Tournament',
    category: 'Sports',
    sport: 'Multi-Sport',
    date: '2026-07-15',
    displayDate: '15 July 2026',
    time: '9:00 AM – 6:00 PM',
    location: 'Main Stadium & All Courts',
    description: 'Our flagship summer event — a full day of competition across football, tennis, basketball, and athletics. Teams of up to 6 people compete. Medal ceremony at 5 PM.',
    spots: 24,
    price: '£25/team',
    tag: 'Sports',
    color: '#f97316',
  },
  {
    id: 6,
    title: 'Basketball League Finals',
    category: 'Sports',
    sport: 'Basketball',
    date: '2026-07-20',
    displayDate: '20 July 2026',
    time: '2:00 – 6:00 PM',
    location: 'Indoor Sports Hall',
    description: 'The season finale for our Adult Open Basketball League. Top four teams compete in semi-finals and the grand final. Free entry for spectators — come and cheer!',
    spots: 0,
    price: 'Free',
    tag: 'Sports',
    color: '#f97316',
  },
  {
    id: 7,
    title: 'Family Fun Day',
    category: 'Social',
    sport: 'All',
    date: '2026-08-08',
    displayDate: '8 August 2026',
    time: '11:00 AM – 5:00 PM',
    location: 'Club Grounds',
    description: 'An afternoon of taster sessions, inflatables, BBQ, face-painting, and live music. Free for all members and their families. A perfect day out for all ages.',
    spots: 100,
    price: 'Free (members)',
    tag: 'Social',
    color: '#f59e0b',
  },
  {
    id: 8,
    title: 'Tennis Open – Members Edition',
    category: 'Sports',
    sport: 'Tennis',
    date: '2026-08-22',
    displayDate: '22–23 August 2026',
    time: '9:00 AM – 6:00 PM',
    location: 'Tennis Courts 1–6',
    description: 'Our annual members tennis tournament across Singles, Doubles and Mixed Doubles categories. Enter online by 15 August. Trophies and prizes for winners.',
    spots: 30,
    price: '£15',
    tag: 'Sports',
    color: '#f59e0b',
  },
  {
    id: 9,
    title: 'Mindfulness & Yoga Retreat',
    category: 'Training',
    sport: 'Fitness',
    date: '2026-09-05',
    displayDate: '5 September 2026',
    time: '9:00 AM – 1:00 PM',
    location: 'Studio 2',
    description: 'A half-day retreat combining gentle yoga, breathwork, and guided meditation led by our certified yoga instructor. Light refreshments included.',
    spots: 18,
    price: '£22',
    tag: 'Training',
    color: '#a855f7',
  },
];

const CATEGORIES = ['All', 'Sports', 'Training', 'Social'];

function formatDate(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export default function Events() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? ALL_EVENTS
    : ALL_EVENTS.filter((e) => e.category === activeCategory);

  return (
    <>
      <PageHero
        title="Events & Calendar"
        subtitle="Competitions, masterclasses, social days — there is always something to look forward to at Apex."
        breadcrumb="Events"
        accent="#f97316"
      />

      <section className="section events-page" aria-labelledby="events-page-heading">
        <div className="container">
          <div className="events-page__top">
            <h2 id="events-page-heading" className="events-page__count">
              {filtered.length} Upcoming {activeCategory === 'All' ? '' : activeCategory} Event{filtered.length !== 1 ? 's' : ''}
            </h2>

            <nav className="filter-tabs" aria-label="Filter events by category" role="tablist">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={['filter-tab', activeCategory === cat ? 'filter-tab--active' : ''].join(' ')}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </nav>
          </div>

          {filtered.length === 0 ? (
            <p className="events-page__empty">No events in this category yet — check back soon!</p>
          ) : (
            <ul className="events-list" role="list">
              {filtered.map((event) => {
                const d = formatDate(event.date);
                const dayNum = d.toLocaleDateString('en-GB', { day: '2-digit' });
                const monthStr = d.toLocaleDateString('en-GB', { month: 'short' });
                const isFull = event.spots === 0;

                return (
                  <li key={event.id} role="listitem">
                    <article
                      className="event-full-card card"
                      style={{ '--ec': event.color }}
                      aria-label={`Event: ${event.title}`}
                    >
                      {/* Date column */}
                      <div className="event-full-card__date" aria-label={`Date: ${event.displayDate}`}>
                        <span className="event-full-card__day">{dayNum}</span>
                        <span className="event-full-card__month">{monthStr}</span>
                      </div>

                      {/* Body */}
                      <div className="event-full-card__body">
                        <div className="event-full-card__tags">
                          <span
                            className="event-tag"
                            style={{
                              background: event.color + '18',
                              color: event.color,
                            }}
                          >
                            {event.tag}
                          </span>
                          <span className="event-full-card__sport">{event.sport}</span>
                        </div>
                        <h3 className="event-full-card__title">{event.title}</h3>
                        <p className="event-full-card__desc">{event.description}</p>
                        <ul className="event-full-card__meta">
                          <li>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                            </svg>
                            {event.time}
                          </li>
                          <li>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                            </svg>
                            {event.location}
                          </li>
                          <li>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                              <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                            </svg>
                            {event.price}
                          </li>
                        </ul>
                      </div>

                      {/* Action */}
                      <div className="event-full-card__action">
                        {isFull ? (
                          <span className="event-full-card__full-badge">Fully Booked</span>
                        ) : (
                          <>
                            <span className="event-full-card__spots">
                              {event.spots} {event.spots === 100 ? '+' : ''} spot{event.spots !== 1 ? 's' : ''} left
                            </span>
                            <Link to="/contact" className="btn btn-primary btn-sm">Book Now</Link>
                          </>
                        )}
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Host an event CTA */}
          <aside className="events-host-cta" aria-label="Host an event">
            <div className="events-host-cta__text">
              <h3>Want to Host an Event at Apex?</h3>
              <p>Our facilities are available for private hire — tournaments, classes, corporate events, and more.</p>
            </div>
            <Link to="/contact" className="btn btn-secondary">Get in Touch</Link>
          </aside>
        </div>
      </section>
    </>
  );
}
