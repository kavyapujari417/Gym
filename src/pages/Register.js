import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Register.css";
function RegisterPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("");
  const handleRegister = (e) => {
    e.preventDefault();
    if(password !== confirmPassword){
      alert("Passwords do not match");
      return;
    }
    const user = { username, password, role };
    localStorage.setItem("user", JSON.stringify(user));
    alert("Registration Successful");
    navigate("/home");
  };
  return (
    <div className="register-container">
      <h2>Register Page</h2>
      <form onSubmit={handleRegister} className="register-form">
        <p>
          <label>Username: </label>
          <input type="text" value={username} onChange={(e)=>setUsername(e.target.value)}/>
        </p>
        <p>
          <label>Password: </label>
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
        </p>
        <p>
          <label>Confirm Password: </label>
          <input type="password" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)}/>
        </p>
        <p>
          <label>Role: </label>
          <select value={role} onChange={(e)=>setRole(e.target.value)}>
            <option value="">Select Role</option>
            <option value="admin">Admin</option>
            <option value="trainer">Trainer</option>
            <option value="member">Member</option>
          </select>
        </p>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default RegisterPage;