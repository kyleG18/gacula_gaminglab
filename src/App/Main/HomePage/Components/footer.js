import React from 'react';
import './footer.css';

const Footer = () => {
  return (
    <footer className="lab-footer">
      <div className="footer-main">
        {/* Brand Column */}
        <div className="footer-col brand-col">
          <h2 className="footer-logo">GACULA <span className="cyan-text">LABS</span></h2>
          <p className="footer-bio">Engineering high-performance gaming peripherals with quantum precision.</p>
          <div className="social-links">
            <span className="social-icon">𝕏</span>
            <span className="social-icon">📸</span>
            <span className="social-icon">📺</span>
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="footer-col">
          <h4 className="col-title">The Lab</h4>
          <ul>
            <li><a href="#mice">Mice Units</a></li>
            <li><a href="#keyboards">Keyboards</a></li>
            <li><a href="#audio">Audio Gear</a></li>
            <li><a href="#setup">Research Blog</a></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="footer-col">
          <h4 className="col-title">Support</h4>
          <ul>
            <li><a href="#shipping">Deployment</a></li>
            <li><a href="#returns">Returns</a></li>
            <li><a href="#warranty">Warranty</a></li>
            <li><a href="#contact">Contact HQ</a></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="footer-col newsletter-col">
          <h4 className="col-title">Newsletter</h4>
          <p>Join the experimental branch for early drops.</p>
          <div className="subscribe-box">
            <input type="email" placeholder="Enter Email" className="footer-input" />
            <button className="footer-submit-btn">→</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Gacula Gaming Labs. Owned by Kyle Andre Gacula. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;