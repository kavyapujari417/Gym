import React, { useState } from "react";
import "../styles/Dashboard.css";

const ClassBookingPage = () => {

  const [classes, setClasses] = useState([
    {
      id: 1,
      name: "Morning Yoga",
      trainer: "Maria Lopez",
      time: "6:00 AM",
      seats: 10
    },
    {
      id: 2,
      name: "Strength Training",
      trainer: "John Smith",
      time: "5:00 PM",
      seats: 5
    },
    {
      id: 3,
      name: "Cardio Blast",
      trainer: "Alex Carter",
      time: "7:00 PM",
      seats: 0
    }
  ]);

  const handleBooking = (id) => {

    const selectedClass = classes.find(cls => cls.id === id);

    if (selectedClass.seats === 0) {
      alert("Sorry! This class is already full.");
      return;
    }

    const updatedClasses = classes.map((cls) => {
      if (cls.id === id) {
        return { ...cls, seats: cls.seats - 1 };
      }
      return cls;
    });

    setClasses(updatedClasses);
    alert("Class booked successfully!");

  };

  return (
    <div className="page-card">

      <h2>Fitness Classes</h2>
      <p>Browse upcoming classes and book your spot.</p>

      <div className="grid">

        {classes.map((cls) => (

          <div className="box" key={cls.id}>

            <h3>{cls.name}</h3>

            <p><strong>Trainer:</strong> {cls.trainer}</p>

            <p><strong>Time:</strong> {cls.time}</p>

            <p><strong>Seats Available:</strong> {cls.seats}</p>

            <button
              className="primary-btn"
              disabled={cls.seats === 0}
              onClick={() => handleBooking(cls.id)}
            >
              {cls.seats === 0 ? "Class Full" : "Book Class"}
            </button>

          </div>

        ))}

      </div>

    </div>
  );
};

export default ClassBookingPage;