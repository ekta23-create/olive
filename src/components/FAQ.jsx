import React, { useState } from 'react';

const faqs = [
  {
    q: 'How accurate is Olive\'s food scoring data?',
    a: 'Olive\'s data is sourced from certified lab-testing results, peer-reviewed research, and a team of nutrition experts. We cross-reference our ingredient database across multiple scientific databases and update it weekly. Our scores reflect real-world impact, not just regulatory guidelines.',
  },
  {
    q: 'How many products does Olive cover?',
    a: 'Olive currently covers over 4 million food and beverage products sold in the US, with more being added every day. If a product isn\'t in our database yet, you can submit it and our team will add it within 48 hours.',
  },
  {
    q: 'Is there an Android version available?',
    a: 'We\'re currently iOS-only, but an Android version is actively in development and expected to launch in Q3 2025. Join our waitlist to be notified the moment it\'s available.',
  },
  {
    q: 'Can I use Olive for multiple family members with different dietary needs?',
    a: 'Yes! You can set up individual dietary profiles for each family member — including allergies, intolerances, and preferences. Olive will tailor its scoring and alerts based on each profile.',
  },
  {
    q: 'What is the difference between the monthly and yearly plans?',
    a: 'Both plans include all core scanning features. The yearly plan also includes the Seed Oil Free Dining Map, restaurant menu scanning, custom family profiles, priority support, and saves you 60% compared to monthly billing.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes! All new users get a 7-day free trial with full access to all premium features. No credit card required to start.',
  },
];

const FAQ = () => {
  const [open, setOpen] = useState(null);

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <div className="section-label">FAQ</div>
        <h2 className="section-title">Frequently asked questions</h2>
        <p className="section-subtitle">
          Everything you need to know about Olive. Can't find an answer? <a href="#contact" className="link">Contact our team →</a>
        </p>

        <div className="faq-list">
          {faqs.map((item, i) => (
            <div
              key={i}
              className={`faq-item ${open === i ? 'faq-item--open' : ''}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <div className="faq-item__header">
                <span className="faq-item__q">{item.q}</span>
                <span className="faq-item__icon">{open === i ? '−' : '+'}</span>
              </div>
              {open === i && (
                <div className="faq-item__answer">{item.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
