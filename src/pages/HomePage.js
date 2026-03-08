import React from "react";
import { Link } from "react-router-dom";
import "../styles/HomePage.css";

function HomePage() {
  return (
    <div className="home-container">
      <section className="hero">
        <h1>Welcome to GymFlow</h1>
        <p>Your personal fitness companion for workouts, trainers, and classes.</p>

        <div className="hero-buttons">
          <Link to="/workouts" className="home-btn">Explore Workouts</Link>
          <Link to="/classes" className="home-btn secondary">Book Classes</Link>
        </div>
      </section>
      <section className="features">

        <div className="feature-card">
          <h3>🏋️ Personalized Workouts</h3>
          <p>Access workout plans designed by professional trainers.</p>
        </div>

        <div className="feature-card">
          <h3>🧘 Fitness Classes</h3>
          <p>Book yoga, cardio, strength and other fitness classes.</p>
        </div>

        <div className="feature-card">
          <h3>👨‍🏫 Expert Trainers</h3>
          <p>Connect with certified trainers for guidance and support.</p>
        </div>

      </section>

      <section className="stats">

        <div className="stat">
          <h2>120+</h2>
          <p>Active Members</p>
        </div>

        <div className="stat">
          <h2>25+</h2>
          <p>Professional Trainers</p>
        </div>

        <div className="stat">
          <h2>50+</h2>
          <p>Workout Programs</p>
        </div>

      </section>

    </div>
  );
}

export default HomePage;