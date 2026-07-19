import Navbar from "../components/Navbar";
import "../styles/SavedTrips.css";

function SavedTrips() {
  const trips = [
    {
      id: 1,
      destination: "Goa",
      duration: "20 Jul - 25 Jul",
      budget: "₹30,000",
    },
    {
      id: 2,
      destination: "Kerala",
      duration: "10 Aug - 15 Aug",
      budget: "₹40,000",
    },
    {
      id: 3,
      destination: "Manali",
      duration: "5 Sep - 10 Sep",
      budget: "₹35,000",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="saved-container">
        <h1>Saved Trips</h1>

        <div className="trip-grid">
          {trips.map((trip) => (
            <div className="saved-card" key={trip.id}>
              <h2>{trip.destination}</h2>

              <p>
                <strong>Duration:</strong> {trip.duration}
              </p>

              <p>
                <strong>Budget:</strong> {trip.budget}
              </p>

              <button>View Trip</button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default SavedTrips;