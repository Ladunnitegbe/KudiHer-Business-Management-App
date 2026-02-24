import React from "react";
import "./PreLogin.css";
import { Zap, Shield, BarChart2 } from "lucide-react";

function PreLogin() {
  return (
    <div className="welcome-container">
      {/* Logo */}
      <div className="logo-box">K</div>

      {/* App name & tagline */}
      <h1 className="app-name">KudiHer</h1>
      <p className="tagline">Smart finances for smart businesses</p>

      {/* Feature cards */}
      <div className="cards-row">
        <div className="card">
          <Zap className="card-icon" />
          <h3>Quick Recording</h3>
          <p>Log income and expenses in seconds</p>
        </div>
        <div className="card">
          <Shield className="card-icon" />
          <h3>Clear Insights</h3>
          <p>See profits and cash flow at a glance</p>
        </div>
        <div className="card">
          <BarChart2 className="card-icon" />
          <h3>Loan - ready</h3>
          <p>Generate reports for lenders instantly</p>
        </div>
      </div>

      {/* Buttons */}
      <div className="buttons-row">
        <button className="btn-primary">Get Started →</button>
        <button className="btn-outline">Sign in</button>
      </div>
    </div>
  );
}

export default PreLogin;
