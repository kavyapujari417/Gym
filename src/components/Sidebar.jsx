import React from "react";
import { Link } from "react-router-dom";
import "../styles/Dashboard.css";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2 className="logo">GymFlow</h2>

      <ul className="menu">

        <li>
          <Link to="/workout-plans">Workout Plans</Link>
        </li>

        <li>
          <Link to="/class-booking">Class Booking</Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;