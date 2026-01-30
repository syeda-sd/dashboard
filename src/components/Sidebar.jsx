import React from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTachometerAlt, FaEnvelope, FaChartBar, FaCalendarAlt, FaFileAlt, FaTimes } from "react-icons/fa";
import "./Sidebar.css";

const Sidebar = ({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) => {
  const links = [
    { name: "Dashboard", path: "/dashboard", icon: <FaTachometerAlt /> },
    { name: "Messages", path: "/messages", icon: <FaEnvelope /> },
    { name: "Charts", path: "/charts", icon: <FaChartBar /> },
    { name: "Calendar", path: "/calendar", icon: <FaCalendarAlt /> },
    { name: "Reports", path: "/reports", icon: <FaFileAlt /> },
  ];

  const toggleSidebar = () => setCollapsed(!collapsed);
  const handleMobileClick = () => setMobileOpen(!mobileOpen);

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={`sidebar-desktop ${collapsed ? "collapsed" : ""}`}>
        <div className="sidebar-top">
          <button className="menu-btn" onClick={toggleSidebar}>
            <FaBars />
          </button>
          {!collapsed && <span className="logo">Admin</span>}
        </div>
        <div className="sidebar-links">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
            >
              <span className="icon">{link.icon}</span>
              {!collapsed && <span className="link-text">{link.name}</span>}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Mobile Header */}
      <div className="mobile-header">
        <button className="mobile-menu-btn" onClick={handleMobileClick}>
          {mobileOpen ? <FaTimes /> : <FaBars />}
        </button>
        <span className="mobile-logo">Admin</span>
      </div>

      {/* Mobile Sidebar */}
      <div className={`mobile-sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="mobile-links">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
              onClick={() => setMobileOpen(false)}
            >
              <span className="icon">{link.icon}</span>
              <span className="link-text">{link.name}</span>
            </NavLink>
          ))}
        </div>
      </div>

      {/* Overlay */}
      {mobileOpen && <div className="overlay" onClick={() => setMobileOpen(false)}></div>}
    </>
  );
};

export default Sidebar;
