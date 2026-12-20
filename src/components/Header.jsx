import React, { useState, useEffect } from 'react';
import { Menu, ArrowUpRight } from 'lucide-react';

export default function Header({ onOpenMobileMenu }) {
  const [isSticky, setIsSticky] = useState(false);
  const [activeNav, setActiveNav] = useState('home');

  useEffect(() => {
    const sectionMap = [
      { id: 'footer', nav: 'contact' },
      { id: 'portfolio', nav: '' },
      { id: 'services', nav: 'services' },
      { id: 'about', nav: 'about' },
      { id: 'hero', nav: 'home' }
    ];

    const handleScroll = () => {
      setIsSticky(window.scrollY > 80);

      // Pick the section whose top is closest above the viewport line.
      // Order-independent, so a section further down the page (e.g. About)
      // is never shadowed by an earlier-listed one (e.g. Services).
      const scrollPos = window.scrollY + 180;
      let best = null;
      let bestTop = -Infinity;
      for (const item of sectionMap) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos && el.offsetTop > bestTop) {
          best = item;
          bestTop = el.offsetTop;
        }
      }
      setActiveNav(best ? best.nav : 'home');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="main-header">
      {/* Main Navigation Bar */}
      <div className={`main-header-bottom ${isSticky ? 'is-sticky' : ''}`}>
        <div className="container">
          <div className="main-header-bottom-inner">
            {/* Logo */}
            <a href="#" className="header-logo" onClick={() => setActiveNav('home')}>
              <img src={`${import.meta.env.BASE_URL}Logo.svg`} alt="OpusByte Logo" className="header-logo-img" />
              <span>OpusByte</span>
            </a>

            <nav className="main-nav-menu">
              <div className={`nav-item ${activeNav === 'home' ? 'active' : ''}`}>
                <a href="#hero" onClick={() => setActiveNav('home')}>Home</a>
              </div>

              <div className={`nav-item ${activeNav === 'about' ? 'active' : ''}`}>
                <a href="#about" onClick={() => setActiveNav('about')}>About</a>
              </div>

              <div className={`nav-item ${activeNav === 'services' ? 'active' : ''}`}>
                <a href="#services" onClick={() => setActiveNav('services')}>Services</a>
              </div>

              <div className={`nav-item ${activeNav === 'contact' ? 'active' : ''}`}>
                <a href="#footer" onClick={() => setActiveNav('contact')}>Contact</a>
              </div>
            </nav>

            {/* Right Side Actions */}
            <div className="header-right-actions">
              <a href="#footer" className="thm-btn header-cta-btn" onClick={() => setActiveNav('contact')}>
                Get In Touch <ArrowUpRight size={15} />
              </a>

              <button
                className="mobile-nav-toggler"
                onClick={onOpenMobileMenu}
                aria-label="Toggle Menu"
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
