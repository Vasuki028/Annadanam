// Home.js
import React, { useEffect, useState } from "react";

const Home = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  return (
    <section style={{ textAlign: "center", padding: "2rem" }}>
      <h1>🚀 Welcome, {user ? user.name : "Guest"}!</h1>
      <p>We’re glad to have you here ❤️</p>

      {user && (
        <div style={{ marginTop: "1rem" }}>
          <button onClick={() => alert("Donate Flow Coming Soon!")}>
            🍲 Donate Food
          </button>
          <button onClick={() => alert("Request Flow Coming Soon!")}>
            🙏 Request Food
          </button>
        </div>
      )}
    </section>
  );
};

export default Home;
