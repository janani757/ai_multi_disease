import React from "react";

export default function PatientTimeline({ patients }) {

  return (
    <div style={{ padding: "10px" }}>

      <h3>🧑‍⚕️ Patient Timeline</h3>

      {patients?.map((p, i) => (

        <div key={i} style={{
          background: "#1f2937",
          color: "white",
          padding: "10px",
          margin: "10px 0",
          borderRadius: "8px"
        }}>

          <p><b>Name:</b> {p.name}</p>
          <p><b>Disease:</b> {p.disease}</p>
          <p><b>Date:</b> {p.created_at}</p>

        </div>

      ))}

    </div>
  );
}