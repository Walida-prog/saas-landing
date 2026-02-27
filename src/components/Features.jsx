export default function Features({ features }) {
  return (
    <section id="features" className="features container">
      <h2>Powerful Features</h2>
      <div className="features-grid flex-grid">
        {features.map((f) => (
          <div key={f.title} className="feature-card card">
            <h4 className="font-semibold">{f.title}</h4>
            <p className="text-gray-500">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}