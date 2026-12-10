import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Menu,
  ChevronDown,
  ArrowUpRight,
  Sun,
  Moon,
  X
} from 'lucide-react';

const quickSearchItems = [
  { label: 'Custom Software Development', target: '#services', tag: 'Service' },
  { label: 'Web Application Development', target: '#services', tag: 'Service' },
  { label: 'Mobile Application Development', target: '#services', tag: 'Service' },
  { label: 'AI Integration & Automation', target: '#services', tag: 'Service' },
  { label: 'Cloud Migration & Cloud-Native', target: '#services', tag: 'Service' },
  { label: 'About OpusByte', target: '#about', tag: 'Company' },
  { label: 'Our Methodology', target: '#process', tag: 'Process' },
  { label: 'Technology Stack', target: '#technologies', tag: 'Tech' },
  { label: 'Case Studies & Portfolio', target: '#portfolio', tag: 'Work' },
  { label: 'Our Team', target: '#team', tag: 'Team' },
  { label: 'Insights & Blog', target: '#blog', tag: 'Insights' },
  { label: 'Contact & Consultation', target: '#footer', tag: 'Contact' }
];

export default function Header({ theme, onToggleTheme, onOpenMobileMenu }) {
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

      const scrollPos = window.scrollY + 180;
      for (const item of sectionMap) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveNav(item.nav);
          return;
        }
      }
      setActiveNav('home');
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
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
              <img src="/Logo.svg" alt="OpusByte Logo" className="header-logo-img" />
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
                    <li><a href="#services" onClick={() => setActiveNav('services')}>Custom Software Development</a></li>
                    <li><a href="#services" onClick={() => setActiveNav('services')}>Web &amp; Mobile Applications</a></li>
                    <li><a href="#services" onClick={() => setActiveNav('services')}>AI &amp; Intelligent Automation</a></li>
                    <li><a href="#services" onClick={() => setActiveNav('services')}>Cloud Transformation</a></li>
                    <li><a href="#services" onClick={() => setActiveNav('services')}>Legacy Modernization</a></li>
                    <li><a href="#services" onClick={() => setActiveNav('services')}>API &amp; System Integration</a></li>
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
              <button
                className="theme-toggle-btn"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`}
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                <span className="theme-toggle-label">
                  {theme === 'dark' ? 'Light' : 'Dark'}
                </span>
              </button>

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
