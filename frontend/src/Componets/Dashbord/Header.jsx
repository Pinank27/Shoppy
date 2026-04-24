import React from 'react';
import './Header.css';

const Header = ({ toggleSidebar }) => {
  return (
    <header className="dashboard-header">
      <button className="sidebar-toggle" onClick={toggleSidebar}>
        ☰
      </button>
    </header>
  );
};

export default Header;
