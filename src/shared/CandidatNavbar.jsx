import "./Navbar.css";
import { Link } from "react-router-dom";
import { FaBell, FaUserCircle } from "react-icons/fa";
import { useState } from "react";

export default function CandidatNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* LOGO */}
      <div className="navbar-logo">
        Job<span>Stack</span>
      </div>

      {/* MENU */}
      <ul className="navbar-menu">
        <li><Link to="/candidat/home">Home</Link></li>
        <li><Link to="/candidat/offres">Offres</Link></li>
        <li><Link to="/candidat/candidatures">Candidatures</Link></li>
      </ul>

      {/* RIGHT */}
    <div className="navbar-right">
  {/* Notification */}
  <div className="icon-wrapper">
    <Link to="/candidat/notifications">
      <FaBell className="icon notification-icon" />
    </Link>
  </div>

  {/* User */}
  <div className="icon-wrapper user-container">
    <FaUserCircle
      className="icon"
      onClick={() => setOpen(!open)}
    />

    <div className={`dropdown ${open ? "show" : ""}`}>
      <Link to="/candidat/profile" onClick={() => setOpen(false)}>Profile</Link>
      <Link to="/candidat/settings" onClick={() => setOpen(false)}>Settings</Link>
      <Link to="/login" className="logout">Logout</Link>
    </div>
  </div>
</div>

    </nav>
  );
}
