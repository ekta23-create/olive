import React from 'react';

const AppleIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="white">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.15-2.19 1.28-2.17 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.87M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
);

const CtaBanner = () => (
  <section className="cta-banner" id="download">
    <div className="container">
      <div className="cta-banner__inner">
        <div className="cta-banner__mascot" aria-hidden="true">🫒</div>
        <div className="cta-banner__content">
          <h2 className="cta-banner__title">Start protecting your family today</h2>
          <p className="cta-banner__sub">
            Join 3,000+ families already using Olive to make healthier food choices. Download free for iOS.
          </p>
          <div className="cta-banner__btns">
            <a href="#download-ios" className="btn-ios" id="cta-btn-ios">
              <AppleIcon />
              Download for iOS
            </a>
            <a href="#community" className="btn-community-light" id="cta-btn-community">
              Join the Community →
            </a>
          </div>
        </div>
        <div className="cta-banner__deco" aria-hidden="true">
          <div className="cta-deco-pill">No credit card required</div>
          <div className="cta-deco-pill">7-day free trial</div>
          <div className="cta-deco-pill">Cancel anytime</div>
        </div>
      </div>
    </div>
  </section>
);

export default CtaBanner;
