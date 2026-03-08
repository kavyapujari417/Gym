import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="navbar">

      {/* Logo */}
      <Link to="/home" className="navbar-logo">GymFlow</Link>

      {/* Links */}
      <div className="navbar-links">
        <Link to="/home">Home</Link>
        <Link to="/memberdashboard">Dashboard</Link>
        <Link to="/workouts">Workout Plans</Link>
        <Link to="classes">Fitness Classes</Link>
        <Link to="/subscriptions">Subscriptions</Link>
        <Link to="/trainers">Trainers</Link>
        <Link to="/">Login</Link>
        <Link to="/register">Register</Link>
      </div>

      {/* Hamburger menu */}
      <div className="menu-wrapper">
        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {menuOpen && (
          <div className="dropdown-menu">
            <button onClick={() => alert("Profile clicked")}>Profile</button>
            <p className="user-label">👤 {user?.username || "Guest"}</p>
            <button onClick={handleLogout}>Logout</button>
          </div>
        )}
      </div>

    </nav>
  );
}

export default Navbar;