
import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  return (
    <div className="app">
      <header className="header">
        <h2>ALPHA TRADE <span>EA</span></h2>
        <p>EXPERT ADVISOR HOSTING PLATFORM</p>
      </header>

      <main>
        <section className="welcome">
          <p>WELCOME TO ALPHA TRADE EA</p>
          <h1>Your Trading Robots.<br />Our Hosting Platform.</h1>
          <p>Manage and monitor your MT4 and MT5 Expert Advisors.</p>
          <button>Get Started</button>
        </section>

        <h2>Hosting Dashboard</h2>

        <section className="stats">
          <div className="card">
            <h3>0</h3>
            <p>Hosted EAs</p>
          </div>
          <div className="card">
            <h3>0</h3>
            <p>Active Servers</p>
          </div>
          <div className="card">
            <h3>MT4 / MT5</h3>
            <p>Supported Platforms</p>
          </div>
        </section>

        <section className="hosting">
          <h2>My Expert Advisors</h2>
          <p>No Expert Advisors uploaded yet.</p>
          <p>Hosting services are not connected yet.</p>
        </section>

        <section className="plans">
          <h2>Choose Your Hosting Plan</h2>
          <div className="card">
            <h3>FREE PLAN</h3>
            <h2>R0</h2>
            <p>Starter hosting allocation</p>
          </div>
          <div className="card">
            <h3>PREMIUM PLAN</h3>
            <h2>Paid</h2>
            <p>Expanded hosting allocation</p>
          </div>
        </section>
      </main>

      <footer>
        ALPHA TRADE EA © 2026
        <p>MT4 AND MT5 EXPERT ADVISOR HOSTING</p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
