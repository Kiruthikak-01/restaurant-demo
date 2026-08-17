import { useEffect, useRef, useState } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    const onResize = () => { if (window.innerWidth > 860) setMenuOpen(false); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-open', menuOpen);
  }, [menuOpen]);

  const scrollTo = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(id);
    if (!el) return;
    const offset = headerRef.current?.getBoundingClientRect().height || 0;
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - offset + 1, behavior: 'smooth' });
  };

  const navLinks = [
    { href: '#story', label: 'Our Story' },
    { href: '#menu', label: 'Menu' },
    { href: '#wine', label: 'Wine Cellar' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#journal', label: 'Journal' },
    { href: '#reserve', label: 'Reservations' },
  ];

  return (
    <header
      ref={headerRef}
      id="site-header"
      className={`site-header${scrolled ? ' is-scrolled' : ''}`}
    >
      <div className="nav-shell">
        <a className="brand" href="#home" aria-label="Casa Bella home" onClick={e => scrollTo(e, '#home')}>
          Casa Bella
        </a>

        <button
          className={`nav-toggle${menuOpen ? ' is-active' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={() => setMenuOpen(o => !o)}
        >
          <span /><span /><span />
        </button>

        <nav
          className={`site-nav${menuOpen ? ' is-open' : ''}`}
          id="primary-nav"
          aria-label="Primary navigation"
        >
          {navLinks.map(({ href, label }) => (
            <a key={href} href={href} onClick={e => scrollTo(e, href)}>{label}</a>
          ))}
        </nav>

        <a className="nav-cta" href="#reserve" onClick={e => scrollTo(e, '#reserve')}>
          Book a Table
        </a>
      </div>
    </header>
  );
}
