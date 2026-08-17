import { useState } from 'react';
import useReveal from '../hooks/useReveal';

const MENU_ITEMS = [
  {
    id: 1,
    category: 'wood-fired',
    img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    name: 'Wood-Fired Margherita',
    price: '$18',
    rating: 4.9,
    reviews: 184,
    badge: 'Wood-Fired',
    desc: 'San Marzano tomato sauce, fior di latte mozzarella, fresh basil, extra virgin olive oil on hand-stretched sourdough crust.',
    pairing: 'Pairs with Prosecco Superiore DOCG',
  },
  {
    id: 2,
    category: 'pasta',
    img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=80',
    name: 'Rigatoni al Sugo di Braised Beef',
    price: '$22',
    rating: 4.95,
    reviews: 210,
    badge: "Chef's Special",
    desc: 'Slow 8-hour braised beef ragù, aged pecorino romano, torn sweet basil, glossy olive oil finish over fresh bronze-drawn rigatoni.',
    pairing: 'Pairs with Chianti Classico Riserva',
  },
  {
    id: 3,
    category: 'pasta',
    img: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=600&q=80',
    name: 'House Baked Lasagna Emilian',
    price: '$24',
    rating: 4.88,
    reviews: 156,
    badge: 'Popular',
    desc: 'Silken béchamel sauce, rich beef & pork ragù, Parmigiano-Reggiano layers, baked until bubbling and golden-brown top.',
    pairing: 'Pairs with Barolo "Collina Demo"',
  },
  {
    id: 4,
    category: 'mains',
    img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80',
    name: 'Pan-Seared Sea Bass Piccata',
    price: '$29',
    rating: 4.92,
    reviews: 98,
    badge: 'Fresh Catch',
    desc: 'Wild Mediterranean sea bass, Meyer lemon emulsion, crisp nonpareil capers, white wine reduction, herb-infused olive oil.',
    pairing: 'Pairs with Vermentino di Sardegna',
  },
  {
    id: 5,
    category: 'dessert',
    img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80',
    name: 'Orange Blossom Panna Cotta',
    price: '$12',
    rating: 4.85,
    reviews: 74,
    badge: 'House Dessert',
    desc: 'Velvety orange blossom infused cream, blood orange reduction, fresh berries, toasted almond praline crunch.',
    pairing: 'Pairs with Amarone della Valpolicella',
  },
  {
    id: 6,
    category: 'starters',
    img: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=600&q=80',
    name: 'Pugliese Burrata & Heirloom',
    price: '$16',
    rating: 4.96,
    reviews: 230,
    badge: 'Customer Favorite',
    desc: 'Creamy artisan Pugliese burrata, heirloom tomatoes, cold-pressed basil oil, cracked black pepper, warm garlic crostini.',
    pairing: 'Pairs with Prosecco Superiore DOCG',
  },
  {
    id: 7,
    category: 'mains',
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    name: 'Osso Buco alla Milanese',
    price: '$34',
    rating: 4.98,
    reviews: 112,
    badge: 'Signature Main',
    desc: 'Slow-braised cross-cut veal shank, citrusy lemon-herb gremolata, creamy saffron risotto alla Milanese.',
    pairing: 'Pairs with Barolo "Collina Demo"',
  },
  {
    id: 8,
    category: 'dessert',
    img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80',
    name: 'Classic Venetian Tiramisù',
    price: '$11',
    rating: 4.97,
    reviews: 310,
    badge: 'Must Try',
    desc: 'Savoiardi ladyfingers soaked in dark roast espresso & Marsala wine, whipped mascarpone cream, dark cocoa dust.',
    pairing: 'Pairs with Espresso or Vin Santo',
  },
];

const CATEGORIES = [
  { key: 'all', label: 'All Dishes' },
  { key: 'pasta', label: 'Pasta & Lasagna' },
  { key: 'wood-fired', label: 'Wood-Fired' },
  { key: 'mains', label: 'Mains' },
  { key: 'dessert', label: 'Desserts' },
];

export default function Menu() {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedDish, setSelectedDish] = useState(null);
  const ref = useReveal();

  const filteredItems = activeTab === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeTab);

  return (
    <section className="menu section-block section-block-dark section-reveal" id="menu" ref={ref}>
      <div className="menu-orb menu-orb-one" />
      <div className="menu-orb menu-orb-two" />
      <div className="container">
        <div className="section-heading section-heading-center reveal-item" data-reveal="up">
          <p className="section-eyebrow section-eyebrow-light">Editorial Menu</p>
          <h2>Plates from the Casa Bella Kitchen</h2>
          <p>Hand-rolled pasta, wood-fired crusts, and slow-crafted Italian classics.</p>
        </div>

        {/* Category Tabs */}
        <div className="menu-tabs reveal-item delay-1" data-reveal="up">
          {CATEGORIES.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              className={`menu-tab-btn ${activeTab === key ? 'is-active' : ''}`}
              onClick={() => setActiveTab(key)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Floating Menu Grid */}
        <div className="menu-grid">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className={`menu-card menu-card-floating reveal-item delay-${(idx % 4) + 1}`}
              data-reveal="up"
              style={{ animationDelay: `${idx * 0.15}s` }}
              onClick={() => setSelectedDish(item)}
            >
              <div className="media-box aspect-4-3 menu-card-media">
                <span className="menu-item-badge">{item.badge}</span>
                <img src={item.img} alt={item.name} loading="lazy" />
              </div>
              <div className="menu-card-body">
                <div className="menu-card-head">
                  <h3>{item.name}</h3>
                  <span className="menu-price">{item.price}</span>
                </div>
                <div className="menu-rating">
                  <span className="stars">★ {item.rating}</span>
                  <span className="reviews">({item.reviews} reviews)</span>
                </div>
                <p>{item.desc}</p>
                <div className="menu-card-footer">
                  <span className="pairing-hint">🍷 {item.pairing}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Dish Detail Modal */}
      {selectedDish && (
        <div className="modal-backdrop" onClick={() => setSelectedDish(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setSelectedDish(null)}>✕</button>
            <div className="modal-media">
              <img src={selectedDish.img} alt={selectedDish.name} />
            </div>
            <div className="modal-body">
              <span className="ingredient-badge">{selectedDish.badge}</span>
              <h2>{selectedDish.name}</h2>
              <p className="modal-price">{selectedDish.price}</p>
              <div className="menu-rating">
                <span className="stars">★ {selectedDish.rating}</span>
                <span className="reviews">({selectedDish.reviews} guest reviews)</span>
              </div>
              <p className="modal-desc">{selectedDish.desc}</p>
              <div className="modal-pairing">
                <strong>Sommelier Pairing Note:</strong>
                <p>{selectedDish.pairing}</p>
              </div>
              <a href="#reserve" className="button button-primary" onClick={() => setSelectedDish(null)}>
                Reserve Table for Dish
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
