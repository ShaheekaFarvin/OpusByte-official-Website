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

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState(null);
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
  }, []);

  // Smooth Lenis-style inertia wheel & anchor scrolling
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = null;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const tick = () => {
      currentY += (targetY - currentY) * 0.085;
      window.scrollTo(0, currentY);

      if (Math.abs(targetY - currentY) > 0.4) {
        rafId = requestAnimationFrame(tick);
      } else {
        currentY = targetY;
        window.scrollTo(0, targetY);
        rafId = null;
      }
    };

    const startTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onWheel = (e) => {
      if (e.ctrlKey || e.metaKey) return;
      if (document.querySelector('.detail-modal-overlay, .search-modal-overlay.active, .video-modal-overlay')) {
        return;
      }
      e.preventDefault();
      if (!rafId) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
      targetY = Math.max(0, Math.min(maxScroll(), targetY + e.deltaY * 0.95));
      startTick();
    };

    const onAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') {
        e.preventDefault();
        currentY = window.scrollY;
        targetY = 0;
        startTick();
        return;
      }
      const targetEl = document.querySelector(hash);
      if (targetEl) {
        e.preventDefault();
        currentY = window.scrollY;
        const top = targetEl.getBoundingClientRect().top + window.scrollY - 72;
        targetY = Math.max(0, Math.min(maxScroll(), top));
        startTick();
      }
    };

    const onNativeScroll = () => {
      if (!rafId) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onNativeScroll, { passive: true });
    document.addEventListener('click', onAnchorClick);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onNativeScroll);
      document.removeEventListener('click', onAnchorClick);
      if (rafId) cancelAnimationFrame(rafId);
    };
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
      {/* Subtle Curved Olive-Green Background Design Lines */}
      <div className="bg-olive-curves" aria-hidden="true">
        <svg viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <path d="M-120 140 C 260 20, 520 340, 880 180 C 1160 55, 1340 260, 1560 120" stroke="#7c8526" strokeWidth="1.4" strokeOpacity="0.11" />
          <path d="M-100 190 C 290 65, 550 385, 910 225 C 1190 100, 1370 305, 1580 165" stroke="#ccd933" strokeWidth="1" strokeOpacity="0.14" />
          <path d="M-140 540 C 220 390, 610 690, 960 500 C 1220 360, 1380 560, 1580 430" stroke="#7c8526" strokeWidth="1.35" strokeOpacity="0.10" />
          <path d="M-80 780 C 310 640, 640 880, 1020 710 C 1280 595, 1410 740, 1580 650" stroke="#7c8526" strokeWidth="1.15" strokeOpacity="0.09" />
          <path d="M180 -60 C 420 220, 160 520, 440 860" stroke="#7c8526" strokeWidth="1.1" strokeOpacity="0.075" />
          <path d="M1180 -40 C 980 260, 1260 540, 980 920" stroke="#7c8526" strokeWidth="1.1" strokeOpacity="0.08" />
        </svg>
      </div>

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
