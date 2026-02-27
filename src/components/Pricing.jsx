export default function Pricing({ plans }) {
  return (
    <section id="pricing" className="pricing container">
      <h2>Simple Pricing</h2>

      <div className="pricing-grid flex-grid">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`price-card card ${
              plan.recommended ? "recommended" : ""
            }`}
          >
            {plan.recommended && (
              <span className="badge">Most Popular</span>
            )}

            <h3 className="font-semibold">{plan.name}</h3>
            <h4>{plan.price}</h4>

            <ul className="text-gray-500">
              {plan.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            <button className="btn-primary">
              {plan.name === "Enterprise" ? "Contact Us" : "Choose Plan"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}