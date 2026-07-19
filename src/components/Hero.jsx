import "../styles/Hero.css";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Explore the World with AI</h1>

        <p>
          Plan your dream vacation with AI-powered itineraries,
          budget planning, hotel recommendations, and travel tips.
        </p>

        <button onClick={() => navigate("/planner")}>
  Plan My Trip
</button>
      </div>
    </section>
  );
}

export default Hero;