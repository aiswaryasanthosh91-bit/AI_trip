import "../styles/Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2>AI Trip Planner</h2>
          <p>
            Plan smarter, travel better. Your AI-powered travel companion.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
         <ul>
  <li>
    <Link to="/">Home</Link>
  </li>

  <li>
    <Link to="/planner">Plan Trip</Link>
  </li>

  <li>
    <Link to="/saved">Saved Trips</Link>
  </li>

  <li>
    <Link to="/login">Login</Link>
  </li>
</ul>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>📧 support@aitripplanner.com</p>
          <p>📞 +91 9876543210</p>
          <p>📍 Kerala, India</p>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 AI Trip Planner. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;