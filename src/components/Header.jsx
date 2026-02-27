import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Header() {
  return (
<nav className="navbar">
  <img src={logo} alt="Logo" className="logo" />
  <ul className="nav-links">
    <li><a href="#">Home</a></li>
    <li><a href="#features">Features</a></li>
    <li><a href="#pricing">Pricing</a></li>
    <li><a href="#testimonials">Testimonials</a></li>
    <li><a href="#docs">Docs</a></li>
    <li>
      <Link to="/login" className="btn-primary">
        Login
      </Link>
    </li>
  </ul>
</nav>
  );
}