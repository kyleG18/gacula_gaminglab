// src/Components/ui/card.js
import React from 'react';
import Button from './button.js';
import './card.css';

const Card = ({ title, price, category, image, rating = 5 }) => {
  return (
    <div className="ui-card">
      <div className="card-image-area">
        {/* If image exists, render it; otherwise, show the wireframe X */}
        {image ? (
          <img src={image} alt={title} className="product-image" />
        ) : (
          <div className="image-x-diag"></div>
        )}
        <div className="card-badge">{category}</div>
      </div>

      <div className="card-info">
        <div className="card-header">
          <h3 className="card-title">{title}</h3>
          <span className="card-wishlist">♡</span>
        </div>
        
        <div className="card-meta">
          <div className="card-rating">
            {"★".repeat(rating)}{"☆".repeat(5 - rating)}
          </div>
          <p className="card-price">${price}</p>
        </div>

        <div className="card-action">
          <Button text="Add to Deck" variant="outline" />
        </div>
      </div>
    </div>
  );
};

export default Card;