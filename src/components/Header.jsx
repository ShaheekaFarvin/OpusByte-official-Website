import React, { useState, useEffect, useRef } from 'react';
import { allServices } from '../services';
import {
  Search,
  Menu,
  ChevronDown,
  ArrowUpRight,
  X
} from 'lucide-react';

const quickSearchItems = [
  ...allServices.map(({ title }) => ({ label: title, target: '#services', tag: 'Service' })),
  { label: 'About OpusByte', target: '#about', tag: 'Company' },
  { label: 'Our Methodology', target: '#process', tag: 'Process' },
  { label: 'Technology Stack', target: '#technologies', tag: 'Tech' },
  { label: 'Case Studies & Portfolio', target: '#portfolio', tag: 'Work' },
  { label: 'Our Team', target: '#team', tag: 'Team' },
  { label: 'Insights & Blog', target: '#blog', tag: 'Insights' },
  { label: 'Contact & Consultation', target: '#footer', tag: 'Contact' }
];

export default function Header({ onOpenMobileMenu }) {
  const [isSticky, setIsSticky] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);
  const searchBoxRef = useRef(null);

  useEffect(() => {
    const sectionMap = [
      { id: 'footer', nav: 'contact' },
      { id: 'blog', nav: 'insights' },
      { id: 'portfolio', nav: 'portfolio' },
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

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const filteredItems = searchQuery.trim()
    ? quickSearchItems.filter(
        (item) =>
          item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.tag.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleJump = (target) => {
    setSearchOpen(false);
    setSearchQuery('');
    const el = document.querySelector(target);
    if (el) {
      el.scrollIntoView({ block: 'start' });
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (filteredItems.length > 0) {
      handleJump(filteredItems[0].target);
    }
  };

  return (
    <header className="main-header">
      {/* Main Navigation Bar */}
      <div className={`main-header-bottom ${isSticky ? 'is-sticky' : ''}`}>
        <div className="container">
          <div className="main-header-bottom-inner" ref={searchBoxRef}>
            {/* Logo */}
            <a href="#" className="header-logo" onClick={() => setActiveNav('home')}>
              <img src={`${import.meta.env.BASE_URL}Logo.svg`} alt="OpusByte Logo" className="header-logo-img" />
              <span>OpusByte</span>
            </a>

            {/* Desktop Navigation Links (hidden while inline search is open on compact screens) */}
            {!searchOpen && (
              <nav className="main-nav-menu">
                <div className={`nav-item ${activeNav === 'home' ? 'active' : ''}`}>
                  <a href="#" onClick={() => setActiveNav('home')}>
                    Home <ChevronDown size={13} />
                  </a>
                  <ul className="nav-dropdown">
                    <li><a href="#hero" onClick={() => setActiveNav('home')}>Technology Solutions</a></li>
                    <li><a href="#about" onClick={() => setActiveNav('about')}>About OpusByte</a></li>
                    <li><a href="#process" onClick={() => setActiveNav('home')}>Our Methodology</a></li>
                  </ul>
                </div>

                <div className={`nav-item ${activeNav === 'about' ? 'active' : ''}`}>
                  <a href="#about" onClick={() => setActiveNav('about')}>About</a>
                </div>

                <div className={`nav-item ${activeNav === 'services' ? 'active' : ''}`}>
                  <a href="#services" onClick={() => setActiveNav('services')}>
                    Services <ChevronDown size={13} />
                  </a>
                  <ul className="nav-dropdown">
                    {allServices.map(({ id, title }) => (
                      <li key={id}><a href="#services" onClick={() => setActiveNav('services')}>{title}</a></li>
                    ))}
                  </ul>
                </div>

                <div className={`nav-item ${activeNav === 'portfolio' ? 'active' : ''}`}>
                  <a href="#portfolio" onClick={() => setActiveNav('portfolio')}>
                    Case Studies <ChevronDown size={13} />
                  </a>
                  <ul className="nav-dropdown">
                    <li><a href="#portfolio" onClick={() => setActiveNav('portfolio')}>AI &amp; Automation</a></li>
                    <li><a href="#portfolio" onClick={() => setActiveNav('portfolio')}>Cloud-Native Platforms</a></li>
                    <li><a href="#portfolio" onClick={() => setActiveNav('portfolio')}>Enterprise Modernization</a></li>
                  </ul>
                </div>

                <div className={`nav-item ${activeNav === 'insights' ? 'active' : ''}`}>
                  <a href="#blog" onClick={() => setActiveNav('insights')}>Insights</a>
                </div>

                <div className={`nav-item ${activeNav === 'contact' ? 'active' : ''}`}>
                  <a href="#footer" onClick={() => setActiveNav('contact')}>Contact</a>
                </div>
              </nav>
            )}

            {/* Inline Navbar Search Bar */}
            {searchOpen && (
              <div className="navbar-inline-search">
                <form onSubmit={handleSearchSubmit} className="navbar-search-form">
                  <Search size={15} className="navbar-search-icon" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search services, cloud, AI, case studies..."
                    className="navbar-search-input"
                    aria-label="Search website"
                  />
                  <button
                    type="button"
                    className="navbar-search-close"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                    aria-label="Close search"
                  >
                    <X size={15} />
                  </button>
                </form>

                {searchQuery.trim() && (
                  <div className="navbar-search-results">
                    {filteredItems.length > 0 ? (
                      filteredItems.slice(0, 6).map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className="navbar-search-result-item"
                          onClick={() => handleJump(item.target)}
                        >
                          <span>{item.label}</span>
                          <span className="navbar-search-tag">{item.tag}</span>
                        </button>
                      ))
                    ) : (
                      <div className="navbar-search-empty">
                        No matching sections found for &ldquo;{searchQuery}&rdquo;
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Right Side Actions */}
            <div className="header-right-actions">
{!searchOpen && (
                <button
                  className="search-toggler-btn"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search"
                >
                  <Search size={16} />
                </button>
              )}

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
