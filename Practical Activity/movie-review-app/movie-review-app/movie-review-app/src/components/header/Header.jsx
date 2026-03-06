import React from 'react';
import './Header.css';

export default function Header() {
  return (
    <nav className="navbar">
      <div className="nav-left">Movie Review App</div>
      <ul className="nav-right">
        <li>Most Watched</li>
        <li>Highly Rated</li>
      </ul>
    </nav>
  );
}
