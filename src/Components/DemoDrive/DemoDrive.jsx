import React from 'react';
import './DemoDrive.css';
import ttttt from '../../assets/ttttt.avif';

const DemoDrive = () => {
  return (
    <section className="demodrive-section">
      <div className="demodrive-container">
        {/* Left Side - Video Container */}
        <div className="video-container">
          <video 
            className="demo-video" 
            autoPlay 
            muted 
            loop
            poster={ttttt}
          >
            <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
            <source src="https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.ogv" type="video/ogv" />
            Your browser does not support the video tag.
          </video>
          <div className="video-content">
            <div className="demodrive-badge">Full Self-Driving (Supervised)</div>
            <div className="button-group">
              <button className="demodrive-button">Learn More</button>
              <button className="demodrive-button secondary">Order Now</button>
            </div>
          </div>
        </div>

        {/* Right Side - Image Container with Text Overlay */}
        <div className="image-container">
          <img src={ttttt} alt="Tesla Features" className="feature-image" />
          <div className="image-overlay">
            <h1 className="features-title">Features That Come</h1>
            <h2 className="features-subtitle">Standard</h2>
            <button className="discover-button">Discover</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoDrive;