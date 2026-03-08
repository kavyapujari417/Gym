import React from "react";
import "../styles/Pages.css";

const SubscriptionPage = () => {
  return (
    <div className="page-card">
      <h2>Choose Subscription</h2>

      <div className="grid">
        <div className="box highlight">
          <h3>Basic Plan</h3>
          <p className="price">₹500 / Month</p>
          <button className="primary-btn">Select</button>
        </div>

        <div className="box highlight">
          <h3>Premium Plan</h3>
          <p className="price">₹1200 / Month</p>
          <button className="primary-btn">Select</button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPage;