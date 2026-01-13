import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3 className="footer-title">Pailawork</h3>
            <p className="footer-text">Connecting talent with opportunities globally.</p>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">For Clients</h4>
            <ul className="footer-links">
              <li><a href="#">How to Hire</a></li>
              <li><a href="#">Talent Marketplace</a></li>
              <li><a href="#">Project Catalog</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">For Freelancers</h4>
            <ul className="footer-links">
              <li><a href="#">How to Find Work</a></li>
              <li><a href="#">Direct Contracts</a></li>
              <li><a href="#">Find Freelance Jobs</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Resources</h4>
            <ul className="footer-links">
              <li><a href="#">Help & Support</a></li>
              <li><a href="#">Success Stories</a></li>
              <li><a href="#">Blog</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Pailawork. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
