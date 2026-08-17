import useReveal from '../hooks/useReveal';

const FEATURES = [
  {
    img: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80',
    title: 'Authentic Cuisine',
    desc: 'Regional Italian recipes, hand-crafted with passion and respect for culinary tradition.',
    delay: '',
    reveal: 'left',
  },
  {
    img: 'https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=600&q=80',
    title: 'Fresh & Local',
    desc: 'Organic farm-fresh produce and daily deliveries for vibrant, honest flavors.',
    delay: 'delay-1',
    reveal: 'right',
  },
  {
    img: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=600&q=80',
    title: 'Inviting Atmosphere',
    desc: 'Warm candlelight, ambient music, and a dining room built for memorable evenings.',
    delay: 'delay-2',
    reveal: 'left',
  },
  {
    img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80',
    title: 'Welcoming Service',
    desc: 'Heartfelt Italian hospitality paced to your evening — attentive and unhurried.',
    delay: 'delay-3',
    reveal: 'right',
  },
];

export default function Features() {
  const ref = useReveal();
  return (
    <section className="features section-block section-block-soft" id="features" ref={ref}>
      <div className="container features-grid">
        {FEATURES.map(({ img, title, desc, delay, reveal }) => (
          <article key={title} className={`feature-card reveal-item ${delay}`} data-reveal={reveal}>
            <div className="feature-media media-box">
              <img src={img} alt={title} loading="lazy" />
            </div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
