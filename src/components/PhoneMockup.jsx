import React from 'react';

/* ─── SVG Icons ─────────────────────────────────────────── */
const OliveIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="14" height="14">
    <ellipse cx="12" cy="15" rx="7" ry="8" fill="#8CB43A" />
    <circle cx="9.5" cy="14.5" r="1.1" fill="#1A2C17" />
    <circle cx="14.5" cy="14.5" r="1.1" fill="#1A2C17" />
    <circle cx="9.9" cy="14.1" r="0.35" fill="white" />
    <circle cx="14.9" cy="14.1" r="0.35" fill="white" />
    <path d="M10 16.5 Q12 18 14 16.5" stroke="#1A2C17" strokeWidth="0.8" strokeLinecap="round" fill="none" />
    <path d="M12 7 Q13.5 4 16 3" stroke="#5A8B28" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    <path d="M13 6 Q16.5 3.5 18 6 Q16 9 13 6Z" fill="#6DAB2E" />
  </svg>
);

const HeartIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" width="13" height="13">
    <path d="M8 13.5S1.5 9.5 1.5 5.5C1.5 3.5 3 2 5 2c1.1 0 2.1.6 3 1.5C8.9 2.6 9.9 2 11 2c2 0 3.5 1.5 3.5 3.5C14.5 9.5 8 13.5 8 13.5Z"
      stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ShareIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" width="13" height="13">
    <path d="M11 3.5a2 2 0 1 0 0-3 2 2 0 0 0 0 3ZM5 8a2 2 0 1 0 0-3 2 2 0 0 0 0 3ZM11 12.5a2 2 0 1 0 0-3 2 2 0 0 0 0 3Z" stroke="currentColor" strokeWidth="1.2" />
    <path d="M7 6.8 9.3 5.2M7 9.2l2.3 1.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

/* ─── Static product data ───────────────────────────────── */
const product = {
  name: 'Sourlittles',
  brand: 'YumEarth',
  score: 84,
  label: 'Excellent',
  scoreColor: '#27AE60',
  heroImg: '/parle_g.png',
  heroBg: 'linear-gradient(160deg, #F4F7F0 0%, #E2EDDA 100%)',
  thumbBg: '#EDF4E5',
  oliverSays: '"This product\'s score is impacted mainly by the presence of processed sugars like organic cane sugar and organic rice syrup, which can be concerning for your family\'s health, especially since you prefer to avoid processed foods and harmful additives."',
};

/* ─── Component ─────────────────────────────────────────── */
const PhoneMockup = () => {
  const p = product;

  return (
    <section
      className="mockup-section"
      id="app-mockup"
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
    >
      {/* Background blobs */}
      <div className="mockup-section__bg-blob mockup-section__bg-blob--left" aria-hidden="true" />
      <div className="mockup-section__bg-blob mockup-section__bg-blob--right" aria-hidden="true" />

      {/* ── Phone frame ── */}
      <div className="phone-frame" id="phone-frame">
        <div className="phone-frame__outer">
          {/* Dynamic Island */}
          <div className="phone-frame__notch" aria-hidden="true" />

          {/* Screen — static content, no slider */}
          <div className="phone-frame__screen">
            <div className="phone-content">
              {/* Product hero image */}
              <div
                className="phone-content__product-img"
                style={{ background: p.heroBg, position: 'relative', overflow: 'hidden' }}
              >
                <img
                  src={p.heroImg}
                  alt={p.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    padding: '14px',
                    boxSizing: 'border-box',
                  }}
                />
              </div>

              {/* Dot indicators (static, decorative) */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                gap: 5,
                padding: '8px 0 4px',
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#B0BFA8' }} />
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#B0BFA8' }} />
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#1A2C17' }} />
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#B0BFA8' }} />
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#B0BFA8' }} />
              </div>

              {/* Product header */}
              <div className="phone-content__header">
                <div className="phone-content__product-thumb" style={{ background: p.thumbBg, overflow: 'hidden', padding: 0 }}>
                  <img src={p.heroImg} alt={p.name}
                    style={{ width: '100%', height: '100%', objectFit: 'contain', padding: 4 }} />
                </div>
                <div className="phone-content__product-info">
                  <div className="phone-content__product-name">{p.name}</div>
                  <div className="phone-content__reviewer">{p.brand}</div>
                </div>
              </div>

              {/* Score row */}
              <div className="phone-content__score-bar" style={{ background: 'transparent' }}>
                <span style={{
                  width: 10, height: 10, borderRadius: '50%',
                  background: p.scoreColor, display: 'inline-block', flexShrink: 0,
                }} />
                <span className="phone-content__score-value" style={{ color: '#1A2C17', fontWeight: 800, fontSize: '0.8rem' }}>
                  {p.score}/100
                </span>
                <span className="phone-content__score-label" style={{ color: p.scoreColor, fontWeight: 700, fontSize: '0.6rem' }}>
                  {p.label}
                </span>
                {/* Actions pushed right */}
                <div style={{ marginLeft: 'auto', display: 'flex', gap: 10, color: '#8A9A80' }}>
                  <HeartIcon />
                  <ShareIcon />
                </div>
              </div>

              {/* Oliver Says */}
              <div className="phone-content__oliver-box">
                <div className="phone-content__oliver-header">
                  <div className="phone-content__oliver-icon"><OliveIcon /></div>
                  <span className="phone-content__oliver-title">Oliver Says:</span>
                </div>
                <p className="phone-content__oliver-quote">{p.oliverSays}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhoneMockup;
