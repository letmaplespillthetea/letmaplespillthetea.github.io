import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="navbar-left">
        <Link to="/" className="navbar-brand">/ᐠ - ˕ -マ maple</Link>
      </div>

      <div className="navbar-links">
        <Link to="/project">Projects</Link>
        <Link to="/materials">Materials</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </div>
  );
};

export default Navbar;
