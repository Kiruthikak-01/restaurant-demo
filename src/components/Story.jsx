import { useEffect, useRef } from 'react';
import useReveal from '../hooks/useReveal';

const STATS = [
  { target: 25, suffix: '+', label: 'Years of Italian tradition' },
  { target: 100, suffix: '%', label: 'Freshly prepared dishes' },
  { target: 12, suffix: '', label: 'Signature wines & pours' },
];

function Counter({ target, suffix }) {
  const elRef = useRef(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) { el.textContent = `${target}${suffix}`; return; }

    const observer = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      const duration = 1400;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - progress) ** 3;
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix]);

  return <span className="counter" ref={elRef} data-target={target} data-suffix={suffix}>0</span>;
}

export default function Story() {
  const ref = useReveal();

  return (
    <section className="story section-block section-reveal" id="story" ref={ref}>
      <div className="container story-layout">
        <div className="story-gallery reveal-item" data-reveal="up">
          <figure className="story-photo story-photo-large media-box">
            <img src="https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=1200&q=80" alt="Warm Italian dining room" loading="lazy" />
          </figure>
          <figure className="story-photo story-photo-small story-photo-a media-box">
            <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80" alt="Chef preparing fresh pasta" loading="lazy" />
          </figure>
          <figure className="story-photo story-photo-small story-photo-b media-box">
            <img src="https://images.unsplash.com/photo-1579684947550-22e945225d9a?auto=format&fit=crop&w=800&q=80" alt="Italian antipasti platter" loading="lazy" />
          </figure>
        </div>

        <div className="story-content reveal-item delay-1" data-reveal="up">
          <p className="section-eyebrow">Our Story</p>
          <h2>Born from a family kitchen, made for the table.</h2>
          
          <p>
            Casa Bella began in 1998 with a simple idea: bring the warmth, generosity, and timeless flavors of an Italian family kitchen to every guest who walks through our doors.
          </p>
          <p>
            Founded by the Bellini family, Casa Bella started as a small neighborhood trattoria inspired by recipes passed down through generations. What began with handmade pasta, slow-simmered sauces, and wood-fired breads soon became a gathering place for families, friends, and anyone looking for a meal that felt like home.
          </p>
          <p className="highlight-text">
            Over the years, our kitchen has evolved, but our philosophy has stayed the same — <strong>source fresh, cook slowly, and let the ingredients speak for themselves.</strong>
          </p>
          <p>
            Today, Casa Bella blends traditional Italian cooking with a modern touch. From hand-rolled pasta and wood-fired specialties to carefully selected wines and seasonal ingredients, every plate is prepared with the same care we had on our very first evening.
          </p>
          <p className="story-quote-box">
            Because for us, Italian dining isn't simply about food. <strong>It's about taking your time, sharing a table, and making memories over one more plate.</strong>
          </p>

          <div className="story-stats">
            {STATS.map(({ target, suffix, label }) => (
              <article className="stat-block" key={label}>
                <strong><Counter target={target} suffix={suffix} /></strong>
                <span>{label}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
