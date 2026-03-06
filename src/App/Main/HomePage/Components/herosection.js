import React from 'react';
import Button from '../../../../Components/ui/button.js';
import './herosection.css';

const HeroSection = () => {
  return (
    <section className="hero-wrapper">
      {/* The background is now handled entirely in CSS for the 'Window' effect */}
      <div className="hero-inner">
        
        {/* Left Content Area */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            Direct Lab Access
          </div>
          <h1 className="hero-headline">
            PRECISION <br />
            <span className="text-cyan">ENGINEERING</span>
          </h1>
          <p className="hero-description">
            Experience the G-Alpha protocol. 8000Hz polling, optical switches, 
            and a weightless chassis designed for the digital frontier.
          </p>
          <div className="hero-actions">
            <Button text="Initialize Build" variant="primary" />
            <div style={{ marginLeft: '15px', display: 'inline-block' }}>
              <Button text="View Specs" variant="outline" />
            </div>
          </div>
        </div>

        {/* Right Visual Area */}
        <div className="hero-visual">
          <div className="visual-frame">
            <img 
              src="https://images.unsplash.com/photo-1613141411244-0e4ac259d217?q=80&w=800" 
              alt="G-Alpha Neural-Link Mouse"
              className="hero-product-photo"
            />
            <div className="visual-overlay"></div>
            <div className="frame-corner top-left"></div>
            <div className="frame-corner bottom-right"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;