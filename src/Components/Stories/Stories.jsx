import React, { useState } from 'react';
import './Stories.css';
import S1 from '../../assets/S1.avif';
import S2 from '../../assets/S2.avif';
import S3 from '../../assets/S3.avif';
import S4 from '../../assets/S4.avif';
import S5 from '../../assets/S5.avif';

const Stories = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const stories = [
    {
      id: 1,
      image: S1,
      category: 'Utility Truck',
      title: 'Cybertruck',
      subtitle: 'Lease From $699/mo',
      description: 'Prices Increase in November',
      buttons: ['Order Now', 'Learn More']
    },
    {
      id: 2,
      image: S2,
      category: 'Luxury SUV',
      title: 'Model X',
      subtitle: '3.99% APR Available',
      description: '',
      buttons: ['Order Now', 'Learn More']
    },
    {
      id: 3,
      image: S3,
      category: 'Performance Sedan',
      title: 'Model S',
      subtitle: '3.99% APR Available',
      description: '',
      buttons: ['Order Now', 'Learn More']
    },
    {
      id: 4,
      image: S4,
      category: 'Compact SUV',
      title: 'Model Y',
      subtitle: 'Lease From $399/mo',
      description: '',
      buttons: ['Order Now', 'Learn More']
    },
    {
      id: 5,
      image: S5,
      category: 'Best Seller',
      title: 'Model 3',
      subtitle: '3.99% APR Available',
      description: '',
      buttons: ['Order Now', 'Learn More']
    }
  ];

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Updated peek logic - first slide left-aligned, last slide right-aligned (mirrored behavior)
  const getTransform = () => {
    const total = stories.length - 1;
    const peek = 20; // in pixels, same as your CSS gap/peek

    if (currentSlide === 0) {
      // first slide: aligned to left, shows peek of next slide on right
      return `translateX(0)`;
    } else if (currentSlide === total) {
      // last slide: aligned to right edge, previous slide peeks on left
      // Need to shift left enough so the last slide aligns to the right
      return `translateX(calc(-${total * 80}% - ${total * peek}px + 20%))`;
    } else {
      // middle slides: centered with equal peeks on both sides
      return `translateX(calc(-${currentSlide * 80}% - ${currentSlide * peek}px + 10%))`;
    }
  };

  return (
    <section className="stories-section">
      <div className="stories-container">
        <div 
          className="stories-slider" 
          style={{ transform: getTransform() }}
        >
          {stories.map((story, index) => (
            <div 
              key={story.id} 
              className={`story-slide ${index === currentSlide ? 'active' : ''}`}
            >
              <img src={story.image} alt={story.title} />
              <div className="story-content">
                <span className="story-category">{story.category}</span>
                <h2 className="story-title">{story.title}</h2>
                <p className="story-subtitle">{story.subtitle}</p>
                {story.description && (
                  <p className="story-description">{story.description}</p>
                )}
                <div className="story-buttons">
                  <button className="btn-primary">{story.buttons[0]}</button>
                  <button className="btn-secondary">{story.buttons[1]}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots Navigation */}
      <div className="slider-dots">
        {stories.map((_, index) => (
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

export default Stories;