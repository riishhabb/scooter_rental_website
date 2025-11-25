import React, { useState } from "react";
import "../styles/settings.css";
import "../styles/global.css";

function Settings() {
  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@scooters.com",
  });

  const [notifications, setNotifications] = useState({
    lowBattery: true,
    maintenance: true,
    newUserSignup: false,
  });

  const [scooterSettings, setScooterSettings] = useState({
    batteryThreshold: 20,
    offlineTimeout: 30,
  });

  const [theme, setTheme] = useState("light");

  return (
    <div className="settings-page">
      {/* GRID WRAPPER */}
      <div className="settings-grid">

        {/* ===================== */}
        {/* ADMIN PROFILE CARD    */}
        {/* ===================== */}
        <div className="settings-card">
          <h2>Admin Profile</h2>

          <div className="settings-row">
            <label>Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) =>
                setProfile({ ...profile, name: e.target.value })
              }
            />
          </div>

          <div className="settings-row">
            <label>Email</label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) =>
                setProfile({ ...profile, email: e.target.value })
              }
            />
          </div>

          <button className="save-btn">Save Profile</button>
        </div>

        {/* ===================== */}
        {/* NOTIFICATIONS CARD    */}
        {/* ===================== */}
        <div className="settings-card">
          <h2>Notifications</h2>

          <div className="toggle-row">
            <label>Low Battery Alerts</label>
            <input
              type="checkbox"
              checked={notifications.lowBattery}
              onChange={(e) =>
                setNotifications({
                  ...notifications,
                  lowBattery: e.target.checked,
                })
              }
            />
          </div>

          <div className="toggle-row">
            <label>Maintenance Alerts</label>
            <input
              type="checkbox"
              checked={notifications.maintenance}
              onChange={(e) =>
                setNotifications({
                  ...notifications,
                  maintenance: e.target.checked,
                })
              }
            />
          </div>

          <div className="toggle-row">
            <label>New User Signup</label>
            <input
              type="checkbox"
              checked={notifications.newUserSignup}
              onChange={(e) =>
                setNotifications({
                  ...notifications,
                  newUserSignup: e.target.checked,
                })
              }
            />
          </div>

          <button className="save-btn">Save Notifications</button>
        </div>

        {/* ===================== */}
        {/* SCOOTER SETTINGS CARD */}
        {/* ===================== */}
        <div className="settings-card">
          <h2>Scooter Settings</h2>

          <div className="settings-row">
            <label>Low Battery Threshold (%)</label>
            <input
              type="number"
              value={scooterSettings.batteryThreshold}
              onChange={(e) =>
                setScooterSettings({
                  ...scooterSettings,
                  batteryThreshold: e.target.value,
                })
              }
            />
          </div>

          <div className="settings-row">
            <label>Offline Timeout (minutes)</label>
            <input
              type="number"
              value={scooterSettings.offlineTimeout}
              onChange={(e) =>
                setScooterSettings({
                  ...scooterSettings,
                  offlineTimeout: e.target.value,
                })
              }
            />
          </div>

          <button className="save-btn">Save Scooter Settings</button>
        </div>

        {/* ===================== */}
        {/* APPEARANCE CARD      */}
        {/* ===================== */}
        <div className="settings-card">
          <h2>Appearance</h2>

          <label>Theme</label>

          <div className="theme-options-vertical">
            <label className="theme-option">
              <input
                type="radio"
                name="theme"
                value="light"
                checked={theme === "light"}
                onChange={(e) => setTheme(e.target.value)}
              />
              Light
            </label>

            <label className="theme-option">
              <input
                type="radio"
                name="theme"
                value="dark"
                checked={theme === "dark"}
                onChange={(e) => setTheme(e.target.value)}
              />
              Dark
            </label>
          </div>

          <button className="save-btn">Save Theme</button>
        </div>
      </div>
    </div>
  );
}

export default Settings;
