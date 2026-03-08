import React from "react";
import "../styles/Pages.css";

const TrainerListPage = () => {
  return (
    <div className="page-card">
      <h2>Browse Trainers</h2>
      <div className="grid">
        <div className="box">
          <h3>John Smith</h3>
          <p>Strength Training</p>
        </div>
        <div className="box">
          <h3>Maria Lopez</h3>
          <p>Yoga Specialist</p>
        </div>
        <div className="box">
          <h3>Alex Carter</h3>
          <p>Cardio Coach</p>
        </div>
      </div>
    </div>
    
  );
};

export default TrainerListPage;