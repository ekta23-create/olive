import React from 'react';

const OliveLogo = () => (
  <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="navbar__logo-icon">
    {/* Olive body */}
    <ellipse cx="18" cy="22" rx="10" ry="12" fill="#8CB43A" />
    {/* Olive face – eyes */}
    <circle cx="14.5" cy="21" r="1.6" fill="#1A2C17" />
    <circle cx="21.5" cy="21" r="1.6" fill="#1A2C17" />
    {/* shine in eyes */}
    <circle cx="15.1" cy="20.4" r="0.5" fill="white" />
    <circle cx="22.1" cy="20.4" r="0.5" fill="white" />
    {/* Smile */}
    <path d="M14.5 24.5 Q18 27.5 21.5 24.5" stroke="#1A2C17" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    {/* Stem */}
    <path d="M18 10 Q20 6 24 4" stroke="#5A8B28" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    {/* Leaf */}
    <path d="M20 8 Q25 5 27 8 Q24 12 20 8Z" fill="#6DAB2E" />
    {/* Cheeks */}
    <ellipse cx="13" cy="23.5" rx="2" ry="1.2" fill="#FF9966" opacity="0.3" />
    <ellipse cx="23" cy="23.5" rx="2" ry="1.2" fill="#FF9966" opacity="0.3" />
  </svg>
);

const ChevronDown = () => (
  <svg className="navbar__nav-chevron" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowRight = ({ size = 14, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 7H13M8 2L13 7L8 12" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container navbar__inner">
        {/* Logo */}
        <a href="/" className="navbar__logo" id="nav-logo">
          <OliveLogo />
          olive
        </a>

        {/* Center Nav */}
        <ul className="navbar__nav" id="main-nav">
          <li className="navbar__nav-item">
            <button id="nav-solutions">Solutions <ChevronDown /></button>
          </li>
          <li className="navbar__nav-item">
            <a href="#features" id="nav-features">Features</a>
          </li>
          <li className="navbar__nav-item">
            <a href="#pricing" id="nav-pricing">Pricing</a>
          </li>
          <li className="navbar__nav-item">
            <button id="nav-blog">Blog <ChevronDown /></button>
          </li>
          <li className="navbar__nav-item">
            <a href="#restaurants" id="nav-restaurants">Restaurants</a>
          </li>
          <li className="navbar__nav-item">
            <button id="nav-food">Food <ChevronDown /></button>
          </li>
        </ul>

        {/* Actions */}
        <div className="navbar__actions">
          <a href="#signin" className="navbar__signin" id="nav-signin">Sign in</a>
          <a href="#get-olive" className="btn-primary" id="nav-get-olive">
            Get Olive <span className="btn-arrow">→</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
