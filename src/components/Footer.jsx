export default function Footer() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-block">
          <a className="footer-brand" href="#home" onClick={e => scrollTo(e, '#home')}>Casa Bella</a>
          <p>Fictional Italian trattoria demo for freelance portfolio use. Names, places, and contact details are placeholders.</p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          {[['#story','Story'],['#menu','Menu'],['#wine','Wine'],['#gallery','Gallery'],['#journal','Journal'],['#reserve','Reserve']].map(([href, label]) => (
            <a key={href} href={href} onClick={e => scrollTo(e, href)}>{label}</a>
          ))}
        </div>

        <div className="footer-links">
          <h3>Visit (demo)</h3>
          <span>Via Demo 12</span>
          <span>Showcase City</span>
          <span>000-000-0000</span>
          <a href="mailto:demo@example.com">demo@example.com</a>
        </div>

        <div className="footer-socials">
          <h3>Follow</h3>
          <div className="social-list">
            <a href="#" aria-label="Instagram demo link">IG</a>
            <a href="#" aria-label="Facebook demo link">FB</a>
            <a href="#" aria-label="Pinterest demo link">PT</a>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 Casa Bella Demo. Portfolio showcase — not a real restaurant.</p>
      </div>
    </footer>
  );
}
