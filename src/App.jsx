import React, { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Home from "./components/Home";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Chat from "./components/Chat";
import "./index.css";

function App() {
  const [page, setPage] = useState("home"); // home, signup, login, chat
  const [userEmail, setUserEmail] = useState("");

  const handleLogin = (email) => {
    setUserEmail(email);
    setPage("chat");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Header />
      <div className="main-container" style={{ display: "flex", flex: 1 }}>
        {page === "chat" && <Sidebar setPage={setPage} userEmail={userEmail} />}
        <div className="chat-area" style={{ flex: 1 }}>
          {page === "home" && <Home setPage={setPage} />}
          {page === "signup" && <Signup setPage={setPage} />}
          {page === "login" && <Login setPage={setPage} handleLogin={handleLogin} />}
          {page === "chat" && <Chat userEmail={userEmail} />}
        </div>
      </div>
    </div>
  );
}

export default App;
