import React from 'react';
import './sidebar.css';

const Sidebar = ({ isOpen, onClose, title, children }) => {
  return (
    <>
      {/* Dark Overlay to focus on the Lab Module */}
      <div 
        className={`sidebar-overlay ${isOpen ? 'active' : ''}`} 
        onClick={onClose}
      ></div>
      
      {/* The Sliding Drawer */}
      <aside className={`sidebar-drawer ${isOpen ? 'active' : ''}`}>
        <div className="sidebar-header">
          <h3 className="sidebar-title">{title}</h3>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        <div className="sidebar-content">
          {children}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;