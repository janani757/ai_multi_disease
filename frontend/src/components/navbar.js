import React from "react";
import { useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const titles = {
    "/dashboard": "Dashboard",
    "/patients": "Patients",
    "/doctor": "Doctors",
    "/appointments": "Appointments",
    "/predict": "AI Disease Prediction",
    "/history": "Prediction History",
    "/reports": "Reports"
  };

  const pageTitle = titles[location.pathname] || "AI Hospital";

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="navbar">

      <div className="navbar-left">
        <h2>{pageTitle}</h2>
        <p>{today}</p>
      </div>

      <div className="navbar-right">

        <button className="nav-btn" title="Notifications">
          🔔
        </button>

        <button className="nav-btn" title="Settings">
          ⚙️
        </button>

        <div className="profile-box">

          <div className="profile-avatar">
            A
          </div>

          <div>
            <strong>Administrator</strong>
            <br />
            <small>AI Hospital</small>
          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;