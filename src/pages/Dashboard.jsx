// src/pages/Dashboard.jsx
import React from "react";
import "./Dashboard.css";
import { FaDollarSign, FaShoppingCart, FaUsers, FaChartLine } from "react-icons/fa";

const Dashboard = () => {
  const cards = [
    { title: "Revenue", value: "$24,500", icon: <FaDollarSign />, color: "green" },
    { title: "Orders", value: "1,280", icon: <FaShoppingCart />, color: "blue" },
    { title: "Customers", value: "3,450", icon: <FaUsers />, color: "purple" },
    { title: "Profit", value: "$8,900", icon: <FaChartLine />, color: "orange" },
  ];

  const activities = [
    { text: "New order received", time: "2 minutes ago" },
    { text: "New customer registered", time: "10 minutes ago" },
    { text: "Payment successfully completed", time: "1 hour ago" },
    { text: "Monthly report generated", time: "3 hours ago" },
  ];

  return (
    <div className="dashboard">
      <h2 className="dashboard-title">Dashboard</h2>

      {/* Summary Cards */}
      <div className="cards-grid">
        {cards.map((card, index) => (
          <div key={index} className={`card ${card.color}`}>
            <div className="card-left">
              <h4>{card.title}</h4>
              <p>{card.value}</p>
            </div>
            <div className="card-icon">{card.icon}</div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="activity-section">
        <h3>Recent Activity</h3>

        <ul className="activity-list">
          {activities.map((item, index) => (
            <li key={index} className="activity-item">
              <span className="activity-dot"></span>
              <div>
                <p>{item.text}</p>
                <small>{item.time}</small>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
