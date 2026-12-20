import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MobileDrawer from './components/MobileDrawer';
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
import usePageMotion from './usePageMotion';

export default function App() {
  usePageMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState(null);
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
  }, []);

  // Scroll-reveal section & card entrance animations
  useEffect(() => {
    const targets = document.querySelectorAll(
      'main > section:not(#hero), footer, .sec-title, .process-card, .project-card, .team-card, .blog-card, .footer-quote-box'
    );

    targets.forEach((el, index) => {
      el.classList.add('scroll-reveal');
      el.style.setProperty('--reveal-delay', `${(index % 3) * 65}ms`);
    });

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-wrapper">
      {/* Header Navigation */}
      <Header
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {/* Main Content */}
      <main>
        <HeroBanner onOpenVideo={() => setVideoModalOpen(true)} onSelectDetail={setSelectedDetail} />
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
      <MobileDrawer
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
