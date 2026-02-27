
export default function Hero({ title, description, heroImage }) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        
        <div className="hero-content">
          <h2>{title}</h2>
          <p>{description}</p>

          <div className="hero-buttons">
            <button className="btn-primary">Start Free Trial</button>
            <button className="btn-secondary">Live Demo</button>
          </div>
        </div>

        <div className="hero-image">
          <img src={heroImage} alt="dashboard preview" />
        </div>

      </div>
    </section>
  );
}