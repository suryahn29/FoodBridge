import { Link } from "react-router-dom";
import { Sprout, Instagram, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-mark">
              <Sprout size={21} />
            </span>
            <span>
              foodbridge<span className="brand-dot">.</span>
            </span>
          </Link>
          <p className="footer-note">Good food deserves a good destination.</p>
        </div>
        <div className="footer-links">
          <Link to="/food">Explore food</Link>
          <Link to="/donate">Donate food</Link>
          <Link to="/centres">Find a centre</Link>
          <Link to="/about">About us</Link>
        </div>
        <div className="footer-social">
          <span>Built around SDG 2</span>
          <span className="social-icon">
            <Instagram size={17} />
          </span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © 2026 FoodBridge. Student project for learning and awareness.
        </span>
        <a href="#top">
          Back to top <ArrowUpRight size={14} />
        </a>
      </div>
    </footer>
  );
}
