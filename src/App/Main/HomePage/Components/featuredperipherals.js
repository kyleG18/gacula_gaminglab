import React, { useState, useEffect } from 'react';
import Card from '../../../../Components/ui/card.js';
import './featuredperipherals.css';

const FeaturedPeripherals = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [visible, setVisible] = useState(false);

  // Trigger animation sequence whenever the filter changes
  useEffect(() => {
    setVisible(false);
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, [activeFilter]);

  const peripheralData = [
    { id: 1, name: "G-Alpha Pro Mouse", price: "129.00", cat: "Mice", img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=500" },
    { id: 2, name: "Quantum-75 Keyboard", price: "189.00", cat: "Keyboards", img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=500" },
    { id: 3, name: "Pulse-Audio Headset", price: "159.00", cat: "Audio", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500" },
    { id: 4, name: "Ion-Trace Mousepad", price: "45.00", cat: "Surfaces", img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=500" },
    { id: 5, name: "G-Beta Wireless", price: "149.00", cat: "Mice", img: "https://images.unsplash.com/photo-1613141411244-0e4ac259d217?q=80&w=500" },
    { id: 6, name: "Nucleus TKL", price: "169.00", cat: "Keyboards", img: "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=500" },
    { id: 7, name: "Sonic-Gate Buds", price: "99.00", cat: "Audio", img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=500" },
    { id: 8, name: "Void-Black Deskmat", price: "55.00", cat: "Surfaces", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoiEQv8v4Yac87ZuvArUQnVO-Kt34AnrVgWQ&s" },
  ];

  const filteredUnits = activeFilter === "All" 
    ? peripheralData 
    : peripheralData.filter(item => item.cat === activeFilter);

  const categories = ["All", "Mice", "Keyboards", "Audio", "Surfaces"];

  return (
    <section className="featured-peripherals lab-section">
      <div className="section-header">
        <div className="lab-title-container">
          <span className="lab-id-tag">PROTOCOL-INV // 042</span>
          <h2 className="section-title">LABORATORY INVENTORY</h2>
          <div className="title-glow-line"></div>
        </div>

        <div className="filter-bar">
          {categories.map((cat) => (
            <button 
              key={cat}
              className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              <span className="btn-glitch-text">{cat === "All" ? "ALL UNITS" : cat.toUpperCase()}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={`peripherals-grid ${visible ? 'is-visible' : ''}`}>
        {filteredUnits.map((item, index) => (
          <div 
            className="staggered-card" 
            style={{ transitionDelay: `${index * 60}ms` }}
            key={item.id}
          >
            <Card 
              title={item.name}
              price={item.price}
              category={item.cat}
              image={item.img}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedPeripherals;