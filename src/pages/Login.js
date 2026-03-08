import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";
function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    if(user && user.username === username && user.password === password){
        navigate("/home");
    } else {
        alert("Invalid Username or Password");
    }
  };
  return (
    <div className="login-container">
      <h2>Login Page</h2>
      <form onSubmit={handleLogin} className="login-form">
        <p>
          <label>Username: </label>
          <input
            type="text"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
          />
        </p>
        <p>
          <label>Password: </label>
          <input
            type="password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />
        </p>
        <button type="submit">Login</button>
      </form>
      <p className="register-link">
        New User?
        <button onClick={()=>navigate("/register")}>Register</button>
      </p>
    </div>
  );
}

export default LoginPage;