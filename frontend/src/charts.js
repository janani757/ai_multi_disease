import React from "react";

export default function Charts({ data }) {
  return (
    <div className="chart-box">
      <h3>📊 Risk History</h3>

      {data.map((d, i) => (
        <div key={i} className="bar">
          <span>{d.name}</span>
          <div style={{ width: d.risk + "%" }} className="fill"></div>
          <span>{d.risk}%</span>
        </div>
      ))}
    </div>
  );
}