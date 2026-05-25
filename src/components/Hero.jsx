import React from 'react';

const AppleIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="white">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.15-2.19 1.28-2.17 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.87M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);

// Avatar component with colored initials as fallback
const Avatar = ({ initials, color, idx }) => (
  <div
    className="hero__avatar"
    style={{
      background: color,
      color: '#fff',
      zIndex: 10 - idx,
    }}
    aria-label={`User ${initials}`}
  >
    {initials}
  </div>
);

const AVATARS = [
  { initials: 'S', color: '#E8A87C' },
  { initials: 'M', color: '#7CB8E8' },
  { initials: 'A', color: '#A87CE8' },
  { initials: 'J', color: '#7CE8A8' },
];

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="container">
        {/* Trust indicator */}
        <div className="hero__trust" id="trust-badge">
          <div className="hero__avatars">
            {AVATARS.map((a, i) => (
              <Avatar key={i} initials={a.initials} color={a.color} idx={i} />
            ))}
            <div className="hero__avatar hero__avatar--more" style={{ zIndex: 1 }}>+3k</div>
          </div>
          <span className="hero__trust-text">Trusted by thousands of healthy families</span>
        </div>

        {/* Headline */}
        <h1 className="hero__headline" id="hero-headline">
          The Safest Way to<br />Shop for Groceries
        </h1>

        {/* Subheadline */}
        <p className="hero__subheadline" id="hero-subheadline">
          Use the Olive Food Scanner App to Instantly Eliminate
          Harmful Ingredients from Your Family's Diet and Get
          Expert-Backed Food Insights
        </p>

        {/* CTA Buttons */}
        <div className="hero__ctas" id="hero-ctas">
          <a href="#download" className="btn-ios" id="btn-download-ios">
            <AppleIcon />
            Download for iOS
          </a>
          <a href="#community" className="btn-community" id="btn-join-community">
            Join the Olive Community →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
