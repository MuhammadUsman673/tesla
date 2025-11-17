import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      {/* Top Navigation Menu - Not Fixed */}
      <nav className="top-nav">
        <a href="#">Tesla © 2025</a>
        <a href="#">Privacy & Legal</a>
        <a href="#">Vehicle Recalls</a>
        <a href="#">Contact</a>
        <a href="#">News</a>
        <a href="#">Get Updates</a>
        <a href="#">Locations</a>
        <a href="#">Learn</a>
      </nav>

      {/* Fixed Action Buttons at Bottom */}
      <div className="action-section">
        <div className="action-container">
          <button className="action-box">
            <div className="icon-wrapper chat-icon-wrapper">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
              </svg>
            </div>
            <div className="action-content">
              <span className="action-title">Ask a Question</span>
              <span className="action-subtitle">"Compare Model 3 and Model Y"</span>
            </div>
            <div className="arrow-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#c8c8c8">
                <path d="M7 14l5-5 5 5H7z"/>
              </svg>
            </div>
          </button>

          <button className="action-box">
            <div className="icon-wrapper steering-icon-wrapper">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#3e6ae1">
                <circle cx="12" cy="12" r="11" stroke="#3e6ae1" strokeWidth="1.5" fill="none"/>
                <circle cx="12" cy="12" r="3" fill="#3e6ae1"/>
                <line x1="12" y1="1" x2="12" y2="5" stroke="#3e6ae1" strokeWidth="1.5"/>
                <line x1="12" y1="19" x2="12" y2="23" stroke="#3e6ae1" strokeWidth="1.5"/>
                <line x1="1" y1="12" x2="5" y2="12" stroke="#3e6ae1" strokeWidth="1.5"/>
                <line x1="19" y1="12" x2="23" y2="12" stroke="#3e6ae1" strokeWidth="1.5"/>
              </svg>
            </div>
            <div className="action-content">
              <span className="action-title">Schedule a Drive Today</span>
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;