import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiHome,
  FiUser,
  FiTool,
  FiSettings,
  FiMapPin,
  FiCreditCard,
  FiActivity
} from "react-icons/fi";

import "../styles/global.css";

function Sidebar({ isOpen, closeSidebar }) {
  const location = useLocation();

  // helper to manage active link style
  const isActive = (path) => (location.pathname === path ? "active" : "");

  return (
    <>
      {isOpen && <div className="overlay" onClick={closeSidebar}></div>}

      <div className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-title">🛴 Admin</div>

        <div className="sidebar-menu">

          <Link to="/" className={`menu-item ${isActive("/")}`} onClick={closeSidebar}>
            <FiHome className="menu-icon" />
            Dashboard
          </Link>

          <Link to="/scooters" className={`menu-item ${isActive("/scooters")}`} onClick={closeSidebar}>
            <FiMapPin className="menu-icon" />
            Scooters
          </Link>

          <Link to="/users" className={`menu-item ${isActive("/users")}`} onClick={closeSidebar}>
            <FiUser className="menu-icon" />
            Users
          </Link>

          <Link to="/rides" className={`menu-item ${isActive("/rides")}`} onClick={closeSidebar}>
            <FiActivity className="menu-icon" />
            Rides
          </Link>

          <Link to="/maintenance" className={`menu-item ${isActive("/maintenance")}`} onClick={closeSidebar}>
            <FiTool className="menu-icon" />
            Maintenance
          </Link>

          <Link to="/payments" className={`menu-item ${isActive("/payments")}`} onClick={closeSidebar}>
            <FiCreditCard className="menu-icon" />
            Payments
          </Link>

          <Link to="/settings" className={`menu-item ${isActive("/settings")}`} onClick={closeSidebar}>
            <FiSettings className="menu-icon" />
            Settings
          </Link>

        </div>
      </div>
    </>
  );
}

export default Sidebar;
