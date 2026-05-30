import { useState } from 'react';
import PageHero from '../../components/PageHero/PageHero';
import { Link } from 'react-router-dom';
import './Membership.css';

const PLANS = [
  {
    id: 'junior',
    name: 'Junior',
    subtitle: 'Under 18',
    price: '£29',
    period: '/month',
    highlight: false,
    description: 'Perfect for young athletes aged 6–17. Access to junior programmes and supervised gym sessions.',
    features: [
      { text: 'Access to Junior Programmes',    included: true },
      { text: 'Supervised Gym (16–17 only)',     included: true },
      { text: '2 Group Classes / Week',          included: true },
      { text: 'Swimming Pool Access',            included: true },
      { text: 'Athletics Track Access',          included: true },
      { text: 'Adult Fitness Classes',           included: false },
      { text: 'Guest Passes (2/month)',          included: false },
      { text: 'Priority Event Booking',          included: false },
      { text: '1-to-1 Coaching (1/month)',       included: false },
    ],
    cta: 'Get Started',
    color: '#06b6d4',
  },
  {
    id: 'standard',
    name: 'Standard',
    subtitle: 'Adult membership',
    price: '£59',
    period: '/month',
    highlight: true,
    badge: 'Most Popular',
    description: 'Our most popular plan. Full access to all six sports, unlimited classes, and pool access.',
    features: [
      { text: 'Full Sports Access',             included: true },
      { text: 'Unlimited Group Classes',        included: true },
      { text: 'Swimming Pool Access',           included: true },
      { text: 'Athletics Track Access',         included: true },
      { text: 'Fitness Centre — Full Access',   included: true },
      { text: 'Guest Passes (2/month)',         included: true },
      { text: 'Priority Event Booking',         included: false },
      { text: '1-to-1 Coaching (1/month)',      included: false },
      { text: 'Nutrition Consultation',         included: false },
    ],
    cta: 'Join Standard',
    color: '#f97316',
  },
  {
    id: 'premium',
    name: 'Premium',
    subtitle: 'The complete package',
    price: '£89',
    period: '/month',
    highlight: false,
    description: 'Everything in Standard, plus priority access, coaching sessions, and exclusive member perks.',
    features: [
      { text: 'Full Sports Access',             included: true },
      { text: 'Unlimited Group Classes',        included: true },
      { text: 'Swimming Pool Access',           included: true },
      { text: 'Athletics Track Access',         included: true },
      { text: 'Fitness Centre — Full Access',   included: true },
      { text: 'Guest Passes (4/month)',         included: true },
      { text: 'Priority Event Booking',         included: true },
      { text: '1-to-1 Coaching (2/month)',      included: true },
      { text: 'Nutrition Consultation',         included: true },
    ],
    cta: 'Join Premium',
    color: '#a855f7',
  },
  {
    id: 'family',
    name: 'Family',
    subtitle: 'Up to 2 adults + 3 children',
    price: '£119',
    period: '/month',
    highlight: false,
    description: 'The perfect plan for active families. Covers 2 adults and up to 3 children under 18.',
    features: [
      { text: 'Full Sports Access (all)',       included: true },
      { text: 'Unlimited Group Classes',        included: true },
      { text: 'Swimming Pool Access',           included: true },
      { text: 'Athletics Track Access',         included: true },
      { text: 'Fitness Centre (adults)',        included: true },
      { text: 'Guest Passes (2/month)',         included: true },
      { text: 'Priority Event Booking',         included: true },
      { text: '1-to-1 Coaching (1/month)',      included: false },
      { text: 'Nutrition Consultation',         included: false },
    ],
    cta: 'Join as Family',
    color: '#22c55e',
  },
];

const FAQS = [
  {
    q: 'Is there a joining fee?',
    a: 'There is currently no joining fee. We run a no-joining-fee promotion for new members — simply choose your plan and start your membership.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. All memberships are on a rolling monthly basis with no minimum term. Cancel any time with 30 days written notice.',
  },
  {
    q: 'What happens if I join mid-month?',
    a: 'Your first payment is pro-rated for the remaining days of the current month. From then on you are billed on the 1st of each month.',
  },
  {
    q: 'Can I freeze my membership?',
    a: 'Members can freeze their membership for up to 3 months per calendar year at no charge — ideal for holidays or injuries.',
  },
  {
    q: 'Are there discounts for students or over-60s?',
    a: 'Yes! Show a valid student or senior ID to receive 15% off any adult membership plan. Contact reception to apply the discount.',
  },
  {
    q: 'How do I book classes and events?',
    a: 'Classes and events are booked through our online member portal or via the reception desk. Premium members get 48-hour priority access to all bookings.',
  },
];

