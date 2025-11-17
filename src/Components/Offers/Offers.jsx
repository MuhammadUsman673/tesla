import React from 'react';
import './Offers.css';
import tesla2 from '../../assets/tesla2.avif';
import tesla from '../../assets/tesla.avif';

const Offers = () => {
  return (
    <section className="offers-section">
      <div className="offers-container">
        {/* Left Container - Current Offers with integrated image */}
        <div className="offer-container combined-card">
          <div className="text-content">
            <h2 className="offer-title">Current Offers</h2>
            <p className="offer-description">Limited inventory.<br />Take delivery today.</p>
            <button className="offer-button">Learn More</button>
          </div>
          <div className="image-content">
            <img src={tesla2} alt="Tesla Fleet" />
          </div>
        </div>

        {/* Right Container - Shareholder Meeting with integrated image */}
        <div className="offer-container combined-card">
          <div className="text-content">
            <h2 className="offer-title">Annual Shareholder<br />Meeting</h2>
            <p className="offer-description">The future of Tesla is in your hands.<br />Learn why your vote matters.</p>
            <button className="offer-button">Learn More</button>
          </div>
          <div className="image-content">
            <img src={tesla} alt="Tesla Sunset" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Offers;