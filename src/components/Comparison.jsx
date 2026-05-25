import React from 'react';

const YES = () => <span className="comp-yes">✓</span>;
const NO = () => <span className="comp-no">✕</span>;

const rows = [
  { feature: 'Food Health Scoring (0–100)', olive: true, yuka: true, bobby: false },
  { feature: 'AI-Powered Food Advisor', olive: true, yuka: false, bobby: false },
  { feature: 'Comprehensive Water Quality Data', olive: true, yuka: false, bobby: false },
  { feature: 'Certified Lab-Testing Data', olive: true, yuka: false, bobby: false },
  { feature: 'Seed Oil Free Dining Map', olive: true, yuka: false, bobby: false },
  { feature: 'Custom Family Dietary Profiles', olive: true, yuka: true, bobby: true },
  { feature: 'Allergen Alerts', olive: true, yuka: true, bobby: true },
  { feature: 'Restaurant Menu Scanning', olive: true, yuka: false, bobby: false },
  { feature: 'NOVA Processing Level Score', olive: true, yuka: true, bobby: false },
  { feature: 'Ingredient Deep-Dive Explanations', olive: true, yuka: false, bobby: true },
];

const Comparison = () => (
  <section className="comparison-section" id="compare">
    <div className="container">
      <div className="section-label">COMPARISON</div>
      <h2 className="section-title">Why families choose Olive</h2>
      <p className="section-subtitle">
        Olive goes further than any other food scanner app on the market — giving you data, science, and guidance that competitors simply don't offer.
      </p>

      <div className="comp-table-wrap">
        <table className="comp-table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>
                <div className="comp-brand comp-brand--olive">
                  <span>🫒</span> Olive
                </div>
              </th>
              <th>
                <div className="comp-brand">
                  <span>🇾</span> Yuka
                </div>
              </th>
              <th>
                <div className="comp-brand">
                  <span>🐶</span> Bobby Approved
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className={i % 2 === 0 ? 'comp-row-even' : ''}>
                <td>{r.feature}</td>
                <td className="comp-cell">{r.olive ? <YES /> : <NO />}</td>
                <td className="comp-cell">{r.yuka ? <YES /> : <NO />}</td>
                <td className="comp-cell">{r.bobby ? <YES /> : <NO />}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </section>
);

export default Comparison;
