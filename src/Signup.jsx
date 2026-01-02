import React, { useState } from "react";

const Signup = ({ setPage }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    const res = await fetch("http://localhost:5000/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (res.ok) {
      alert("Signup successful! Please login.");
      setPage("login");
    } else {
      alert(data.error || "Signup failed");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Signup</h2>
      <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={handleSignup}>Signup</button>
      <p style={{ marginTop: "10px" }}>
        Already have an account? <span style={{ color: "blue", cursor: "pointer" }} onClick={() => setPage("login")}>Login</span>
      </p>
    </div>
  );
};

export default Signup;
