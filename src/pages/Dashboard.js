import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboards.css";
function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [menuOpen, setMenuOpen] = useState(false);
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };
  return (
    <div className="dashboard">
      {/* Top bar with hamburger + dropdown */}
      <div className="dashboard-topbar">
        <div className="menu-wrapper">
          <button 
            className="hamburger" 
            onClick={() => setMenuOpen(!menuOpen)}
            >
            ☰
          </button>
          {menuOpen && (
            <div className="dropdown-menu">
              <p>👤 {user?.username || "Guest"}</p>
              <button>Profile</button>
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>
      {/* Cards */}
      <div className="card">
        <h3>Active Members</h3>
        <p>120</p>
      </div>
      <div className="card">
        <h3>Classes Today</h3>
        <p>8</p>
      </div>
      <div className="card">
        <h3>Revenue</h3>
        <p>₹45,000</p>
      </div>
    </div>
  );
}

export default Dashboard;