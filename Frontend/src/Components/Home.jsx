import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { mockDonations } from "../data/mockDonations";

const Home = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  return (
    <section className="home-layout stagger-list">
      <div className="hero">
        <article className="hero-card">
          <h1>Share meals faster. Reach families with dignity.</h1>
          <p>
            Welcome {user ? user.name : "Guest"}. Annadaanam Connect helps donors quickly list extra food so nearby
            volunteers and communities can claim and distribute it before it goes to waste.
          </p>

          <div className="hero-actions">
            <Link className="btn btn-primary" to="/donate">
              Start A Donation
            </Link>
            <Link className="btn btn-secondary" to={user ? "/donations" : "/login"}>
              {user ? "View Active Donations" : "Login To Continue"}
            </Link>
          </div>
        </article>

        <aside className="info-card">
          <h3>Why It Works</h3>
          <p>Simple forms, quick updates, and neighborhood-first response.</p>

          <div className="stats-grid">
            <div className="stat">
              <strong>Local First</strong>
              <span>Coordinate pickups in nearby areas.</span>
            </div>
            <div className="stat">
              <strong>Low Friction</strong>
              <span>Create a food post in under a minute.</span>
            </div>
            <div className="stat">
              <strong>Community Impact</strong>
              <span>Reduce waste while feeding people in need.</span>
            </div>
          </div>
        </aside>
      </div>

      <section className="home-preview">
        <div className="home-preview-head">
          <h2>Today’s Nearby Food Posts</h2>
          <Link className="muted-link" to="/donations">
            See all donations
          </Link>
        </div>

        <div className="home-preview-grid">
          {mockDonations.map((item) => (
            <article className="mini-card" key={item._id}>
              <span className="mock-badge">Sample</span>
              <h3>{item.foodItem}</h3>
              <p>{item.quantity}</p>
              <p>{item.location}</p>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
};

export default Home;
