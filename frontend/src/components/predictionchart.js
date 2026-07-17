import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

export default function PredictionChart() {

  const data = [
    { disease: "Diabetes", risk: 78 },
    { disease: "Cardio", risk: 55 },
    { disease: "Kidney", risk: 20 }
  ];

  return (
    <BarChart
      width={500}
      height={300}
      data={data}
    >
      <XAxis dataKey="disease" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="risk" />
    </BarChart>
  );
}