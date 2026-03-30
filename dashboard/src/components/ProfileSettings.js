import React, { useState } from "react";
import "./ProfileSettings.css"; // Import CSS for styling

const ProfileSettings = () => {
  const [theme, setTheme] = useState("light");
  const [twoFA, setTwoFA] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    app: true,
  });

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className={`profile-container ${theme}`}>
      <h2>Profile & Settings</h2>
      <div className="profile-card">
        <img src="https://via.placeholder.com/100" alt="Profile" />
        <div>
          <h3>User Name</h3>
          <p>Email: user@example.com</p>
          <button>Edit Profile</button>
        </div>
      </div>

      <div className="settings-section">
        <h3>Security Settings</h3>
        <label>
          <input
            type="checkbox"
            checked={twoFA}
            onChange={() => setTwoFA(!twoFA)}
          />
          Enable 2FA
        </label>
        <button>Change Password</button>
      </div>


      <div className="settings-section">
        <h3>Notifications</h3>
        <label>
          <input
            type="checkbox"
            checked={notifications.email}
            onChange={() =>
              setNotifications({ ...notifications, email: !notifications.email })
            }
          />
          Email Notifications
        </label>
        <label>
          <input
            type="checkbox"
            checked={notifications.sms}
            onChange={() =>
              setNotifications({ ...notifications, sms: !notifications.sms })
            }
          />
          SMS Notifications
        </label>
      </div>
    </div>
  );
};

export default ProfileSettings;
