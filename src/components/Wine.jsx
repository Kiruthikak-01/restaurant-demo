import useReveal from '../hooks/useReveal';

const WINES = [
  {
    name: 'Barolo "Collina Bella" Riserva 2017',
    price: '$16 / glass',
    bottle: '$68 bottle',
    origin: 'Piedmont, Italy',
    notes: 'Nebbiolo · Dried Rose, Wild Cherry, Truffle & Warm Leather',
    pair: 'Perfect with Osso Buco & Beef Ragù',
  },
  {
    name: 'Chianti Classico Gran Selezione 2019',
    price: '$14 / glass',
    bottle: '$56 bottle',
    origin: 'Tuscany, Italy',
    notes: 'Sangiovese · Bright Plum, Violet, French Oak & Savory Herb',
    pair: 'Complements House Lasagna & Margherita',
  },
  {
    name: 'Vermentino di Sardegna DOC 2021',
    price: '$12 / glass',
    bottle: '$46 bottle',
    origin: 'Sardinia, Italy',
    notes: 'Vermentino · Crisp Citrus, Sea-Breeze Mineral, White Peach',
    pair: 'Ideal for Sea Bass Piccata & Burrata',
  },
  {
    name: 'Prosecco Superiore Valdobbiadene DOCG',
    price: '$11 / glass',
    bottle: '$42 bottle',
    origin: 'Veneto, Italy',
    notes: 'Glera · Golden Apple, Elderflower & Delicate Fine Bubbles',
    pair: 'Essential Aperitivo & Antipasti pairing',
  },
  {
    name: 'Amarone della Valpolicella Classico 2015',
    price: '$19 / glass',
    bottle: '$84 bottle',
    origin: 'Veneto, Italy',
    notes: 'Corvina Blend · Raisined Fig, Dark Cocoa, Clove & Spice',
    pair: 'Unforgettable with Classic Tiramisù',
  },
];

export default function Wine() {
  const ref = useReveal();
  return (
    <section className="wine section-block section-block-soft" id="wine" ref={ref}>
      <div className="container wine-grid">
        <figure className="wine-visual reveal-item" data-reveal="left">
          <div className="media-box aspect-3-4 wine-media-glow">
            <img
             src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80"
              alt="Dark moody wine cellar with rows of bottles on wooden racks"
              loading="lazy"
            />
            <div className="wine-visual-badge">
              <span>Curated Cellar</span>
              <strong>50+ Labels</strong>
            </div>
          </div>
        </figure>

        <div className="wine-list-wrap reveal-item delay-1" data-reveal="right">
          <p className="section-eyebrow">Sommelier Selection</p>
          <h2 className="wine-heading-styled">From Piedmont hills to coastal Sardinian sun</h2>
          <p className="wine-subtext">Each pour is hand-selected to elevate the aromas and textures of our kitchen.</p>
          
          <ul className="wine-list">
            {WINES.map(({ name, price, bottle, origin, notes, pair }) => (
              <li key={name} className="wine-card-item">
                <div className="wine-meta">
                  <div className="wine-name-block">
                    <strong className="wine-title">{name}</strong>
                    <span className="wine-origin">{origin}</span>
                  </div>
                  <div className="wine-price-block">
                    <span className="menu-price">{price}</span>
                    <span className="bottle-price">{bottle}</span>
                  </div>
                </div>
                <p className="wine-tasting-notes">🍷 {notes}</p>
                <span className="wine-pair-tag">Suggested pairing: {pair}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
