import { useState } from 'react';
import PageHero from '../../components/PageHero/PageHero';
import './Contact.css';

const INITIAL_FORM = {
  firstName: '',
  lastName:  '',
  email:     '',
  phone:     '',
  subject:   '',
  message:   '',
  consent:   false,
};

const SUBJECTS = [
  'General Enquiry',
  'New Membership',
  'Existing Membership',
  'Book a Taster Session',
  'Events & Bookings',
  'Facility Hire',
  'Junior Academy',
  'Press & Media',
];

const INFO_CARDS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    title: 'Visit Us',
    lines: ['14 Champions Way', 'Sportsville', 'SP1 2AC'],
    link: { href: '#', label: 'Get Directions' },
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.55 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.46 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    title: 'Call Us',
    lines: ['+44 (0)1234 567 890', 'Mon–Fri 9AM – 6PM'],
    link: { href: 'tel:+441234567890', label: 'Call Now' },
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    title: 'Email Us',
    lines: ['info@apexathletic.club', 'We reply within 24 hours'],
    link: { href: 'mailto:info@apexathletic.club', label: 'Send Email' },
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: 'Opening Hours',
    lines: ['Mon–Fri: 6:00 AM – 10:00 PM', 'Sat–Sun: 7:00 AM – 8:00 PM', 'Bank Holidays: 8:00 AM – 6:00 PM'],
    link: null,
  },
];

