import React, { useState } from "react";

const Login = ({ setPage, handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async () => {
    const res = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (res.ok) {
      localStorage.setItem("token", data.token); // store JWT token
      handleLogin(email);
    } else {
      alert(data.error || "Login failed");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Login</h2>
      <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={handleSubmit}>Login</button>
      <p style={{ marginTop: "10px" }}>
        New user? <span style={{ color: "blue", cursor: "pointer" }} onClick={() => setPage("signup")}>Signup</span>
      </p>
    </div>
  );
};

export default Login;
