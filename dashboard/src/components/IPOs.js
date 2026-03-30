import React, { useState } from "react";
import "./IPOs.css"; // External CSS

const IPOs = () => {
  const [ipos, setIpos] = useState([
    { name: "Company A", openDate: "2025-04-10", closeDate: "2025-04-15", price: 200, lotSize: 50, status: "Pending" },
    { name: "Company B", openDate: "2025-04-20", closeDate: "2025-04-25", price: 150, lotSize: 100, status: "Subscribed" },
  ]);

  const applyForIPO = (index) => {
    const newIpos = [...ipos];
    newIpos[index].status = "Applied";
    setIpos(newIpos);
  };

  return (
    <div className="ipo-container">
      <h2>Upcoming IPOs</h2>
      <table className="ipo-table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Open Date</th>
            <th>Close Date</th>
            <th>Price</th>
            <th>Lot Size</th>
            <th>Status</th>
            <th>Apply</th>
          </tr>
        </thead>
        <tbody>
          {ipos.map((ipo, index) => (
            <tr key={index}>
              <td>{ipo.name}</td>
              <td>{ipo.openDate}</td>
              <td>{ipo.closeDate}</td>
              <td>${ipo.price}</td>
              <td>{ipo.lotSize}</td>
              <td className={ipo.status === "Applied" ? "status-applied" : "status-pending"}>
                {ipo.status}
              </td>
              <td>
                {ipo.status === "Pending" && (
                  <button className="apply-btn" onClick={() => applyForIPO(index)}>Apply</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default IPOs;
