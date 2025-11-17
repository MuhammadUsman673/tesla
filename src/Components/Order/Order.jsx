import React, { useState } from 'react';
import './Order.css';

// Import car images
import nn1 from '../../assets/nn1.jfif';
import nn2 from '../../assets/nn2.jfif';
import nn3 from '../../assets/nn3.jfif';
import nn4 from '../../assets/nn4.jfif';
import nn5 from '../../assets/nn5.jfif';

// Import detail images
import n1 from '../../assets/n1.avif';
import n2 from '../../assets/n2.avif';
import n3 from '../../assets/n3.avif';
import n4 from '../../assets/n4.avif';
import n5 from '../../assets/n5.avif';
import n6 from '../../assets/n6.avif';
import n7 from '../../assets/n7.avif';

const Order = () => {
  const [currentCarImage, setCurrentCarImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedWheel, setSelectedWheel] = useState(0);
  const [selectedInterior, setSelectedInterior] = useState(0);
  const [paymentTab, setPaymentTab] = useState('finance');
  const [showPricingDetails, setShowPricingDetails] = useState(false);

  const carImages = [nn1, nn2, nn3, nn4, nn5];
  
  const colors = [
    { name: 'Stealth Grey', color: '#3d3d3d' },
    { name: 'Pearl White', color: '#f4f4f4' },
    { name: 'Solid Black', color: '#000000' }
  ];

  const wheels = [
    { name: '18" Prismata', range: '321mi' },
    { name: '19" Sport', range: '308mi' }
  ];

  const interiors = [
    { name: 'All Black Interior', color: '#000000' }
  ];

  const pricingOptions = [
    { name: 'Standard', type: 'Rear-Wheel Drive', price: 573 },
    { name: 'Premium', type: 'Rear-Wheel Drive', price: 735 },
    { name: 'Premium', type: 'All-Wheel Drive', price: 825 },
    { name: 'Performance', type: 'All-Wheel Drive', price: 960 }
  ];

  const nextImage = () => {
    setCurrentCarImage((prev) => (prev + 1) % carImages.length);
  };

  const prevImage = () => {
    setCurrentCarImage((prev) => (prev - 1 + carImages.length) % carImages.length);
  };

  return (
    <div className="order-page">
      {/* Fixed Left Side - Car Image */}
      <div className="car-display">
        <img 
          src={carImages[currentCarImage]} 
          alt="Tesla Model 3" 
          className="car-image"
        />
        
        {/* Navigation Arrows */}
        <button className="car-arrow car-arrow-left" onClick={prevImage}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button className="car-arrow car-arrow-right" onClick={nextImage}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Scrollable Right Side - Details */}
      <div className="order-details">
        <div className="details-content">
          
          {/* Header Section */}
          <div className="order-header">
            <div className="region-selector">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 0C6.134 0 3 3.134 3 7c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/>
              </svg>
              <span>US</span>
            </div>
          </div>

          {/* Model Title */}
          <h1 className="model-title">Model 3</h1>

          {/* Specs */}
          <div className="specs-grid">
            <div className="spec-item">
              <div className="spec-value">321<span className="spec-unit">mi</span></div>
              <div className="spec-label">Range (EPA est.)</div>
            </div>
            <div className="spec-item">
              <div className="spec-value">125<span className="spec-unit">mph</span></div>
              <div className="spec-label">Top Speed</div>
            </div>
            <div className="spec-item">
              <div className="spec-value">5.8<span className="spec-unit">sec</span></div>
              <div className="spec-label">0-60 mph</div>
            </div>
          </div>

          {/* Payment Tabs */}
          <div className="payment-tabs">
            <button 
              className={`payment-tab ${paymentTab === 'cash' ? 'active' : ''}`}
              onClick={() => setPaymentTab('cash')}
            >
              Cash
            </button>
            <button 
              className={`payment-tab ${paymentTab === 'lease' ? 'active' : ''}`}
              onClick={() => setPaymentTab('lease')}
            >
              Lease
            </button>
            <button 
              className={`payment-tab ${paymentTab === 'finance' ? 'active' : ''}`}
              onClick={() => setPaymentTab('finance')}
            >
              Finance
            </button>
          </div>

          {/* Pricing Options */}
          <div className="pricing-options">
            {pricingOptions.map((option, index) => (
              <div key={index} className="pricing-card">
                <div className="pricing-info">
                  <div className="pricing-name">{option.name}</div>
                  <div className="pricing-type">{option.type}</div>
                </div>
                <div className="pricing-value">${option.price} <span>/mo</span></div>
              </div>
            ))}
          </div>

          {/* Est. Financing */}
          <div className="financing-footer">
            <div className="financing-price">
              <span className="price-large">${pricingOptions[0].price} /mo</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
            <div className="financing-label">Est. Financing</div>
          </div>

          <button className="order-now-btn">Order Now</button>

          {/* View & Compare Features */}
          <button className="compare-btn">
            <span>View & Compare Features</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <path d="M7 4l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
          </button>

          {/* Financing Info */}
          <div className="financing-info">
            <p className="financing-details">5.14% APR, $3,000 down, 72 mo <a href="#">Edit Financing</a></p>
            <button className="prequalify-btn">Get Prequalified</button>
            <p className="savings-info">Up to <a href="#">$6,000 potential savings</a> after delivery available</p>
          </div>

          {/* Color Selection */}
          <section className="config-section">
            <div className="section-badge">Included</div>
            <h2 className="section-title">{colors[selectedColor].name}</h2>
            <div className="option-selector">
              {colors.map((color, index) => (
                <button
                  key={index}
                  className={`option-circle ${selectedColor === index ? 'active' : ''}`}
                  onClick={() => setSelectedColor(index)}
                  style={{ backgroundColor: color.color }}
                  aria-label={color.name}
                />
              ))}
            </div>
          </section>

          {/* Wheel Selection */}
          <section className="config-section">
            <div className="section-badge">Included</div>
            <h2 className="section-title">{wheels[selectedWheel].name}</h2>
            <div className="option-selector">
              {wheels.map((wheel, index) => (
                <button
                  key={index}
                  className={`option-circle wheel-option ${selectedWheel === index ? 'active' : ''}`}
                  onClick={() => setSelectedWheel(index)}
                >
                  <svg width="60" height="60" viewBox="0 0 60 60">
                    <circle cx="30" cy="30" r="28" stroke="currentColor" strokeWidth="2" fill="none"/>
                    <circle cx="30" cy="30" r="15" fill="currentColor"/>
                  </svg>
                </button>
              ))}
            </div>
            <div className="option-details">
              <p>All-Season Tires</p>
              <p>Range (EPA est.): {wheels[selectedWheel].range}</p>
            </div>
          </section>

          {/* Interior Selection */}
          <section className="config-section">
            <div className="section-badge">Included</div>
            <h2 className="section-title">All Black Interior</h2>
            <div className="option-selector">
              {interiors.map((interior, index) => (
                <button
                  key={index}
                  className={`option-circle ${selectedInterior === index ? 'active' : ''}`}
                  onClick={() => setSelectedInterior(index)}
                  style={{ backgroundColor: interior.color }}
                  aria-label={interior.name}
                />
              ))}
            </div>
            <p className="option-subtext">Textile decor</p>
          </section>

          {/* Safety */}
          <section className="info-section">
            <h3 className="info-title">Safety</h3>
            <p className="info-subtitle">Engineered to be the safest in the world</p>
            
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
                  <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2" fill="none"/>
                  <circle cx="20" cy="20" r="12" fill="currentColor"/>
                </svg>
              </div>
              <div className="feature-text">
                <strong>360-Degree Visibility</strong>
                <p>Onboard cameras detect nearby objects, pedestrians and vehicles</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
                  <path d="M20 5L25 15L35 15L27 22L30 32L20 26L10 32L13 22L5 15L15 15Z"/>
                </svg>
              </div>
              <div className="feature-text">
                <strong>Active Safety</strong>
                <p>Automatic Emergency Braking, Lane Assist, Forward and Blind-Spot Collision Warning</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
                  <path d="M10 20h20M20 10v20" stroke="currentColor" strokeWidth="3"/>
                </svg>
              </div>
              <div className="feature-text">
                <strong>Passive Safety</strong>
                <p>A rigid body, fortified battery pack and large crumple zones for greater impact protection</p>
              </div>
            </div>

            <button className="learn-more-btn">Learn More</button>
          </section>

          {/* Full Self-Driving */}
          <section className="addon-section">
            <h3 className="addon-title">Full Self-Driving (Supervised)</h3>
            <p className="addon-subtitle">Your car will be able to drive itself almost anywhere with minimal driver intervention</p>
            
            <div className="addon-option">
              <span>Full Self-Driving (Supervised)</span>
              <span className="addon-price">$8,000</span>
            </div>

            <p className="addon-description">
              Currently enabled features require active driver supervision and do not make the vehicle autonomous. The activation and use of these features are dependent on development and regulatory approval, which may take longer in some jurisdictions.
            </p>
          </section>

          {/* Charging */}
          <section className="info-section">
            <h3 className="info-title">Charging</h3>
            <p className="info-subtitle">Every Tesla includes access to the largest global Supercharging network</p>
            
            <div className="charging-card">
              <img src={n4} alt="Home Charger" className="charging-img" />
              <div className="charging-details">
                <div className="charging-price">$450</div>
                <div className="charging-name">Home Charger</div>
                <p className="charging-desc">Up to 44 mi range /hr, install required</p>
              </div>
            </div>

            <div className="charging-card">
              <img src={n5} alt="Mobile Charger" className="charging-img" />
              <div className="charging-details">
                <div className="charging-price">$300</div>
                <div className="charging-name">Mobile Charger</div>
                <p className="charging-desc">Up to 30 mi range /hr, plug into any outlet</p>
              </div>
            </div>

            <button className="learn-more-btn">Learn More</button>
          </section>

          {/* Accessories */}
          <section className="accessories-section">
            <h3 className="section-title">Accessories</h3>
            
            <div className="accessory-list">
              <label className="accessory-item">
                <input type="checkbox" />
                <span>Center Console Trays</span>
                <span className="accessory-price">$35</span>
              </label>
              <label className="accessory-item">
                <input type="checkbox" />
                <span>Projection Lights</span>
                <span className="accessory-price">$65</span>
              </label>
              <label className="accessory-item">
                <input type="checkbox" />
                <span>Air Compressor + Tire Repair Kit 3.0</span>
                <span className="accessory-price">$110</span>
              </label>
              <label className="accessory-item">
                <input type="checkbox" />
                <span>All-Weather Interior Liners</span>
                <span className="accessory-price">$225</span>
              </label>
              <label className="accessory-item">
                <input type="checkbox" />
                <span>Roof Rack</span>
                <span className="accessory-price">$400</span>
              </label>
            </div>

            <button className="learn-more-btn">Learn More</button>
          </section>

          {/* Delivery ZIP */}
          <section className="delivery-section">
            <h3 className="section-title">Enter Delivery ZIP</h3>
            <input 
              type="text" 
              placeholder="Enter Delivery ZIP" 
              className="zip-input"
            />
            <button 
              className="toggle-details-btn"
              onClick={() => setShowPricingDetails(!showPricingDetails)}
            >
              Show Pricing Details
              <svg width="16" height="16" viewBox="0 0 16 16">
                <path d={showPricingDetails ? "M4 10l4-4 4 4" : "M4 6l4 4 4-4"} fill="currentColor"/>
              </svg>
            </button>
          </section>

          {/* Final Pricing */}
          <div className="final-pricing">
            <div className="price-line">
              <span className="price-label">Est. Payment</span>
              <span className="price-amount">$573/mo</span>
            </div>
            <p className="price-note">5.14% APR, $3,000 down, 72 mo</p>
            <a href="#" className="edit-link">Edit Financing</a>

            <div className="price-line total-line">
              <span className="price-label">Due Today</span>
              <span className="price-amount">$250</span>
            </div>
            <p className="price-note">Non-refundable Order Fee</p>

            <button className="final-order-btn">Order with Card</button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Order;