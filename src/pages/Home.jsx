
import Header from "../components/Header";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import person1 from "../assets/perso/person1.png";
import person2 from "../assets/perso/person2.png";
import person3 from "../assets/perso/person3.png";
import heroImage from "../assets/hero.png";
import "../App.css";


function App() {
    const heroData = {
    title: "The Modern SaaS Platform for Your Business",
    description:
      "Powerful analytics, automation and monitoring tools to scale your company faster.",
    heroImage,
  };
  const features = [
  { title: "Task Management", desc: "Organize tasks easily" },
  { title: "Team Collaboration", desc: "Work together in real time" },
  { title: "Analytics", desc: "Track performance insights" },
];
  const plans = [
  {
    name: "Basic",
    price: "$9/mo",
    features: ["5 projects", "Email support"],
    recommended: false,
  },
  {
    name: "Pro",
    price: "$19/mo",
    features: ["Unlimited projects", "Priority support"],
    recommended: true,
  },
  {
    name: "Enterprise",
    price: "$49/mo",
    features: ["All features", "Dedicated manager"],
    recommended: false,
  },
];

  const testimonials = [
    { photo: person1, name: "Alice Johnson", role: "CTO, TechCorp", text: "This platform transformed our workflow and productivity." },
    { photo: person2, name: "Michael Smith", role: "Product Manager, InnovateX", text: "The collaboration tools are simply amazing and intuitive." },
    { photo: person3, name: "Samir Lee", role: "CEO, Bright Solutions", text: "We increased efficiency by 50% thanks to this solution." },
  ];

  return (
    <>
      <Header />
      <Hero {...heroData}/>
      <Features features={features}  />
      <Pricing plans={plans}  />
      <Testimonials testimonials={testimonials}/>
      <CTA />
      <Footer />
    </>
  );
}

export default App;