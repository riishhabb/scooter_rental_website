import React, { useState } from "react";
import "../styles/scooters.css";   // <-- make sure this file exists

function Scooters() {
  const [searchId, setSearchId] = useState("");

  // Placeholder sample data (replace later with DB/API)
  const scooters = [
    { id: 1, status: "Available" },
    { id: 2, status: "In Use" },
    { id: 3, status: "Maintenance" },
  ];

  const availableCount = scooters.filter(s => s.status === "Available").length;
  const maintenanceCount = scooters.filter(s => s.status === "Maintenance").length;
  const inUseCount = scooters.filter(s => s.status === "In Use").length;

  const handleFindScooter = () => {
    if (!searchId.trim()) return;
    alert(`Locating scooter #${searchId} on map...`);
  };

  return (
    <div className="scooters-page">

      {/* SCOOTER TABLE */}
      <div className="scooter-table-card">
        <h2>Scooter List</h2>

        <table className="scooter-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {scooters.map(scooter => (
              <tr key={scooter.id}>
                <td>{scooter.id}</td>
                <td>{scooter.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* LOWER SECTION */}
      <div className="scooters-bottom-layout">

        {/* FIND SCOOTER PANEL */}
        <div className="find-scooter-card">
          <h3>Find Scooter</h3>

          <input
            type="text"
            placeholder="Enter scooter ID"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
          />

          <button onClick={handleFindScooter}>Locate Scooter</button>
        </div>

        {/* SCOOTER DETAILS PANEL */}
        <div className="scooter-details-card">
          <h3>Scooter Details</h3>

          <div className="details-row">
            <div className="detail-box">
              <label>Available Scooters</label>
              <span>{availableCount}</span>
            </div>

            <div className="detail-box">
              <label>Scooters in Maintenance</label>
              <span>{maintenanceCount}</span>
            </div>

            <div className="detail-box">
              <label>Scooters in Use</label>
              <span>{inUseCount}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Scooters;
