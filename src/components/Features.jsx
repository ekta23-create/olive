import React, { useState } from 'react';

const ScoreRing = ({ score, label, color }) => {
  const r = 38;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  return (
    <div className="score-ring-wrap">
      <svg width="96" height="96" viewBox="0 0 96 96">
        <circle cx="48" cy="48" r={r} fill="none" stroke="#E8EDE4" strokeWidth="8" />
        <circle
          cx="48" cy="48" r={r} fill="none"
          stroke={color} strokeWidth="8"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 48 48)"
        />
        <text x="48" y="45" textAnchor="middle" fontSize="15" fontWeight="800" fill={color} fontFamily="Plus Jakarta Sans, sans-serif">{score}</text>
        <text x="48" y="60" textAnchor="middle" fontSize="8" fontWeight="600" fill="#8A9E80" fontFamily="Plus Jakarta Sans, sans-serif">/ 100</text>
      </svg>
      <span className="score-ring-label" style={{ color }}>{label}</span>
    </div>
  );
};

const INGREDIENTS_POS = [
  'Organic Certified', 'No MSG', 'No Seed Oils', 'Non-GMO', 'Grass-Fed',
  'No Artificial Colors', 'Whole Grain', 'No Trans Fats',
];
const INGREDIENTS_NEG = [
  'Aspartame', 'TBHQ', 'Sodium Nitrite', 'Carrageenan', 'High-Fructose Corn Syrup',
  'BHT / BHA', 'Artificial Flavors', 'Titanium Dioxide',
];

const Features = () => {
  const [activeTab, setActiveTab] = useState('score');

  return (
    <section className="features-section" id="features">
      <div className="container">
        {/* Scoring system feature */}
        <div className="features-row">
          <div className="features-row__text">
            <div className="section-label">HEALTH SCORING</div>
            <h2 className="section-title" style={{ textAlign: 'left', maxWidth: 460 }}>
              A transparent 0–100 score you can trust
            </h2>
            <p className="section-subtitle" style={{ textAlign: 'left' }}>
              Every product is graded on a clear scale based on additives, seed oils, heavy metals, toxins, and processing levels — so you know exactly why a product scores the way it does.
            </p>
            <ul className="features-checklist">
              <li><span className="check">✓</span> Additives & preservatives analysis</li>
              <li><span className="check">✓</span> Seed oil detection (canola, soybean, sunflower)</li>
              <li><span className="check">✓</span> Heavy metals & toxin screening</li>
              <li><span className="check">✓</span> Processing level classification (NOVA 1–4)</li>
            </ul>
          </div>
          <div className="features-row__visual">
            <div className="score-card">
              <div className="score-card__product">
                <div className="score-card__thumb">🍦</div>
                <div>
                  <div className="score-card__name">Straus Family Creamery<br />Organic Ice Cream</div>
                  <div className="score-card__brand">Straus Family Creamery</div>
                </div>
              </div>
              <div className="score-card__scores">
                <ScoreRing score={88} label="Excellent" color="#27AE60" />
                <div className="score-card__breakdown">
                  <div className="score-bar-item">
                    <span>Additives</span>
                    <div className="score-bar-track"><div className="score-bar-fill" style={{ width: '92%', background: '#27AE60' }} /></div>
                    <span style={{ color: '#27AE60', fontWeight: 700, fontSize: '0.7rem' }}>92</span>
                  </div>
                  <div className="score-bar-item">
                    <span>Processing</span>
                    <div className="score-bar-track"><div className="score-bar-fill" style={{ width: '85%', background: '#6DAB2E' }} /></div>
                    <span style={{ color: '#6DAB2E', fontWeight: 700, fontSize: '0.7rem' }}>85</span>
                  </div>
                  <div className="score-bar-item">
                    <span>Seed Oils</span>
                    <div className="score-bar-track"><div className="score-bar-fill" style={{ width: '100%', background: '#27AE60' }} /></div>
                    <span style={{ color: '#27AE60', fontWeight: 700, fontSize: '0.7rem' }}>100</span>
                  </div>
                  <div className="score-bar-item">
                    <span>Toxins</span>
                    <div className="score-bar-track"><div className="score-bar-fill" style={{ width: '78%', background: '#8CB43A' }} /></div>
                    <span style={{ color: '#8CB43A', fontWeight: 700, fontSize: '0.7rem' }}>78</span>
                  </div>
                </div>
              </div>
              <div className="score-card__oliver">
                <span className="oliver-dot">🫒</span>
                <p>"This ice cream uses minimal, clean ingredients with no artificial additives. Great choice for an occasional treat!"</p>
              </div>
            </div>
          </div>
        </div>

        {/* Ingredient filtering */}
        <div className="features-row features-row--reverse">
          <div className="features-row__text">
            <div className="section-label">INGREDIENT FILTERING</div>
            <h2 className="section-title" style={{ textAlign: 'left', maxWidth: 460 }}>
              Filter by what matters most to your family
            </h2>
            <p className="section-subtitle" style={{ textAlign: 'left' }}>
              Set your family's dietary preferences once. Olive automatically flags harmful ingredients and celebrates the good ones — every scan, every time.
            </p>
            <ul className="features-checklist">
              <li><span className="check">✓</span> 50+ filterable harmful ingredients</li>
              <li><span className="check">✓</span> Custom dietary profiles per family member</li>
              <li><span className="check">✓</span> Allergen alerts (gluten, dairy, nuts & more)</li>
              <li><span className="check">✓</span> Certified clean label verification</li>
            </ul>
          </div>
          <div className="features-row__visual">
            <div className="ingredient-cloud">
              <div className="ingredient-cloud__label">✅ Positives</div>
              <div className="ingredient-chips">
                {INGREDIENTS_POS.map(i => (
                  <span key={i} className="chip chip--pos">{i}</span>
                ))}
              </div>
              <div className="ingredient-cloud__divider" />
              <div className="ingredient-cloud__label">⚠️ To Avoid</div>
              <div className="ingredient-chips">
                {INGREDIENTS_NEG.map(i => (
                  <span key={i} className="chip chip--neg">{i}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
