import React from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandShowcase from './components/BrandShowcase';
import PortfolioGallery from './components/PortfolioGallery';
import RecentWorksCarousel from './components/RecentWorksCarousel';
import Collaborations from './components/Collaborations';
import About from './components/About';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import ToolsSection from './components/ToolsSection';
import WebProjectsSection from './components/WebProjectsSection';
import ReviewsSection from './components/ReviewsSection';
import FaqSection from './components/FaqSection';
import FinalCTA from './components/FinalCTA';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
        <Navbar />
        <main>
          <Hero />
          <BrandShowcase />
          <PortfolioGallery />
          <RecentWorksCarousel />
          <About />
          <ProcessSection />
          <ServicesSection />
          <Collaborations />
          <ToolsSection />
          <WebProjectsSection />
          <ReviewsSection />
          <FaqSection />
          <FinalCTA />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
