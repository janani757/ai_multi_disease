import React, { useEffect, useState } from "react";
import API from "../api/api";

export default function ExplainAI({ input }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    if (!input) return;

    API.post("/explain/", { input })
      .then(res => setData(res.data.features));
  }, [input]);

  return (
    <div style={{ background: "#111827", color: "white", padding: 20 }}>
      <h3>SHAP Explanation</h3>

      {data.map((f, i) => (
        <div key={i}>
          <p>{f.feature}</p>
          <div style={{
            height: 8,
            width: `${f.impact * 100}%`,
            background: "#38bdf8"
          }} />
        </div>
      ))}
    </div>
  );
}