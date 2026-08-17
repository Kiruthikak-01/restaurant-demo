import useReveal from '../hooks/useReveal';

const POSTS = [
  {
    img: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80',
    meta: 'By Marco Bellini · 5 min read',
    title: 'Why we roll every pasta sheet by hand daily',
    body: 'Texture changes everything — a deep dive into traditional bronze extrusion, hand-kneaded semolina dough, and why modern machinery can never replicate authentic Italian tooth.',
    badge: 'Craft & Culinary',
    delay: 'delay-1',
  },
  {
    img: 'https://images.unsplash.com/photo-1528607929212-2636ec44253e?auto=format&fit=crop&w=900&q=80',
    meta: 'By Elena Bellini · 4 min read',
    title: 'Pairing Chianti & Barolo with fire-kissed crusts',
    body: 'A sommelier’s guide to balancing high acidity, firm tannins, and wood-smoke char to create unforgettable food and wine harmonies at the dinner table.',
    badge: 'Wine Guide',
    delay: 'delay-2',
  },
];

export default function Journal() {
  const ref = useReveal();
  return (
    <section className="journal section-block section-block-soft" id="journal" ref={ref}>
      <div className="container">
        <div className="section-heading section-heading-center reveal-item" data-reveal="up">
          <p className="section-eyebrow">Culinary Journal</p>
          <h2>Stories, Craft & Cellar Notes</h2>
          <p>Read insights from our kitchen, wine notes from our cellar, and seasonal recipes.</p>
        </div>
        <div className="journal-grid">
          {POSTS.map(({ img, meta, title, body, badge, delay }) => (
            <article key={title} className={`journal-card reveal-item ${delay}`} data-reveal="up">
              <div className="media-box aspect-16-9">
                <span className="journal-badge">{badge}</span>
                <img src={img} alt={title} loading="lazy" />
              </div>
              <div className="journal-body">
                <p className="journal-meta">{meta}</p>
                <h3>{title}</h3>
                <p>{body}</p>
                <a className="text-link journal-link-glow" href="#" onClick={e => e.preventDefault()}>
                  Read Story &rarr;
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
