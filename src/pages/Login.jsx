
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const response = await api.get(
        `/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
      );

      if (response.data.length > 0) {
        localStorage.setItem(
          "user",
          JSON.stringify(response.data[0])
        );

        alert("Login successful!");

        // Return to the page the user wanted to access
        const redirectPath = location.state?.from || "/";

        navigate(redirectPath, { replace: true });

      } else {
        alert("Invalid email or password.");
      }

    } catch (error) {
      console.log("Login error", error);
      alert("Unable to login. Please try again.");
    }
  }

  return (
    <div className="form-container">

      <h2>Welcome Back!</h2>

      <p style={{
        textAlign: "center",
        color: "#777",
        marginBottom: "25px"
      }}>
        Login to your StayEase account
      </p>

      <form onSubmit={handleLogin}>

        <div className="form-group">
          <label>Email Address</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="primary-btn">
          Login
        </button>

      </form>

      <p style={{
        textAlign: "center",
        marginTop: "20px"
      }}>
        Don't have an account?{" "}

        <Link to="/register" style={{ color: "#b58b50" }}>
          Register
        </Link>
      </p>

    </div>
  );
}

export default Login;
