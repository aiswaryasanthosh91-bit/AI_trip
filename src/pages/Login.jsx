import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/Login.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const handleLogin = (e) => {
  e.preventDefault();
  navigate("/");
};

  return (
    <>
      <Navbar />

      <div className="login-container">
        <div className="login-card">
          <h1>Welcome Back</h1>
          <p>Login to continue planning your trips.</p>

          
          <form className="login-form" onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="password"
              placeholder="Password"
            />

            <button type="submit">
              Login
            </button>
          </form>

          <p className="register-text">
            Don't have an account?{" "}
            <Link to="/register">Register</Link>
          </p>
        </div>
      </div>
    </>
  );
}

export default Login;