function CheckIcon({ included }) {
  if (included) {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="#22c55e" aria-hidden="true">
        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    );
  }
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="#e2e8f0" aria-hidden="true">
      <path d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"/>
    </svg>
  );
}

export default function Membership() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (i) => setOpenFaq(openFaq === i ? null : i);

  return (
    <>
      <PageHero
        title="Membership Plans"
        subtitle="Flexible plans for every lifestyle. Join today with no joining fee."
        breadcrumb="Membership"
        accent="#f97316"
      />

      {/* Pricing */}
      <section className="section membership-section" aria-labelledby="pricing-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">Pricing</span>
            <h2 id="pricing-heading" className="section-title">Choose Your Plan</h2>
            <p className="section-subtitle">
              All plans include access to our facilities. Upgrade or cancel anytime.
            </p>
          </header>

          <ul className="plans-grid" role="list" aria-label="Membership plans">
            {PLANS.map((plan) => (
              <li
                key={plan.id}
                className={['plan-card', plan.highlight ? 'plan-card--highlight' : ''].join(' ')}
                style={{ '--plan-color': plan.color }}
              >
                {plan.badge && (
                  <div className="plan-card__badge" aria-label="Most popular plan">
                    {plan.badge}
                  </div>
                )}
                <div className="plan-card__header">
                  <div>
                    <h3 className="plan-card__name">{plan.name}</h3>
                    <p className="plan-card__sub">{plan.subtitle}</p>
                  </div>
                  <div className="plan-card__price">
                    <span className="plan-card__amount">{plan.price}</span>
                    <span className="plan-card__period">{plan.period}</span>
                  </div>
                </div>
                <p className="plan-card__desc">{plan.description}</p>
                <ul className="plan-card__features" aria-label={`${plan.name} plan features`}>
                  {plan.features.map((f) => (
                    <li
                      key={f.text}
                      className={['plan-feature', !f.included ? 'plan-feature--muted' : ''].join(' ')}
                    >
                      <CheckIcon included={f.included} />
                      <span>{f.text}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className={['btn btn-lg', plan.highlight ? 'btn-primary' : 'btn-secondary'].join(' ')}
                  style={{ justifyContent: 'center', marginTop: 'auto' }}
                >
                  {plan.cta}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Benefits summary */}
      <section className="section section--alt benefits" aria-labelledby="benefits-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">All Members Get</span>
            <h2 id="benefits-heading" className="section-title">Included in Every Plan</h2>
          </header>
          <ul className="benefits-grid" role="list">
            {[
              { icon: '🏊', title: 'Pool & Track',       body: 'Olympic pool and 6-lane athletics track open daily from 6 AM.' },
              { icon: '📱', title: 'Member App',         body: 'Book classes, track your progress, and manage your account online.' },
              { icon: '🎯', title: 'Fitness Assessments',body: 'Complimentary fitness check-in every 3 months with a qualified trainer.' },
              { icon: '🔓', title: 'Open Gym',           body: 'Full access to our 120-station fitness centre every day of the year.' },
              { icon: '🤸', title: 'Group Classes',      body: 'Choose from 40+ weekly group exercise sessions across all disciplines.' },
              { icon: '❄️', title: 'Freeze Option',      body: 'Pause your membership free of charge for up to 3 months per year.' },
            ].map((b) => (
              <li key={b.title} className="benefit-card">
                <span className="benefit-card__icon" aria-hidden="true">{b.icon}</span>
                <h3 className="benefit-card__title">{b.title}</h3>
                <p className="benefit-card__body">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faqs" aria-labelledby="faq-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">Questions</span>
            <h2 id="faq-heading" className="section-title">Frequently Asked Questions</h2>
          </header>
          <dl className="faq-list" aria-label="Frequently asked questions">
            {FAQS.map((faq, i) => (
              <div
                key={i}
                className={['faq-item', openFaq === i ? 'faq-item--open' : ''].join(' ')}
              >
                <dt>
                  <button
                    className="faq-item__question"
                    onClick={() => toggleFaq(i)}
                    aria-expanded={openFaq === i}
                    aria-controls={`faq-answer-${i}`}
                    id={`faq-q-${i}`}
                  >
                    <span>{faq.q}</span>
                    <svg
                      className="faq-item__chevron"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                </dt>
                <dd
                  id={`faq-answer-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className="faq-item__answer"
                  hidden={openFaq !== i}
                >
                  <p>{faq.a}</p>
                </dd>
              </div>
            ))}
          </dl>

          <p className="faqs__more">
            Still have questions?{' '}
            <Link to="/contact" className="faqs__contact-link">Contact our membership team</Link>
          </p>
        </div>
      </section>
    </>
  );
}
