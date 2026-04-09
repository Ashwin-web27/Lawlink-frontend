import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function SiteHeader() {
  const navigate = useNavigate();

  return (
    <header className="law-nav">
      <div className="nav-left">
        <div className="logo-wrap" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="logo-svg">
            <path
              d="M3 7h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
        </div>
        <div className="brand">Law Link</div>
      </div>

      <nav className="nav-links" aria-label="Primary navigation">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `nav-link ${isActive ? "nav-link-active" : ""}`
          }
        >
          Home
        </NavLink>
      </nav>

      <div className="nav-cta">
        <button className="nav-primary-btn" onClick={() => navigate("/login")}>
          Get started
        </button>
      </div>
    </header>
  );
}

