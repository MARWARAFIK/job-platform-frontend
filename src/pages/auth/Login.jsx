import "./Auth.css";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/candidat/home");
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-card">
          <h2>Login</h2>

          <label>Email Address:</label>
          <input type="email" placeholder="name@example.com" />

          <label>Password:</label>
          <input type="password" placeholder="Password" />

          <button onClick={handleLogin}>Login </button>

          <p>
            Don&apos;t have an account ?{" "}
            <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </div>

      <div className="auth-right"></div>
    </div>
  );
}
