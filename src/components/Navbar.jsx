import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Briefcase } from 'lucide-react';
import Button from './Button';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isDashboard = location.pathname.includes('/client') ||
    location.pathname.includes('/freelancer') ||
    location.pathname.includes('/admin');

  if (isDashboard) return null; // Dashboards usually have their own sidebar/header

  return (
    <nav className="navbar glass">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <Briefcase className="logo-icon" size={28} />
          <span>Pailawork</span>
        </Link>

        {/* Desktop Menu */}
        <div className="navbar-links desktop">
          <Link to="/find-work" className="nav-link">Find Work</Link>
          <Link to="/find-talent" className="nav-link">Find Talent</Link>
          <Link to="/why-pailawork" className="nav-link">Why Pailawork</Link>
          <Link to="/enterprise" className="nav-link">Enterprise</Link>
        </div>

        <div className="navbar-actions desktop">
          <Link to="/login" className="nav-link">Log In</Link>
          <Link to="/signup">
            <Button size="sm">Sign Up</Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="mobile-menu glass">
            <Link to="/find-work" className="nav-link" onClick={() => setIsOpen(false)}>Find Work</Link>
            <Link to="/find-talent" className="nav-link" onClick={() => setIsOpen(false)}>Find Talent</Link>
            <Link to="/login" className="nav-link" onClick={() => setIsOpen(false)}>Log In</Link>
            <Link to="/signup" onClick={() => setIsOpen(false)}>
              <Button size="sm" className="w-full">Sign Up</Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
