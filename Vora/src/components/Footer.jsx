import "./Footer.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <h2>
            VORA<span>Movies</span>
          </h2>
          <p>Your destination for movies & entertainment.</p>
        </div>

        {/* Links */}
        <nav className="footer-links" aria-label="Footer navigation">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/favorites">Favorites</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        {/* Info */}
        <div className="footer-info">
          <h4>About</h4>
          <p>
            Vora Movies is a React-based movie browsing platform powered by the
            TMDB API, focused on clean UI and smooth user experience.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} <strong>VORA</strong>. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
