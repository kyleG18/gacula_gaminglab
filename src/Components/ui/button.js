import React from 'react';
import './button.css';

const Button = ({ text, onClick, variant = 'primary', type = 'button' }) => {
  return (
    <button 
      type={type} 
      className={`quantum-btn ${variant}`} 
      onClick={onClick}
    >
      <span className="btn-text">{text}</span>
      <div className="btn-glow"></div>
    </button>
  );
};

export default Button;