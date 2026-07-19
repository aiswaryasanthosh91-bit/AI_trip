import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/Register.css";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const handleRegister = (e) => {
  e.preventDefault();
  navigate("/login");
};
  return (
    <>
      <Navbar />

      <div className="register-container">
        <div className="register-card">
          <h1>Create Account</h1>
          <p>Join AI Trip Planner and start planning your trips.</p>

          <form className="register-form" onSubmit={handleRegister}>
            <input
              type="text"
              placeholder="Full Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="password"
              placeholder="Password"
            />

            <input
              type="password"
              placeholder="Confirm Password"
            />

            <button type="submit">
              Register
            </button>
          </form>

          <p className="login-text">
            Already have an account?{" "}
            <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Register;