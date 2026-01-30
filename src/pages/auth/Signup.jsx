import "./Auth.css";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

export default function Signup() {
  const navigate = useNavigate();
  const [role, setRole] = useState("candidat");

  const handleSignup = (e) => {
    e.preventDefault();
    if (role === "candidat") {
      navigate("/candidat/home");
    } else {
      navigate("/entreprise/home");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-card">
          <h2>Signup</h2>

          <label>Your Name:</label>
          <input type="text" placeholder="Harry" />

          <label>Email Address:</label>
          <input type="email" placeholder="name@example.com" />

          <label>Password:</label>
          <input type="password" placeholder="Password" />

          <label>Role:</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="candidat">Candidat</option>
            <option value="entreprise">Entreprise</option>
          </select>

          <button onClick={handleSignup}>Register</button>

          <p>
            Already have an account ?{" "}
            <Link to="/">Login</Link>
          </p>
        </div>
      </div>

      <div className="auth-right"></div>
    </div>
  );
}
