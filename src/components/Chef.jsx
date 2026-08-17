import useReveal from '../hooks/useReveal';

export default function Chef() {
  const ref = useReveal();
  return (
    <section className="chef section-block section-block-dark" id="chef" ref={ref}>
      <div className="container chef-grid">
        <figure className="chef-portrait reveal-item" data-reveal="left">
          <img
            src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=80"
            alt="Portrait of head chef Marco Bellini, fictional character"
            loading="lazy"
          />
        </figure>
        <div className="chef-copy reveal-item delay-1" data-reveal="right">
          <div className="chef-tags">
            <span>Passion</span>
            <span>Head Chef</span>
          </div>
          <blockquote className="chef-quote">
            "Cooking is memory — a pinch of salt, a slow simmer, and the table set for whoever arrives hungry."
          </blockquote>
          <h2>Marco Bellini</h2>
          <p>
            Marco is a fictional chef created for this demo. His imagined path winds from Bologna through seaside trattorias to a kitchen built on fire, flour, and patience. At Casa Bella, the menu follows seasons, not trends.
          </p>
        </div>
      </div>
    </section>
  );
}
