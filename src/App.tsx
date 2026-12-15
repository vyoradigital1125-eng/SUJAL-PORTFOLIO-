import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PortfolioGallery from './components/PortfolioGallery';
import Collaborations from './components/Collaborations';
import About from './components/About';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import ToolsSection from './components/ToolsSection';
import WebProjectsSection from './components/WebProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-white selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <PortfolioGallery />
        <Collaborations />
        <About />
        <ServicesSection />
        <ProcessSection />
        <ToolsSection />
        <WebProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
