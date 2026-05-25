import React, { useState } from 'react';

const OliveLogo = () => (
  <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" width="28" height="28">
    <ellipse cx="18" cy="22" rx="10" ry="12" fill="#8CB43A" />
    <circle cx="14.5" cy="21" r="1.6" fill="#1A2C17" />
    <circle cx="21.5" cy="21" r="1.6" fill="#1A2C17" />
    <circle cx="15.1" cy="20.4" r="0.5" fill="white" />
    <circle cx="22.1" cy="20.4" r="0.5" fill="white" />
    <path d="M14.5 24.5 Q18 27.5 21.5 24.5" stroke="#1A2C17" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    <path d="M18 10 Q20 6 24 4" stroke="#5A8B28" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    <path d="M20 8 Q25 5 27 8 Q24 12 20 8Z" fill="#6DAB2E" />
  </svg>
);

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setEmail('');
    alert('Thanks for subscribing! 🫒');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          {/* Brand col */}
          <div className="footer__brand">
            <a href="/" className="footer__logo">
              <OliveLogo />
              <span>olive</span>
            </a>
            <p className="footer__tagline">
              The safest way to shop for groceries. Scan smarter. Eat cleaner. Live better.
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
              </a>
              <a href="#" className="footer__social-link" aria-label="TikTok">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.13 8.13 0 004.77 1.52V6.77a4.85 4.85 0 01-1-.08z" /></svg>
              </a>
              <a href="#" className="footer__social-link" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
              </a>
            </div>
          </div>

          {/* Nav cols */}
          <div className="footer__nav-col">
            <div className="footer__nav-title">Product</div>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#how-it-works">How It Works</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#compare">Compare</a></li>
              <li><a href="#download">Download</a></li>
            </ul>
          </div>

          <div className="footer__nav-col">
            <div className="footer__nav-title">More Tools</div>
            <ul>
              <li><a href="#">Explore Foods</a></li>
              <li><a href="#">Allergy Scanner App</a></li>
              <li><a href="#">Gluten Free Scanner</a></li>
              <li><a href="#">Dairy Free App</a></li>
              <li><a href="#">Water Quality Map</a></li>
            </ul>
          </div>

          <div className="footer__nav-col">
            <div className="footer__nav-title">Company</div>
            <ul>
              <li><a href="#">About Olive</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Restaurants</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer__newsletter">
            <div className="footer__nav-title">Stay in the know</div>
            <p>Get the latest lab testing data sent directly to your inbox.</p>
            <form className="footer__newsletter-form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="footer__newsletter-input"
                id="newsletter-email"
              />
              <button type="submit" className="footer__newsletter-btn" id="newsletter-submit">
                Subscribe →
              </button>
            </form>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">© 2025 Olive. All rights reserved.</p>
          <div className="footer__legal">
            <a href="#">Terms of Service</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Refund Policy</a>
            <a href="#">Medical Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
