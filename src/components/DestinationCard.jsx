import "../styles/DestinationCard.css";

function DestinationCard({ image, place, country }) {
  return (
    <div className="destination-card">
      <img src={image} alt={place} />

      <div className="destination-info">
        <h3>{place}</h3>
        <p>{country}</p>
      </div>
    </div>
  );
}

export default DestinationCard;