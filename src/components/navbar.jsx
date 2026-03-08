import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">AWESOME APP</div>
      <ul className="nav-links">
        <li><a href="#">HOME</a></li>
        <li><a href="#">FEATURES</a></li>
        <li><a href="#">PRICING</a></li>
        <li><button className="download-btn">DOWNLOAD NOW</button></li>
      </ul>
    </nav>
  );
};

export default Navbar;