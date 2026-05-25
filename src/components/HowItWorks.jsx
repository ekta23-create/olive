import React from 'react';
import './how-it-works.css';

const PRODUCTS = [
  '/parle_g.png',
  '/maggi.png',
  '/lays.png',
  '/haldirams.png',
  '/amul.png'
];

const HowItWorks = () => {
  return (
    <section className="hiw-section" id="how-it-works">
      <div className="hiw-container">
        <div className="hiw-header">
          <h2 className="hiw-title">
            How the Olive Food<br/>Scanner App Works
          </h2>
          <span className="hiw-title-icon">🥑</span>
        </div>

        <div className="hiw-grid">
          {/* Card 1: Scan & Detect */}
          <div className="hiw-card group">
            <h3 className="hiw-card-title">Scan & Detect</h3>
            <div className="hiw-visual-wrap">
              <div className="hiw-scanner-frame">
                <div className="hiw-scan-bracket tl"></div>
                <div className="hiw-scan-bracket tr"></div>
                <div className="hiw-scan-bracket bl"></div>
                <div className="hiw-scan-bracket br"></div>
                <div className="hiw-avocado-scan">
                  <span className="hiw-avocado-emoji">🥑</span>
                  <div className="hiw-barcode-sticker">
                    <div className="hiw-bars"></div>
                    <div className="hiw-numbers">6534 1021</div>
                  </div>
                </div>
                <div className="hiw-laser-line"></div>
              </div>
            </div>
            <p className="hiw-card-desc">
              When you open Olive simply scan the barcode to instantly detect product ingredients. Olive's intuitive design means busy parents can quickly see which items contain harmful substances, delivering peace of mind with every scan.
            </p>
          </div>

          {/* Card 2: Data Analysis & Validation */}
          <div className="hiw-card group">
            <h3 className="hiw-card-title">Data Analysis & Validation</h3>
            <div className="hiw-visual-wrap">
              <div className="hiw-slider-mask">
                <div className="hiw-slider-track">
                  {[...PRODUCTS, ...PRODUCTS, ...PRODUCTS].map((img, i) => (
                    <div className="hiw-slider-item" key={i}>
                      <img src={img} alt="Product" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="hiw-safe-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-green-700 mr-1"><path d="M5 12l5 5l10 -10"></path></svg>
                Safe to consume
              </div>
            </div>
            <p className="hiw-card-desc">
              After scanning, our food scanner app compares product data with an extensive, up-to-date food database. Using expert nutritional guidelines, Olive filters out potentially dangerous ingredients so you never have to second guess.
            </p>
          </div>

          {/* Card 3: Actionable Insights */}
          <div className="hiw-card group">
            <h3 className="hiw-card-title">Actionable Insights & Recommendations</h3>
            <div className="hiw-visual-wrap">
               <div className="hiw-layered-cards">
                  <div className="hiw-layer-bg top">Lentil and Spinach Soup</div>
                  <div className="hiw-layer-bg mid"></div>
                  <div className="hiw-layer-bg low"></div>
                  <div className="hiw-layer-bg bottom"></div>
                  <div className="hiw-product-stack">
                    <div className="hiw-stack-item left">
                      <img src="/haldirams.png" alt="left" />
                    </div>
                    <div className="hiw-stack-item right">
                      <img src="/lays.png" alt="right" />
                    </div>
                    <div className="hiw-stack-item center">
                      <img src="/parle_g.png" alt="center" />
                    </div>
                  </div>
               </div>
            </div>
            <p className="hiw-card-desc">
              Once analyzed, Olive provides tailored insights and healthier product suggestions. Olive proactively flags harmful ingredients and offers personalized recommendations, empowering you to make better choices for your family's health & nutrition.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
