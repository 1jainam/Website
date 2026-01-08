import React, { useState } from "react";
import "./Login.css";
import logo from "../opal-logo.jpg"; // import the logo

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email && password) {
      localStorage.setItem("opalUser", email);
      window.location.href = "/";
    } else {
      alert("Enter both email and password!");
    }
  };

  return (
    <div className="login-container">
      <img src={logo} alt="OPAL INFOTECH" className="login-logo" />
      <h2>OPAL INFOTECH</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
      <p style={{ marginTop: "15px", color: "#555" }}>
        Or continue with Google (Coming Soon)
      </p>
    </div>
  );
};

export default Login;
