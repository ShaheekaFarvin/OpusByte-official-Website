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
