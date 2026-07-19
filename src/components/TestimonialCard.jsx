import "../styles/TestimonialCard.css";

function TestimonialCard({ name, review }) {
  return (
    <div className="testimonial-card">
      <div className="stars">⭐⭐⭐⭐⭐</div>

      <p className="review">"{review}"</p>

      <h4>- {name}</h4>
    </div>
  );
}

export default TestimonialCard;