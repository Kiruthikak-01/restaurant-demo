import { useState } from 'react';
import useReveal from '../hooks/useReveal';

const TILES = [
  {
    src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80',
    title: 'Candlelit Main Dining Room',
    caption: 'Atmosphere designed for lingering conversations.',
    delay: 'delay-1',
    size: 'tall',
  },
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
    title: 'Signature Evening Pours',
    caption: 'Cocktails and wine curated by master sommeliers.',
    delay: 'delay-2',
    size: 'normal',
  },
  {
    src: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80',
    title: 'Artisan Wood-Fired Pizza',
    caption: 'Crisp sourdough crust baked at 900°F.',
    delay: 'delay-3',
    size: 'normal',
  },
  {
    src: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=900&q=80',
    title: 'Garden Patio Dining',
    caption: 'Al-fresco evenings under warm bistro lights.',
    delay: 'delay-4',
    size: 'tall',
  },
  {
    src: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80',
    title: 'Hand-Rolled Fresh Pasta',
    caption: 'Crafted fresh every morning in the kitchen.',
    delay: 'delay-1',
    size: 'normal',
  },
  {
    src: 'https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=900&q=80',
    title: 'Private Wine Cellar Tasting',
    caption: 'Over 50 vintage labels from Italy.',
    delay: 'delay-2',
    size: 'normal',
  },
];

export default function Gallery() {
  const [activePhoto, setActivePhoto] = useState(null);
  const ref = useReveal();

  return (
    <section className="gallery section-block section-reveal" id="gallery" ref={ref}>
      <div className="container">
        <div className="section-heading section-heading-center reveal-item" data-reveal="up">
          <p className="section-eyebrow">Gallery</p>
          <h2>Moments from the Casa Bella Room</h2>
          <p>Click any photograph to view the full resolution experience.</p>
        </div>

        <div className="dome-gallery" role="list">
          {TILES.map((tile, idx) => (
            <figure
              key={tile.src}
              className={`dome-tile reveal-item ${tile.delay} ${tile.size === 'tall' ? 'dome-tile-tall' : ''}`}
              data-reveal="up"
              role="listitem"
              onClick={() => setActivePhoto(tile)}
            >
              <div className="dome-frame">
                <img src={tile.src} alt={tile.title} loading="lazy" />
                <div className="dome-overlay">
                  <span className="dome-overlay-icon">🔍</span>
                  <div className="dome-caption">
                    <strong>{tile.title}</strong>
                    <p>{tile.caption}</p>
                  </div>
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div className="modal-backdrop" onClick={() => setActivePhoto(null)}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setActivePhoto(null)}>✕</button>
            <img src={activePhoto.src} alt={activePhoto.title} />
            <div className="lightbox-caption">
              <h3>{activePhoto.title}</h3>
              <p>{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
