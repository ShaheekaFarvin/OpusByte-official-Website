import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MobileDrawer from './components/MobileDrawer';
import SearchModal from './components/SearchModal';
import VideoModal from './components/VideoModal';
import DetailModal from './components/DetailModal';
import HeroBanner from './components/HeroBanner';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import BrandMarquee from './components/BrandMarquee';
import PortfolioSection from './components/PortfolioSection';
import CtaBanner from './components/CtaBanner';
import TeamSection from './components/TeamSection';
import WorkingProcessSection from './components/WorkingProcessSection';
import TestimonialsSection from './components/TestimonialsSection';
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState(null);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('opusbyte-theme') || 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('opusbyte-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="page-wrapper">
      {/* Header Navigation */}
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {/* Main Content */}
      <main>
        <HeroBanner onOpenVideo={() => setVideoModalOpen(true)} />
        <ServicesSection onSelectDetail={setSelectedDetail} />
        <AboutSection />
        <BrandMarquee />
        <PortfolioSection onSelectDetail={setSelectedDetail} />
        <CtaBanner />
        <TeamSection onSelectDetail={setSelectedDetail} />
        <WorkingProcessSection />
        <TestimonialsSection onSelectDetail={setSelectedDetail} />
        <BlogSection onSelectDetail={setSelectedDetail} />
      </main>

      {/* Redesigned Footer */}
      <Footer />

      {/* Interactive Overlays & Modals */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
      <MobileDrawer
        theme={theme}
        onToggleTheme={toggleTheme}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
      <VideoModal
        isOpen={videoModalOpen}
        onClose={() => setVideoModalOpen(false)}
      />
      <DetailModal
        item={selectedDetail}
        onClose={() => setSelectedDetail(null)}
      />
      <BackToTop />
    </div>
  );
}
