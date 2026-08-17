import { useEffect, useRef, useState } from 'react';
import useReveal from '../hooks/useReveal';

const TESTIMONIALS = [
  {
    stars: '★★★★★',
    quote: '"Every plate felt like a love letter to Italy — demo site or not, the mood is absolutely transportive."',
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    name: 'Elena R.',
    role: 'Sample guest',
  },
  {
    stars: '★★★★★',
    quote: '"The pasta texture, the wine list, the glow of the room — perfect for showing clients what a premium trattoria site can feel like."',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    name: 'Luca M.',
    role: 'Sample guest',
  },
  {
    stars: '★★★★★',
    quote: '"Unhurried service, thoughtful menu copy, and photography that sells the evening before you even sit down."',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80',
    name: 'Sofia T.',
    role: 'Sample guest',
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);
  const ref = useReveal();
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const show = (i) => setIndex((i + TESTIMONIALS.length) % TESTIMONIALS.length);

  const startAutoplay = () => {
    if (prefersReducedMotion) return;
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setIndex(i => (i + 1) % TESTIMONIALS.length), 7000);
  };

  useEffect(() => { startAutoplay(); return () => clearInterval(timerRef.current); }, []);

  const handleNav = (dir) => { show(index + dir); startAutoplay(); };
  const handleDot = (i) => { show(i); startAutoplay(); };

  return (
    <section className="testimonials section-block section-block-dark" id="testimonials" aria-label="Guest testimonials" ref={ref}>
      <div className="container">
        <div className="section-heading section-heading-center reveal-item" data-reveal="up">
          <p className="section-eyebrow section-eyebrow-light">Testimonials</p>
          <h2>Kind words from fictional guests</h2>
        </div>
        <div className="testimonial-slider reveal-item delay-1" data-reveal="up">
          <button type="button" className="slider-btn slider-prev" aria-label="Previous testimonial" onClick={() => handleNav(-1)}>←</button>
          <div className="testimonial-viewport">
            <div className="testimonial-track">
              {TESTIMONIALS.map((t, i) => (
                <article key={t.name} className={`testimonial-card${i === index ? ' is-active' : ''}`} data-index={i}>
                  <div className="testimonial-stars" aria-label="5 out of 5 stars">{t.stars}</div>
                  <blockquote>{t.quote}</blockquote>
                  <footer>
                    <img src={t.img} alt="" width="48" height="48" loading="lazy" />
                    <div>
                      <strong>{t.name}</strong>
                      <span>{t.role}</span>
                    </div>
                  </footer>
                </article>
              ))}
            </div>
          </div>
          <button type="button" className="slider-btn slider-next" aria-label="Next testimonial" onClick={() => handleNav(1)}>→</button>
        </div>
        <div className="slider-dots" role="tablist" aria-label="Testimonial slides">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index ? 'true' : 'false'}
              aria-label={`Testimonial ${i + 1}`}
              data-dot={i}
              onClick={() => handleDot(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
