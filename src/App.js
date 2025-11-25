import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

// Pages
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";
import Scooters from "./pages/Scooters";


import "./styles/global.css";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <Router>
      <div className="app-container">

        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />

        {/* Main content wrapper */}
          <div className="main-wrapper">
          <Header toggleSidebar={toggleSidebar} />

          {/* ROUTES HERE */}
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/scooters" element={<Scooters />} />
          </Routes>

        </div>
      </div>
    </Router>
  );
}

export default App;
