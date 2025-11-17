import React, { useState } from 'react';
import p1 from '../../assets/p1.avif';
import p2 from '../../assets/p2.avif';
import p3 from '../../assets/p3.avif';
import p4 from '../../assets/p4.avif';
import './EnergyProducts.css';

const EnergyProducts = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { image: p1, title: 'Solar Panels', description: 'Use Solar Energy to Power Your Home and Charge Your Tesla' },
    { image: p2, title: 'Powerwall', description: 'Keep Your Lights On During Outages' },
    { image: p3, title: 'Solar Roof', description: 'Transform Your Roof Into a Solar Generator' },
    { image: p4, title: 'Megapack', description: 'Utility-Scale Energy Storage' },
  ];

  const goToSlide = (index) => setCurrentSlide(index);

  // Peek logic - first slide left-aligned, last slide right-aligned (mirrored behavior)
  const getTransform = () => {
    const total = slides.length - 1;
    const peek = 20; // in pixels, same as your CSS gap/peek

    if (currentSlide === 0) {
      // first slide: aligned to left, shows peek of next slide on right
      return `translateX(0)`;
    } else if (currentSlide === total) {
      // last slide: aligned to right edge, previous slide peeks on left
      return `translateX(calc(-${total * 80}% - ${total * peek}px + 20%))`;
    } else {
      // middle slides: centered with equal peeks on both sides
      return `translateX(calc(-${currentSlide * 80}% - ${currentSlide * peek}px + 10%))`;
    }
  };

  return (
    <section className="energy-products-section">
      <div className="products-container">
        <div
          className="products-slider"
          style={{ transform: getTransform() }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="product-slide">
              <img src={slide.image} alt={slide.title} />
              <div className="product-content">
                <h2 className="product-title">{slide.title}</h2>
                <p className="product-description">{slide.description}</p>
                <div className="product-buttons">
                  <button className="product-btn primary">Order Now</button>
                  <button className="product-btn secondary">Learn More</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Dots outside the slider */}
      <div className="slider-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`dot ${currentSlide === index ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default EnergyProducts;