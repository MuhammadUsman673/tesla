import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';
import t12 from '../../assets/t12.avif';
import t122 from '../../assets/t122.avif';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const slides = [
    { id: 1, image: t12, alt: 'Tesla Model 3 - Slide 1' },
    { id: 2, image: t122, alt: 'Tesla Model 3 - Slide 2' },
  ];

  const handleOrderNow = () => navigate('/order');
  const handleLearnMore = () => alert('Learn more about Model 3 features and specifications');

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const goToSlide = (index) => setCurrentSlide(index);

  return (
    <div className="hero">
      <div className="hero-content">
        <h1 className="hero-title">Model 3</h1>
        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={handleOrderNow}>Order Now</button>
          <button className="btn btn-secondary" onClick={handleLearnMore}>Learn More</button>
        </div>
      </div>

      <div className="hero-slider">
        <div
          className="slider-wrapper"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide) => (
            <div key={slide.id} className="slide">
              <img src={slide.image} alt={slide.alt} />
            </div>
          ))}
        </div>

        <button className="slider-btn slider-btn-prev" onClick={prevSlide}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 18L9 12L15 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button className="slider-btn slider-btn-next" onClick={nextSlide}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 18L15 12L9 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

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
      </div>
    </div>
  );
};

export default Hero;
  