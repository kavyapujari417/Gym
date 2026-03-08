import React from "react";
import "../styles/Dashboard.css";

function WorkoutPlansPage() {

const workouts = [
{
title: "Strength Builder",
difficulty: "Intermediate",
description: "Build muscle and increase strength with compound exercises."
},
{
title: "Fat Burner",
difficulty: "Beginner",
description: "Cardio focused training to burn fat and stay active."
},
{
title: "Athletic Performance",
difficulty: "Advanced",
description: "Improve speed, agility and power."
}
];
const handleViewPlan = (title) => {
alert(title + " workout plan opened successfully!");
};

return (

<div className="page">

<h1>Workout Plans</h1>

<div className="card-grid">

{workouts.map((workout,index)=>(

<div className="card" key={index}>

<h3>{workout.title}</h3>

<p>{workout.description}</p>

<p><strong>Difficulty:</strong> {workout.difficulty}</p>

<button 
className="action-btn"
onClick={() => handleViewPlan(workout.title)}
>
View Plan
</button>

</div>

))}

</div>

</div>

);

}

export default WorkoutPlansPage;