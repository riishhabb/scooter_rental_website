import React from "react";
import { useLocation } from "react-router-dom";
import "../styles/global.css";

import { FiBell, FiUser } from "react-icons/fi";

function Header({ toggleSidebar }) {
  const location = useLocation();

  // Convert path → Page title
  const getTitle = () => {
    switch (location.pathname) {
      case "/":
        return "Dashboard";
      case "/scooters":
        return "Scooters";
      case "/users":
        return "Users";
      case "/rides":
        return "Rides";
      case "/maintenance":
        return "Maintenance";
      case "/payments":
        return "Payments";
      case "/settings":
        return "Settings";
      default:
        return "Dashboard";
    }
  };

  return (
    <div className="header">
      <div className="header-left">
        <span className="hamburger" onClick={toggleSidebar}>☰</span>
        <h2>{getTitle()}</h2>
      </div>

      <div className="header-icons">
        <FiBell />
        <FiUser />
      </div>
    </div>
  );
}

export default Header;
