import React from 'react';
import './index.css';
import './sections.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PhoneMockup from './components/PhoneMockup';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Comparison from './components/Comparison';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">
      <div className="hero-container">
        <Navbar />
        <Hero />
        <PhoneMockup />
      </div>
      <main>
        <HowItWorks />
        <Features />
        <Testimonials />
        <Comparison />
        <Pricing />
        <FAQ />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;
