import React from 'react';
import './Map.css';

const Map = () => {
  return (
    <section className="map-section">
      <div className="map-container">
        {/* Map Image/Iframe */}
        <div className="map-wrapper">
          <iframe
            src="https://www.google.com/maps/d/embed?mid=1p9MdMGN24XWq5qUNZ4vXzLfvpJs&hl=en"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="Tesla Charging Network Map"
          ></iframe>
          
          {/* Find Me Button */}
          <button className="find-me-btn">
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 16 16" 
              fill="currentColor"
            >
              <path d="M8 0a8 8 0 100 16A8 8 0 008 0zm0 14a6 6 0 110-12 6 6 0 010 12z"/>
              <circle cx="8" cy="8" r="3"/>
            </svg>
            Find Me
          </button>
        </div>

        {/* Content Below Map */}
        <div className="map-content">
          <div className="map-info">
            <h2 className="map-title">Find Your Charge</h2>
            <p className="map-description">
              View the network of Tesla Superchargers and Destination Chargers available near you.
            </p>
            <div className="map-buttons">
              <button className="btn-primary">View Network</button>
              <button className="btn-secondary">Learn More</button>
            </div>
          </div>

          <div className="map-stats">
            <div className="stat-item">
              <div className="stat-number">
                33,841
                <span className="stat-icon red-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <circle cx="10" cy="10" r="8"/>
                  </svg>
                </span>
              </div>
              <p className="stat-label">Superchargers</p>
            </div>

            <div className="stat-item">
              <div className="stat-number">
                10,445
                <span className="stat-icon gray-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <circle cx="10" cy="10" r="8"/>
                  </svg>
                </span>
              </div>
              <p className="stat-label">Destination Chargers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Map;