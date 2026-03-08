import React from "react";
import "../styles/Pages.css";
const MemberDashboard = () => {
  return (
    <div className="page-card">
      <h2>Dashboard</h2>
      <p>Welcome back! Here's your overview:</p>
      <div className="grid">
        <div className="box">
          <h3>Active Subscription</h3>
          <p>Premium Plan</p>
        </div>
        <div className="box">
          <h3>Assigned Trainer</h3>
          <p>John Smith</p>
        </div>
        <div className="box">
          <h3>Upcoming Classes</h3>
          <p>Yoga - 6 PM Today</p>
        </div>
      </div>
    </div>
  );
};

export default MemberDashboard;