function validate(form) {
  const errors = {};
  if (!form.firstName.trim()) errors.firstName = 'First name is required.';
  if (!form.lastName.trim())  errors.lastName  = 'Last name is required.';
  if (!form.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!form.subject) errors.subject = 'Please select a subject.';
  if (!form.message.trim()) {
    errors.message = 'Message is required.';
  } else if (form.message.trim().length < 20) {
    errors.message = 'Message must be at least 20 characters.';
  }
  if (!form.consent) errors.consent = 'You must agree to be contacted.';
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      const firstErrorKey = Object.keys(errs)[0];
      document.getElementById(firstErrorKey)?.focus();
      return;
    }
    setLoading(true);
    /* Simulate async submission */
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm(INITIAL_FORM);
      setErrors({});
    }, 1200);
  };

  return (
    <>
      <PageHero
        title="Get in Touch"
        subtitle="We would love to hear from you. Our friendly team is here to help."
        breadcrumb="Contact"
        accent="#06b6d4"
      />

      {/* Info cards */}
      <section className="section contact-info" aria-labelledby="contact-info-heading">
        <div className="container">
          <h2 id="contact-info-heading" className="sr-only">Contact information</h2>
          <ul className="info-grid" role="list">
            {INFO_CARDS.map((card) => (
              <li key={card.title} className="info-card card">
                <div className="info-card__icon" aria-hidden="true">{card.icon}</div>
                <h3 className="info-card__title">{card.title}</h3>
                <address className="info-card__lines">
                  {card.lines.map((l) => <span key={l}>{l}</span>)}
                </address>
                {card.link && (
                  <a
                    href={card.link.href}
                    className="info-card__link"
                    onClick={card.link.href === '#' ? (e) => e.preventDefault() : undefined}
                  >
                    {card.link.label}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact form + map */}
      <section className="section section--alt contact-main" aria-labelledby="form-heading">
        <div className="container contact-main__grid">

          {/* Form */}
          <div className="contact-form-wrap">
            <h2 id="form-heading" className="contact-form-wrap__title">Send Us a Message</h2>
            <p className="contact-form-wrap__subtitle">
              Fill in the form below and a member of our team will get back to you within 24 hours.
            </p>

            {submitted ? (
              <div className="form-success" role="alert" aria-live="polite">
                <div className="form-success__icon" aria-hidden="true">✅</div>
                <h3 className="form-success__title">Message Sent!</h3>
                <p>Thank you for getting in touch. We will respond to your enquiry within 24 hours.</p>
                <button
                  className="btn btn-primary"
                  style={{ marginTop: '20px' }}
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                className="contact-form"
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
              >
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName" className="form-label">
                      First Name <span aria-hidden="true" className="form-required">*</span>
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      className={['form-input', errors.firstName ? 'form-input--error' : ''].join(' ')}
                      value={form.firstName}
                      onChange={handleChange}
                      autoComplete="given-name"
                      aria-required="true"
                      aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                    />
                    {errors.firstName && (
                      <span id="firstName-error" className="form-error" role="alert">{errors.firstName}</span>
                    )}
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName" className="form-label">
                      Last Name <span aria-hidden="true" className="form-required">*</span>
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      className={['form-input', errors.lastName ? 'form-input--error' : ''].join(' ')}
                      value={form.lastName}
                      onChange={handleChange}
                      autoComplete="family-name"
                      aria-required="true"
                      aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                    />
                    {errors.lastName && (
                      <span id="lastName-error" className="form-error" role="alert">{errors.lastName}</span>
                    )}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email Address <span aria-hidden="true" className="form-required">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={['form-input', errors.email ? 'form-input--error' : ''].join(' ')}
                      value={form.email}
                      onChange={handleChange}
                      autoComplete="email"
                      aria-required="true"
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                      <span id="email-error" className="form-error" role="alert">{errors.email}</span>
                    )}
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone" className="form-label">Phone (optional)</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className="form-input"
                      value={form.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">
                    Subject <span aria-hidden="true" className="form-required">*</span>
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    className={['form-input form-select', errors.subject ? 'form-input--error' : ''].join(' ')}
                    value={form.subject}
                    onChange={handleChange}
                    aria-required="true"
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                  >
                    <option value="">Select a subject…</option>
                    {SUBJECTS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.subject && (
                    <span id="subject-error" className="form-error" role="alert">{errors.subject}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Message <span aria-hidden="true" className="form-required">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    className={['form-input form-textarea', errors.message ? 'form-input--error' : ''].join(' ')}
                    value={form.message}
                    onChange={handleChange}
                    aria-required="true"
                    aria-describedby={errors.message ? 'message-error' : 'message-hint'}
                    placeholder="Tell us how we can help…"
                  />
                  <span id="message-hint" className="form-hint">
                    Minimum 20 characters. {form.message.length} typed.
                  </span>
                  {errors.message && (
                    <span id="message-error" className="form-error" role="alert">{errors.message}</span>
                  )}
                </div>

                <div className="form-group form-group--checkbox">
                  <label className="form-checkbox-label">
                    <input
                      id="consent"
                      name="consent"
                      type="checkbox"
                      className="form-checkbox"
                      checked={form.consent}
                      onChange={handleChange}
                      aria-required="true"
                      aria-describedby={errors.consent ? 'consent-error' : undefined}
                    />
                    <span>
                      I agree to be contacted by Apex Athletic Club about my enquiry. View our{' '}
                      <a href="#" onClick={(e) => e.preventDefault()} className="form-link">Privacy Policy</a>.
                    </span>
                  </label>
                  {errors.consent && (
                    <span id="consent-error" className="form-error" role="alert">{errors.consent}</span>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-lg"
                  disabled={loading}
                  aria-busy={loading}
                >
                  {loading ? (
                    <>
                      <span className="btn-spinner" aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <line x1="22" y1="2" x2="11" y2="13"/>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Map placeholder */}
          <aside className="contact-map" aria-label="Location map">
            <div className="contact-map__placeholder" aria-label="Map showing club location at 14 Champions Way, Sportsville">
              <div className="contact-map__overlay">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <p>14 Champions Way<br/>Sportsville, SP1 2AC</p>
              </div>
            </div>
            <div className="contact-map__directions">
              <h3>Getting Here</h3>
              <ul>
                <li>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                    <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
                  </svg>
                  <span>Free parking — 200 spaces</span>
                </li>
                <li>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                  </svg>
                  <span>Bus routes 12, 45, 67 — stop outside</span>
                </li>
                <li>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M3 17l3-8 3 5 2-3 3 6 3-3"/><path d="M21 17H3"/>
                  </svg>
                  <span>Sportsville Station — 10 min walk</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
