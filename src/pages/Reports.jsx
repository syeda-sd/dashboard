import React, { useState } from "react";
import { FaUsers, FaDollarSign, FaCheckCircle, FaUserPlus } from "react-icons/fa";
import "./Reports.css";

const Reports = () => {
  const [filterFrom, setFilterFrom] = useState("");
  const [filterTo, setFilterTo] = useState("");

  const summaryData = [
    { title: "Total Users", value: 1250, icon: <FaUsers /> },
    { title: "Revenue", value: "$45,000", icon: <FaDollarSign /> },
    { title: "Tasks Completed", value: 320, icon: <FaCheckCircle /> },
    { title: "New Clients", value: 75, icon: <FaUserPlus /> },
  ];

  const allTableData = [
    { id: 1, name: "Imran Jaffer", type: "Sales", status: "Approved", date: "2026-01-10", amount: "$500" },
    { id: 2, name: "Syeda Zoya", type: "Marketing", status: "Pending", date: "2026-01-12", amount: "$200" },
    { id: 3, name: "Mirha", type: "Finance", status: "Rejected", date: "2026-01-15", amount: "$0" },
    { id: 4, name: "Aiaman", type: "Sales", status: "Approved", date: "2026-01-18", amount: "$750" },
    { id: 5, name: "Sidra", type: "Support", status: "Pending", date: "2026-01-20", amount: "$0" },
    { id: 6, name: "Abdullah", type: "Finance", status: "Approved", date: "2026-01-22", amount: "$1200" },
    { id: 7, name: "John Doe", type: "Marketing", status: "Approved", date: "2026-01-25", amount: "$400" },
    { id: 8, name: "Jane Smith", type: "Sales", status: "Pending", date: "2026-01-27", amount: "$0" },
    { id: 9, name: "Michael", type: "Support", status: "Approved", date: "2026-01-28", amount: "$300" },
    { id: 10, name: "Alice", type: "Finance", status: "Rejected", date: "2026-01-30", amount: "$0" },
  ];

  const filteredData = allTableData.filter((row) => {
    if (!filterFrom && !filterTo) return true;
    const rowDate = new Date(row.date);
    const fromDate = filterFrom ? new Date(filterFrom) : null;
    const toDate = filterTo ? new Date(filterTo) : null;
    if (fromDate && rowDate < fromDate) return false;
    if (toDate && rowDate > toDate) return false;
    return true;
  });

  return (
    <div className="reports-page">
      <h2 className="reports-title">Reports</h2>

      {/* Summary Cards */}
      <div className="summary-cards">
        {summaryData.map((card, idx) => (
          <div key={idx} className="summary-card">
            <div className="card-icon">{card.icon}</div>
            <div className="card-text">
              <h3>{card.title}</h3>
              <p>{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Section */}
      <div className="reports-filter">
        <input
          type="date"
          value={filterFrom}
          onChange={(e) => setFilterFrom(e.target.value)}
        />
        <input
          type="date"
          value={filterTo}
          onChange={(e) => setFilterTo(e.target.value)}
        />
        <button>Filter</button>
      </div>

      {/* Table */}
      <div className="reports-table-container">
        <table className="reports-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Type</th>
              <th>Status</th>
              <th>Date</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row) => (
              <tr key={row.id}>
                <td>{row.id}</td>
                <td>{row.name}</td>
                <td>{row.type}</td>
                <td className={`status ${row.status.toLowerCase()}`}>{row.status}</td>
                <td>{row.date}</td>
                <td>{row.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;
