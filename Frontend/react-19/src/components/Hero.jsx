import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';


const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [animating, setAnimating] = useState(false);
  const navigate = useNavigate();
  
  // Professional imagery and content
  const heroContent = [
    {
      
       image:'/src/assets/haha2.jpg',
      heading: 'Premium Garment Care',
      tagline: 'Experience the Laundry Orbit difference',
      description: 'Where precision technology meets exceptional fabric care for results that exceed expectations.'
    },
    {
      image: '/src/assets/haha3.jpg',
      heading: 'Fast & Reliable Service',
      tagline: 'Your time matters to us',
      description: 'Efficient turnaround with the attention to detail your garments deserve.'
    },
    {
     image: '/src/assets/pic1.jpg',
      heading: 'Eco-Conscious Cleaning',
      tagline: 'Gentle on fabrics, kind to our planet',
      description: 'Advanced cleaning methods that protect both your clothes and the environment.'
    }
  ];

  // Handle navigation to services page
  const navigateToServices = () => {
    navigate('/services');
  };

  // Slide animation control
  useEffect(() => {
    const interval = setInterval(() => {
      if (!animating) {
        changeSlide((currentSlide + 1) % heroContent.length);
      }
    }, 7000);
    
    return () => clearInterval(interval);
  }, [currentSlide, animating]);

  const changeSlide = (index) => {
    setAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setAnimating(false), 1000);
  };

  const nextSlide = () => {
    changeSlide((currentSlide + 1) % heroContent.length);
  };

  const prevSlide = () => {
    changeSlide((currentSlide - 1 + heroContent.length) % heroContent.length);
  };

  return (
    <section className="hero-section">
      {/* Hero Background */}
      {heroContent.map((content, index) => (
        <div
          key={index}
          className={`hero-background ${index === currentSlide ? 'active' : ''}`}
        >
          <div
            className="hero-image"
            style={{ backgroundImage: `url(${content.image})` }}
          />
          <div className="hero-overlay" />
        </div>
      ))}

      
      {/* Main Content */}
      <div className="hero-content">
        <div className="hero-container">
          <div className="hero-category">
          
          </div>
          
          <h1 className="hero-heading">
            {heroContent[currentSlide].heading}
          </h1>
          
          <p className="hero-tagline">
            {heroContent[currentSlide].tagline}
          </p>
          
          <p className="hero-description">
            {heroContent[currentSlide].description}
          </p>
          
          <div className="hero-buttons">
            <button
              onClick={navigateToServices}
              className="primary-button"
            >
              <span className="button-overlay"></span>
              <span className="button-content">
                Book Our Services
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </button>
            
           <button
 
  onClick={() => {
    const section = document.getElementById('laundry-steps');
    if (section) {
      const yOffset = -80; // Adjust this based on your navbar height
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }}
  className="secondary-button"
>
  Our Process
</button>

          </div>
          
          {/* Features Highlight */}
          <div className="hero-features">
            <div className="feature-item">
              <span className="feature-title">Premium Quality</span>
              <span className="feature-subtitle">Expert Care</span>
            </div>
            <div className="feature-divider"></div>
            <div className="feature-item">
              <span className="feature-title">Fast Service</span>
              <span className="feature-subtitle">Quick Turnaround</span>
            </div>
            <div className="feature-divider"></div>
            <div className="feature-item">
             <span className="feature-title">Help Others</span>  
<span className="feature-subtitle">We’ll Collect Donations</span>

            </div>
          </div>
        </div>
      </div>
      
      {/* Navigation Controls */}
      <div className="hero-dots">
        {heroContent.map((_, index) => (
          <button
            key={index}
            onClick={() => changeSlide(index)}
            className={`hero-dot ${index === currentSlide ? 'active' : ''}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      
      {/* Slide Navigation Buttons */}
      <button 
        onClick={prevSlide}
        className="nav-button nav-prev"
        aria-label="Previous slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>
      
      <button 
        onClick={nextSlide}
        className="nav-button nav-next"
        aria-label="Next slide"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18l6-6-6-6"/>
        </svg>
      </button>
    </section>
  );
};

export default Hero;