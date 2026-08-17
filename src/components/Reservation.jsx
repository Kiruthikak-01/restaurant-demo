import { useEffect, useRef, useState } from 'react';
import useReveal from '../hooks/useReveal';

const validate = (name, value, validity) => {
  if (validity.valueMissing) return 'This field is required.';
  if (name === 'name' && validity.tooShort) return 'Please enter at least 2 characters.';
  if (name === 'phone' && validity.patternMismatch) return 'Enter a valid phone number.';
  if (name === 'date' && value) {
    const selected = new Date(value);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    if (selected < today) return 'Choose a future date.';
  }
  return '';
};

export default function Reservation() {
  const [fields, setFields] = useState({ name: '', phone: '', date: '', time: '', 'party-size': '', seating: 'indoor', requests: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useReveal();

  const validateField = (name, value, el) => {
    const msg = el ? validate(name, value, el.validity) : '';
    setErrors(e => ({ ...e, [name]: msg }));
    return !msg;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields(f => ({ ...f, [name]: value }));
    if (errors[name]) validateField(name, value, e.target);
  };

  const handleBlur = (e) => validateField(e.target.name, e.target.value, e.target);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('');
    const form = e.currentTarget;
    const inputs = form.querySelectorAll('input, select');
    let valid = true;
    const newErrors = {};
    inputs.forEach(input => {
      if (!input.name || input.name === 'requests' || input.name === 'seating') return;
      const msg = validate(input.name, input.value, input.validity);
      if (msg) { valid = false; newErrors[input.name] = msg; }
    });
    setErrors(newErrors);
    if (!valid) { setStatus('Please complete all required fields.'); return; }
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFields({ name: '', phone: '', date: '', time: '', 'party-size': '', seating: 'indoor', requests: '' });
    setErrors({});
    setStatus('');
  };

  return (
    <section className="reservation section-block" id="reserve" ref={sectionRef}>
      <div className="container reservation-split">

        {/* ── LEFT: Booking Form ── */}
        <div className="reservation-form-col reveal-item" data-reveal="up">
          <span className="hero-badge">Online Booking</span>
          <h2>Set the table for a beautiful evening.</h2>
          <p className="reservation-subtitle">
            Join us at Casa Bella. For parties larger than 8 or special events, please call us directly.
          </p>

          {submitted ? (
            <div className="reservation-success-box">
              <div className="success-icon">🎉</div>
              <h3>Table Reserved Successfully!</h3>
              <p>We look forward to welcoming you, <strong>{fields.name}</strong>, on <strong>{fields.date}</strong> at <strong>{fields.time}</strong>.</p>
              <button type="button" className="button button-primary" onClick={resetForm}>
                Make Another Reservation
              </button>
            </div>
          ) : (
            <form className="reservation-form" id="reservation-form" noValidate onSubmit={handleSubmit}>
              <div className="form-grid">
                <label>
                  Full Name
                  <input
                    type="text"
                    name="name"
                    value={fields.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="e.g. Marco Rossi"
                    required
                    minLength={2}
                    className={errors.name ? 'is-invalid' : ''}
                  />
                  <span className="field-error">{errors.name || ''}</span>
                </label>

                <label>
                  Phone Number
                  <input
                    type="tel"
                    name="phone"
                    value={fields.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="(555) 000-0000"
                    required
                    pattern="[\d\s\-\+\(\)]{7,}"
                    className={errors.phone ? 'is-invalid' : ''}
                  />
                  <span className="field-error">{errors.phone || ''}</span>
                </label>

                <label>
                  Date
                  <input
                    type="date"
                    name="date"
                    value={fields.date}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    className={errors.date ? 'is-invalid' : ''}
                  />
                  <span className="field-error">{errors.date || ''}</span>
                </label>

                <label>
                  Preferred Time
                  <select name="time" value={fields.time} onChange={handleChange} onBlur={handleBlur} required className={errors.time ? 'is-invalid' : ''}>
                    <option value="">Select time</option>
                    <option value="17:00">5:00 PM — Early Dinner</option>
                    <option value="18:00">6:00 PM — Prime Seating</option>
                    <option value="19:00">7:00 PM — Candlelight</option>
                    <option value="20:00">8:00 PM — Late Dining</option>
                    <option value="21:00">9:00 PM — Nightcap</option>
                  </select>
                  <span className="field-error">{errors.time || ''}</span>
                </label>

                <label>
                  Guests
                  <select name="party-size" value={fields['party-size']} onChange={handleChange} onBlur={handleBlur} required className={errors['party-size'] ? 'is-invalid' : ''}>
                    <option value="">Select party size</option>
                    {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} guest{n > 1 ? 's' : ''}</option>)}
                  </select>
                  <span className="field-error">{errors['party-size'] || ''}</span>
                </label>

                <label>
                  Seating Area
                  <select name="seating" value={fields.seating} onChange={handleChange}>
                    <option value="indoor">Main Dining Room</option>
                    <option value="patio">Garden Patio (Outdoors)</option>
                    <option value="bar">Chef's Counter</option>
                  </select>
                  <span className="field-error" />
                </label>

                <label className="form-full-width">
                  Special Requests (optional)
                  <input
                    type="text"
                    name="requests"
                    value={fields.requests}
                    onChange={handleChange}
                    placeholder="Allergies, anniversary, high chair…"
                  />
                </label>
              </div>

              {status && <p className="form-status" role="status">{status}</p>}
              <button className="button button-primary form-button hero-btn-glow" type="submit">
                Confirm Reservation &rarr;
              </button>
            </form>
          )}
        </div>

        {/* ── RIGHT: Image + Contact Info ── */}
        <div className="reservation-info-col reveal-item delay-2" data-reveal="right">
          <div className="reservation-img-wrap">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80"
              alt="Romantic candlelit dining at Casa Bella"
              loading="lazy"
            />
            <div className="reservation-img-badge">
              <span>Est. 1998</span>
              <strong>Casa Bella</strong>
            </div>
          </div>

          <div className="info-card-box">
            <h3>Contact &amp; Location</h3>
            <div className="info-list">
              {[
                { icon: '📍', title: 'Location', body: 'Via Bella 12, Trattoria Quarter, San Francisco, CA' },
                { icon: '🕒', title: 'Hours', body: 'Tue – Sun: 12:00 PM – 10:30 PM · Mon Closed' },
                { icon: '📞', title: 'Phone', body: '+1 (415) 555-0198' },
                { icon: '✉️', title: 'Events & Private Dining', body: 'events@casabellatrattoria.com' },
              ].map(({ icon, title, body }) => (
                <div key={title} className="info-row">
                  <span className="info-icon" aria-hidden="true">{icon}</span>
                  <div>
                    <strong>{title}</strong>
                    <p>{body}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="valet-note">
              <strong>✨ Complimentary Valet Parking</strong>
              <p>Available at the front entrance every evening from 5:00 PM.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
