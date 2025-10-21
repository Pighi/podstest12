import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function TrendsChart({ data }) {
  if (!data || data.length === 0) return <div>No observations yet</div>;
  const labels = data.map(d => d.date);
  const numeric = data.map(d => d.numericValue || null);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Numeric measurement",
        data: numeric,
        tension: 0.3
      }
    ]
  };

  return <div><Line data={chartData} /></div>;
}
