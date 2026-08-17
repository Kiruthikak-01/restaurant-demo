import { useEffect, useRef, useState } from 'react';

const SLIDES = [
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=80',
];
const INTERVAL = 8000;

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const heroRef = useRef(null);
  const innerRef = useRef(null);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Slideshow
  useEffect(() => {
    if (prefersReducedMotion || SLIDES.length < 2) return;
    const timer = setInterval(() => {
      setActiveSlide(i => (i + 1) % SLIDES.length);
    }, INTERVAL);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  // Reveal observer
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (prefersReducedMotion) {
      el.querySelectorAll('.reveal-item').forEach(item => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    el.querySelectorAll('.reveal-item').forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  // Parallax
  useEffect(() => {
    if (prefersReducedMotion) return;
    const onScroll = () => {
      const el = heroRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);
      const y = progress * rect.height * 0.35;
      el.style.setProperty('--hero-scroll-y', `${y * 0.45}px`);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [prefersReducedMotion]);

  // Cursor tilt
  useEffect(() => {
    if (prefersReducedMotion) return;
    const hero = heroRef.current;
    const inner = innerRef.current;
    if (!hero || !inner) return;
    const onMove = (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      inner.style.setProperty('--hero-tilt-x', `${x * 12}px`);
      inner.style.setProperty('--hero-tilt-y', `${y * 8}px`);
    };
    const onLeave = () => {
      inner.style.setProperty('--hero-tilt-x', '0px');
      inner.style.setProperty('--hero-tilt-y', '0px');
    };
    hero.addEventListener('mousemove', onMove);
    hero.addEventListener('mouseleave', onLeave);
    return () => {
      hero.removeEventListener('mousemove', onMove);
      hero.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReducedMotion]);

  const scrollTo = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home" ref={heroRef} aria-label="Welcome">
      <div className="hero-slides" aria-hidden="true">
        {SLIDES.map((src, i) => (
          <div
            key={i}
            className={`hero-slide${i === activeSlide ? ' is-active' : ''}`}
            data-slide={i}
            style={{ '--hero-img': `url('${src}')` }}
          />
        ))}
      </div>
      <div className="hero-overlay" />
      <div className="container hero-inner" ref={innerRef}>
        <span className="hero-badge reveal-item">Trattoria Italiana · Est. 1998</span>
        <h1 className="hero-brand-name reveal-item delay-1">Casa Bella</h1>
        <h2 className="hero-title reveal-item delay-2">
          "Come hungry. <span>Leave with memories."</span>
        </h2>
        <p className="hero-copy reveal-item delay-3">
          A warm Italian escape serving handmade pasta, wood-fired favorites, and soulful dishes inspired by the timeless kitchens of Italy.
        </p>
        <div className="hero-actions reveal-item delay-4">
          <a className="button button-primary hero-btn-glow" href="#reserve" onClick={e => scrollTo(e, '#reserve')}>
            Reserve a Table
          </a>
          <a className="button button-secondary" href="#menu" onClick={e => scrollTo(e, '#menu')}>
            Explore Menu
          </a>
        </div>
      </div>
      <a className="scroll-hint reveal-item delay-4" href="#features" data-reveal="up" aria-label="Scroll to features" onClick={e => scrollTo(e, '#features')}>
        <span>Scroll</span>
        <span className="scroll-track"><span className="scroll-dot" /></span>
      </a>
    </section>
  );
}
