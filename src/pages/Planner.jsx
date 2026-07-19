import { useState } from "react";
import Navbar from "../components/Navbar";
import "../styles/Planner.css";
import { useNavigate } from "react-router-dom";

function Planner() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [budget, setBudget] = useState("");
  const [travelers, setTravelers] = useState("");
  const [tripType, setTripType] = useState("");

  const handleSubmit = (e) => {
  e.preventDefault();

  console.log({
    destination,
    startDate,
    endDate,
    budget,
    travelers,
    tripType,
  });

  navigate("/result");
};

  return (
    <>
      <Navbar />

      <div className="planner-container">
        <h1>Plan Your Dream Trip</h1>

        <form className="planner-form" onSubmit={handleSubmit}>
          {/* Destination */}
          <input
            type="text"
            placeholder="Destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />

         {/* Dates */}
<div className="date-group">
  <div className="date-field">
    <label>📅 Start Date</label>
    <input
      type="date"
      value={startDate}
      onChange={(e) => setStartDate(e.target.value)}
    />
  </div>

  <div className="date-field">
    <label>🏁 End Date</label>
    <input
      type="date"
      value={endDate}
      onChange={(e) => setEndDate(e.target.value)}
    />
  </div>
</div>

          {/* Budget */}
          <input
            type="number"
            placeholder="Budget (₹)"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          />

          {/* Travelers */}
          <input
            type="number"
            placeholder="Number of Travelers"
            value={travelers}
            onChange={(e) => setTravelers(e.target.value)}
          />

          {/* Trip Type */}
          <select
            value={tripType}
            onChange={(e) => setTripType(e.target.value)}
          >
            <option value="">Select Trip Type</option>
            <option value="Adventure">Adventure</option>
            <option value="Beach">Beach</option>
            <option value="Family">Family</option>
            <option value="Solo">Solo</option>
            <option value="Honeymoon">Honeymoon</option>
          </select>

          <button type="submit">Generate AI Trip</button>
        </form>
      </div>
    </>
  );
}

export default Planner;