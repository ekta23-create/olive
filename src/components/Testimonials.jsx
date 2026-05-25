import React, { useState } from 'react';

const reviews = [
  {
    name: 'Megan L.',
    role: 'Mother of 3, California',
    avatar: '👩',
    avatarBg: '#F9D8C8',
    stars: 5,
    text: `"Olive completely changed how I shop. I used to spend 20 minutes reading ingredient labels — now I scan and know in seconds. I have eliminated so many harmful additives from my kids diets that I did not even know were there."`,
  },
  {
    name: 'Tina B.',
    role: 'Health Coach, Texas',
    avatar: '👩',
    avatarBg: '#D8E8F8',
    stars: 5,
    text: `"As a health coach, I recommend Olive to every single one of my clients. The scoring system is honest and the Oliver AI explanations are clear enough for anyone to understand. This is the tool I wish existed years ago."`,
  },
  {
    name: 'Lila M.',
    role: 'Parent and Teacher, New York',
    avatar: '👩',
    avatarBg: '#E8D8F8',
    stars: 5,
    text: `"My daughter has a gluten sensitivity and Olive has been a lifesaver. I can instantly see if a product is safe without any guesswork. The allergen alerts have prevented so many reactions. Absolutely worth every penny."`,
  },
];

const StarRating = ({ count }) => (
  <div className="stars">
    {Array.from({ length: count }).map((_, i) => (
      <span key={i} style={{ color: '#F5A623', fontSize: '0.9rem' }}>★</span>
    ))}
  </div>
);

const Testimonials = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        <div className="section-label">REAL RESULTS</div>
        <h2 className="section-title">Real Mothers. Real Results.</h2>
        <p className="section-subtitle">
          Thousands of families trust Olive to help them make healthier choices every day.
        </p>

        <div className="testimonials-grid">
          {reviews.map((r, i) => (
            <div
              key={i}
              className={`testimonial-card ${i === active ? 'testimonial-card--active' : ''}`}
              onClick={() => setActive(i)}
            >
              <StarRating count={r.stars} />
              <p className="testimonial-card__quote">{r.text}</p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar" style={{ background: r.avatarBg }}>
                  {r.avatar}
                </div>
                <div>
                  <div className="testimonial-card__name">{r.name}</div>
                  <div className="testimonial-card__role">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="testimonials-cta">
          <a href="#reviews" className="btn-link">Read all 3,147+ reviews →</a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
