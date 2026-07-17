import React from "react";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

export default function Charts({ result }) {
  const data = [
    { name: "Risk", value: result === 1 ? 80 : 20 },
    { name: "Normal", value: result === 1 ? 20 : 80 }
  ];

  const COLORS = ["#ff4d4d", "#00C49F"];

  return (
    <div className="box">
      <h2>📊 Risk Probability</h2>

      <PieChart width={300} height={300}>
        <Pie
          data={data}
          dataKey="value"
          cx="50%"
          cy="50%"
          outerRadius={100}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}