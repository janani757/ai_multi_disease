import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

export default function LiveDashboard() {

  const [data, setData] = useState([]);

  useEffect(() => {

    socket.on("new_prediction", (msg) => {
      setData((prev) => [msg, ...prev]);
    });

  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>🏥 Live Dashboard</h2>

      {data.map((d, i) => (
        <div key={i} style={{ border: "1px solid black", margin: 5, padding: 5 }}>
          <p>Disease: {d.disease}</p>
          <p>Result: {d.result}</p>
          <p>Probability: {d.probability}</p>
        </div>
      ))}

    </div>
  );
}