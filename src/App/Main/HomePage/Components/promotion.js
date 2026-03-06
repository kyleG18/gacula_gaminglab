import React, { useState, useEffect } from 'react';
import Button from '../../../../Components/ui/button.js';
import './promotion.css';

const Promotion = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00'
  });

  useEffect(() => {
    // Target date: 48 hours from now
    const targetDate = new Date().getTime() + (48 * 60 * 60 * 1000);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(timer);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)).toString().padStart(2, '0'),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0'),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0'),
          seconds: Math.floor((distance % (1000 * 60)) / 1000).toString().padStart(2, '0')
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="lab-promotion">
      <div className="promo-container">
        <div className="promo-content">
          <div className="promo-badge">
            <span className="pulse-dot"></span>
            Limited Protocol: Deal of the Week
          </div>
          <h2 className="promo-headline">G-Series Haptic Headset</h2>
          <p className="promo-description">
            Experience 360-degree spatial awareness. Current encryption 
            allows for a 30% credit reduction for the next 48 hours.
          </p>
          
          <div className="promo-countdown">
            <div className="time-block">{timeLeft.days}<span className="label">D</span></div>
            <div className="time-block">{timeLeft.hours}<span className="label">H</span></div>
            <div className="time-block">{timeLeft.minutes}<span className="label">M</span></div>
            <div className="time-block seconds-accent">{timeLeft.seconds}<span className="label">S</span></div>
          </div>

          <Button text="Claim Offer" variant="primary" />
        </div>

        <div className="promo-visual">
          <div className="visual-frame">
            <img 
              src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=800" 
              alt="G-Series Haptic Headset" 
              className="headset-photo" 
            />
            <div className="visual-overlay"></div>
            <div className="model-tag">MODEL: H-01</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Promotion;