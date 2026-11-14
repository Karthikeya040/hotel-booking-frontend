
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  async function handleRegister(e) {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await api.get(`/users?email=${email}`);

      if (response.data.length > 0) {
        alert("Email already registered!");
        return;
      }

      await api.post("/users", {
        name,
        email,
        password
      });

      alert("Registration successful!");
      navigate("/login");

    } catch (error) {
      console.log("Registration error", error);
      alert("Unable to register.");
    }
  }

  return (
    <div className="form-container">

      <h2>Create Your Account</h2>

      <p style={{
        textAlign: "center",
        color: "#777",
        marginBottom: "25px"
      }}>
        Join StayEase and explore comfortable stays.
      </p>

      <form onSubmit={handleRegister}>

        <div className="form-group">
          <label>Full Name</label>

          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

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
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength="6"
          />
        </div>

        <div className="form-group">
          <label>Confirm Password</label>

          <input
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="primary-btn">
          Create Account
        </button>

      </form>

      <p style={{
        textAlign: "center",
        marginTop: "20px"
      }}>
        Already have an account?{" "}
        <Link to="/login" style={{ color: "#b58b50" }}>
          Login
        </Link>
      </p>

    </div>
  );
}

export default Register;
