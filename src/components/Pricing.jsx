import React, { useState } from 'react';

const plans = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: '$14.99',
    period: '/month',
    badge: null,
    features: [
      'Unlimited barcode scans',
      'Full ingredient database',
      'AI Oliver food advisor',
      'Lab-testing data access',
      'Allergen & dietary alerts',
      'Water quality database',
    ],
    cta: 'Start Monthly Plan',
    highlight: false,
  },
  {
    id: 'yearly',
    name: 'Yearly',
    price: '$69.99',
    period: '/year',
    perMonth: '$5.83/mo',
    badge: '60% Savings · 7 months free',
    features: [
      'Everything in Monthly',
      'Seed Oil Free Dining Map',
      'Restaurant menu scanning',
      'Custom family profiles',
      'Priority support',
      'Early access to new features',
    ],
    cta: 'Start Yearly Plan',
    highlight: true,
  },
];

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="8" fill="#E8F5D8" />
    <path d="M4.5 8L7 10.5L11.5 6" stroke="#27AE60" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Pricing = () => (
  <section className="pricing-section" id="pricing">
    <div className="container">
      <div className="section-label">PRICING</div>
      <h2 className="section-title">Simple, transparent pricing</h2>
      <p className="section-subtitle">
        Invest in your family's health for less than a coffee a week. Cancel anytime.
      </p>

      <div className="pricing-grid">
        {plans.map((plan) => (
          <div key={plan.id} className={`pricing-card ${plan.highlight ? 'pricing-card--highlight' : ''}`}>
            {plan.badge && (
              <div className="pricing-card__badge">{plan.badge}</div>
            )}
            <div className="pricing-card__name">{plan.name}</div>
            <div className="pricing-card__price">
              <span className="pricing-card__amount">{plan.price}</span>
              <span className="pricing-card__period">{plan.period}</span>
            </div>
            {plan.perMonth && (
              <div className="pricing-card__per-month">That's just {plan.perMonth}</div>
            )}
            <ul className="pricing-card__features">
              {plan.features.map((f) => (
                <li key={f}>
                  <CheckIcon />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#download"
              className={plan.highlight ? 'btn-primary pricing-card__cta' : 'btn-outline pricing-card__cta'}
            >
              {plan.cta}
            </a>
          </div>
        ))}
      </div>

      <p className="pricing-note">
        🔒 Secure payment via Apple App Store · Cancel anytime · 7-day free trial included
      </p>
    </div>
  </section>
);

export default Pricing;
