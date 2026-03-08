import React from 'react';
import phoneImg from '../assets/phone.png'; 
const Hero = () => {
  return (
    <div className="hero-container">
      <div className="hero-text">
        <h1>Awesome App <br /> App Landing Template</h1>
        <p>An awesome landing page template to showcase your app features, screenshots, and more.</p>
        <button className="start-btn">START EXPLORING</button>
      </div>
      <div className="hero-image">
        <img src={phoneImg} alt="mobile-mockup" />
      </div>
    </div>
  );
};

export default Hero;