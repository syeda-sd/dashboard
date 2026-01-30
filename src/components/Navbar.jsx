import React, { useState } from "react";
import { FaBell, FaUserCircle, FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ collapsed }) => {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  const pages = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Messages", path: "/messages" },
    { name: "Charts", path: "/charts" },
    { name: "Calendar", path: "/calendar" },
    { name: "Reports", path: "/reports" },
  ];

  const handleSearch = () => {
    const page = pages.find(
      (p) => p.name.toLowerCase() === searchTerm.toLowerCase()
    );
    if (page) {
      navigate(page.path);
      setSearchTerm("");
      setMobileSearchOpen(false);
    } else {
      alert("Page not found!");
    }
  };

  return (
    <div className={`navbar ${collapsed ? "collapsed" : ""}`}>
      {/* Search bar */}
      <div className={`search-bar ${mobileSearchOpen ? "open" : ""}`}>
        <FaSearch
          className="search-icon"
          onClick={() =>
            mobileSearchOpen ? handleSearch() : setMobileSearchOpen(true)
          }
        />
        <input
          type="text"
          placeholder="Search page..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
      </div>

      {/* Right side icons */}
      <div className="navbar-right">
        <FaBell className="icon bell-icon" />
        <div className="user-dropdown-wrapper">
          <FaUserCircle className="icon user-icon" onClick={toggleDropdown} />
          {dropdownOpen && (
            <div className="dropdown-menu slide-fade">
              <div>Profile</div>
              <div>Settings</div>
              <div>Logout</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
