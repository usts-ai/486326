import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Parcours from '../components/Parcours';
import StatsSection from '../components/StatsSection';
import Testimonials from '../components/Testimonials';
import CtaSection from '../components/CtaSection';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F5F5F5] overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Features />
        <StatsSection />
        <Parcours />
        <Testimonials />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
