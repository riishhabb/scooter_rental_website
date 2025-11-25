import React from "react";
import "../styles/dashboard.css";
import "../styles/global.css";

function StatCard({ color, value, label, icon }) {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ backgroundColor: color }}>
        {icon}
      </div>
      <div className="stat-info">
        <h3>{value}</h3>
        <p>{label}</p>
      </div>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="dashboard">

      {/* Top Cards */}
      <div className="stat-row">
        <StatCard color="#3b82f6" value="120" label="Total Scooters" icon="🛴" />
        <StatCard color="#16a34a" value="90" label="Available Scooters" icon="✅" />
        <StatCard color="#1d4ed8" value="7" label="Ongoing Rides" icon="🚗" />
        <StatCard color="#f59e0b" value="10" label="Low Batteries" icon="🔋" />
      </div>

      {/* Map */}
      <div className="panel">
        <h3>Live Scooter Map</h3>
        <div className="map-placeholder">(Map will be added here later)</div>
      </div>

      {/* Charts */}
      <div className="row">
        <div className="panel">
          <h3>Rides per Day</h3>
          <div className="chart-placeholder"></div>
        </div>

        <div className="panel">
          <h3>Revenue Trend</h3>
          <div className="chart-placeholder"></div>
        </div>
      </div>

      {/* Alerts and Rides */}
      <div className="row">
        <div className="panel">
          <h3>Maintenance Alerts</h3>
          <ul>
            <li>Scooter #102 – Battery 12%</li>
            <li>Scooter #87 – No GPS signal</li>
            <li>Scooter #45 – Brake issue</li>
          </ul>
        </div>

        <div className="panel">
          <h3>Recent Rides</h3>
          <ul>
            <li>Alex – Scooter #45 – ₹3.20 – 10 min</li>
            <li>Sam – Scooter #10 – ₹1.60 – 5 min</li>
            <li>Mia – Scooter #77 – ₹2.50 – 8 min</li>
          </ul>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;