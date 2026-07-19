import Navbar from "../components/Navbar";
import "../styles/Result.css";
import { useNavigate } from "react-router-dom";

function Result() {
  const navigate = useNavigate();
  return (
    <>
      <Navbar />

      <div className="result-container">
        <h1>Your AI Trip Plan</h1>

        <div className="trip-card">
          <h2>📍 Goa, India</h2>

          <div className="trip-info">
            <p><strong>📅 Duration:</strong> 20 Jul 2026 - 25 Jul 2026</p>
            <p><strong>💰 Budget:</strong> ₹30,000</p>
            <p><strong>👨‍👩‍👧 Travelers:</strong> 2 Adults</p>
            <p><strong>🏨 Hotel:</strong> Luxury Beach Resort</p>
            <p><strong>✈️ Transport:</strong> Flight</p>
          </div>

          <hr />

          <div className="itinerary">
            <h3>Day 1</h3>
            <ul>
              <li>Hotel Check-in</li>
              <li>Visit Baga Beach</li>
              <li>Enjoy Sunset Cruise</li>
            </ul>

            <h3>Day 2</h3>
            <ul>
              <li>Water Sports</li>
              <li>Visit Fort Aguada</li>
              <li>Shopping at Local Market</li>
            </ul>

            <h3>Day 3</h3>
            <ul>
              <li>Visit Dudhsagar Falls</li>
              <li>Relax at Beach</li>
              <li>Return Journey</li>
            </ul>
          </div>

          <div className="button-group">
  <button onClick={() => navigate("/saved")}>
    Save Trip
  </button>

  <button
    className="secondary-btn"
    onClick={() => navigate("/planner")}
  >
    Plan Another Trip
  </button>
</div>
        </div>
      </div>
    </>
  );
}

export default Result;