import React from "react";
import { Link } from "react-router-dom";
import "./Header.css"; 

function Header() {
  return (
    <header className="header bg-dark text-white py-3">
      <nav className="container d-flex justify-content-between">
        <h2 className="m-0">John Doe</h2>
        <ul className="nav-links list-unstyled d-flex mb-0">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/portfolio">Portfolio</Link></li>
          <li><Link to="/contact">Me contacter</Link></li>
          <li><Link to="/mentions-legales">Mentions légales</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;