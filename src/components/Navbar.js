import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import { useAuth } from "../hooks/useAuth";

const Dropdown = ({ label, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div
      className="dropdown"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <Link to="#" className="dropdown-toggle" onClick={toggleDropdown}>
        {label}
      </Link>
      {isOpen && <div className="dropdown-menu">{children}</div>}
    </div>
  );
};

const Navbar = ({ onLogout, navigateToLogin }) => {
  const { isAuthenticated } = useAuth();
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/dashboard">Dashboard</Link>
        <Link>Prices with Charts</Link>
        <Link>Symbol Search</Link>
        {!!isAuthenticated &&
          <Dropdown label="Trade">
            <Link to="/start-grid">Long Bot</Link>
            <Link to="/start-short-grid">Short Bot</Link>
          </Dropdown>
        }

        {isAuthenticated && <Link to="/active-bot">Active</Link>}
        {/* <Link to="/history">History</Link> */}
      </div>
      {isAuthenticated ? (
        <div className="navbar-right navbar-logged-in-right">
          <div>Profile</div>
          <button onClick={onLogout}>Logout</button>
        </div>
      ) : (
        <div className="navbar-right">
          <button onClick={navigateToLogin}>Login</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
