import React from "react";

const Sidebar = ({ setPage, userEmail }) => {
  const handleLogout = () => {
    setPage("home");
  };

  return (
    <div className="sidebar">
      <h3>Welcome, {userEmail}</h3>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Sidebar;
