import person1 from "../assets/perso/person1.png";
import person2 from "../assets/perso/person2.png";
import person3 from "../assets/perso/person3.png";
const testimonials = [
  {
    photo: person1,
    name: "Alice Johnson",
    role: "CTO, TechCorp",
    text: "This platform transformed our workflow and productivity.",
  },
  {
    photo: person2,
    name: "Michael Smith",
    role: "Product Manager, InnovateX",
    text: "The collaboration tools are simply amazing and intuitive.",
  },
  {
    photo: person3,
    name: "Samir Lee",
    role: "CEO, Bright Solutions",
    text: "We increased efficiency by 50% thanks to this solution.",
  },
];

export default function Testimonials({ testimonials }) {
  return (
    <section id="testimonials" className="testimonials container">
      <h2>What Customers Say</h2>
      <div className="flex-grid">
        {testimonials.map((t) => (
          <div key={t.name} className="testimonial-card card">
            <img
              src={t.photo}
              alt={t.name}
              className="testimonial-photo"
            />
            <h4>{t.name}</h4>
            <span className="text-muted">{t.role}</span>
            <p>{t.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}