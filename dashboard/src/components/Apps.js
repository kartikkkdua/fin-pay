import React, { useState } from "react";
import "./Apps.css";

const appsData = [
  { name: "Trading Bot", category: "Finance", installed: false },
  { name: "Portfolio Manager", category: "Finance", installed: true },
  { name: "News Tracker", category: "News", installed: false },
];

const Apps = () => {
  const [apps, setApps] = useState(appsData);

  const toggleInstall = (index) => {
    const updatedApps = [...apps];
    updatedApps[index].installed = !updatedApps[index].installed;
    setApps(updatedApps);
  };

  return (
    <div className="apps-container">
      <h2>Apps</h2>
      <div className="app-grid">
        {apps.map((app, index) => (
          <div key={index} className="app-card">
            <h3>{app.name}</h3>
            <p>Category: {app.category}</p>
            <button onClick={() => toggleInstall(index)}>
              {app.installed ? "Uninstall" : "Install"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Apps;
