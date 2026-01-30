import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBell, FaUserCircle } from 'react-icons/fa';
import './EntrepriseNavbar.css';

const EntrepriseNavbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        Job<span>Stack</span>
      </div>
      <ul className="navbar-menu">
        <li><Link to="/entreprise/home">Home</Link></li>
        <li><Link to="/entreprise/mesoffres">Mes Offres</Link></li>
        <li><Link to="/entreprise/candidaturesrecues">Candidatures Recues</Link></li>
        <li><Link to="/entreprise/publieroffre">Publier Offre</Link></li>
      </ul>
      <div className="navbar-right">
        <div className="icon-wrapper">
          <Link to="/entreprise/notifications">
            <FaBell className="icon notification-icon" />
          </Link>
        </div>
        <div className="icon-wrapper user-container">
          <FaUserCircle
            className="icon"
            onClick={() => setOpen(!open)}
          />
          <div className={`dropdown ${open ? "show" : ""}`}>
            <Link to="/entreprise/profile" onClick={() => setOpen(false)}>Profile</Link>
            <Link to="/entreprise/settings" onClick={() => setOpen(false)}>Settings</Link>
            <Link to="/login" className="logout">Logout</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default EntrepriseNavbar;
