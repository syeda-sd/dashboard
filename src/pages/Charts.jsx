// src/pages/Charts.jsx
import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Filler,
} from "chart.js";
import { Line, Bar, Pie } from "react-chartjs-2";
import "./Charts.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Filler,
  Title,
  Tooltip,
  Legend
);

const Charts = () => {
  // Line Chart Data
  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Sales",
        data: [12, 19, 8, 14, 20, 25],
        borderColor: "#2563eb",
        backgroundColor: "rgba(37,99,235,0.2)",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  // Bar Chart Data
  const barData = {
    labels: ["Red", "Blue", "Yellow", "Green", "Purple", "Orange"],
    datasets: [
      {
        label: "Votes",
        data: [12, 19, 3, 5, 2, 3],
        backgroundColor: [
          "#f87171",
          "#60a5fa",
          "#facc15",
          "#34d399",
          "#a78bfa",
          "#fb923c",
        ],
      },
    ],
  };

  // Pie Chart Data
  const pieData = {
    labels: ["Chrome", "Safari", "Firefox", "Edge"],
    datasets: [
      {
        label: "Users",
        data: [55, 25, 15, 5],
        backgroundColor: ["#2563eb", "#f87171", "#fbbf24", "#34d399"],
        borderWidth: 1,
      },
    ],
  };

  // Area Chart Data (Line with fill)
  const areaData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Visitors",
        data: [30, 25, 35, 40, 30, 45, 50],
        fill: true,
        backgroundColor: "rgba(37,99,235,0.2)",
        borderColor: "#2563eb",
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="charts-page">
      <h2 className="charts-title">Charts</h2>
      <div className="charts-grid">
        <div className="chart-card">
          <h3>Line Chart</h3>
          <Line data={lineData} />
        </div>
        <div className="chart-card">
          <h3>Bar Chart</h3>
          <Bar data={barData} />
        </div>
        <div className="chart-card">
          <h3>Pie Chart</h3>
          <Pie data={pieData} />
        </div>
        <div className="chart-card">
          <h3>Area Chart</h3>
          <Line data={areaData} />
        </div>
      </div>
    </div>
  );
};

export default Charts;
