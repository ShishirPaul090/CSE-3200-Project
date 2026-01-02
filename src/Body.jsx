import { useState } from "react";
import Signup from "./Signup";
import Login from "./Login";

function Body() {
  const [page, setPage] = useState("home");

  return (
    <div style={styles.container}>
      {page === "home" && (
        <>
          <h2>Welcome to Interview Prep App</h2>
          <button onClick={() => setPage("signup")}>New User</button>
          <button onClick={() => setPage("login")}>Already have an account</button>
        </>
      )}

      {page === "signup" && <Signup />}
      {page === "login" && <Login />}
    </div>
  );
}

const styles = {
  container: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "20px"
  }
};

export default Body;
