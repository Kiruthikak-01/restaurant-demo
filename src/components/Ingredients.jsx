import useReveal from '../hooks/useReveal';

const INGREDIENTS = [
  {
    img: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=800&q=80',
    alt: 'San Marzano tomatoes',
    title: 'San Marzano Tomatoes',
    caption: 'Sun-ripened volcanic soil tomatoes, slow-reduced for rich depth',
    badge: 'DOP Certified',
    delay: 'delay-1',
  },
  {
    img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80',
    alt: 'Fresh egg pasta',
    title: 'Hand-Cut Egg Pasta',
    caption: 'Semolina & fresh farm eggs, extruded and rolled daily by hand',
    badge: 'Made Daily',
    delay: 'delay-2',
  },
  {
    img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80',
    alt: 'Extra virgin olive oil',
    title: 'Single-Estate Extra Virgin Oil',
    caption: 'First cold-pressed Tuscan olives with a peppery, bright finish',
    badge: 'Cold Pressed',
    delay: 'delay-3',
  },
  {
    img: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80',
    alt: 'Aged Parmigiano Reggiano',
    title: '24-Month Parmigiano',
    caption: 'Nutty, crystalline aged cheese shaved fresh over every dish',
    badge: 'Aged 24 Mo.',
    delay: 'delay-4',
  },
];

export default function Ingredients() {
  const ref = useReveal();
  return (
    <section className="ingredients section-block" id="ingredients" ref={ref}>
      <div className="container">
        <div className="section-heading section-heading-center reveal-item" data-reveal="up">
          <p className="section-eyebrow">Quality Ingredients</p>
          <h2>What fills the pass — in spirit and on the plate</h2>
        </div>
        <div className="ingredients-grid">
          {INGREDIENTS.map(({ img, alt, title, caption, badge, delay }) => (
            <figure key={alt} className={`ingredient-tile reveal-item ${delay}`} data-reveal="up">
              <div className="media-box aspect-4-3">
                <span className="ingredient-badge">{badge}</span>
                <img src={img} alt={alt} loading="lazy" />
              </div>
              <figcaption>
                <strong>{title}</strong>
                <p>{caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
