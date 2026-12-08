import React from 'react';
import { X, Phone, Mail, Linkedin, Twitter, Github, Youtube, Sun, Moon } from 'lucide-react';

export default function MobileDrawer({ theme, onToggleTheme, isOpen, onClose }) {
  return (
    <>
      <div
        className={`mobile-drawer-overlay ${isOpen ? 'active' : ''}`}
        onClick={onClose}
      />
      <div className={`mobile-drawer-panel ${isOpen ? 'active' : ''}`}>
        <div>
          <div className="mobile-drawer-header">
            <a href="#" className="header-logo" style={{ color: '#fff' }}>
              <img src="/Logo.svg" alt="OpusByte Logo" className="header-logo-img" />
              <span>OpusByte</span>
            </a>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button
                className="theme-toggle-btn mobile-theme-btn"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <button
                onClick={onClose}
                style={{ color: '#fff', fontSize: '24px' }}
                aria-label="Close Menu"
              >
                <X size={22} />
              </button>
            </div>
          </div>

          <nav className="mobile-nav-list">
            <a href="#hero" onClick={onClose}>Home</a>
            <a href="#about" onClick={onClose}>About Us</a>
            <a href="#services" onClick={onClose}>Services & Solutions</a>
            <a href="#portfolio" onClick={onClose}>Case Studies</a>
            <a href="#process" onClick={onClose}>Methodology</a>
            <a href="#team" onClick={onClose}>Leadership</a>
            <a href="#testimonials" onClick={onClose}>Client Reviews</a>
            <a href="#blog" onClick={onClose}>Tech Insights</a>
            <a href="#footer" onClick={onClose}>Contact</a>
          </nav>
        </div>

        <div style={{ marginTop: '32px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px', fontSize: '13.5px', color: '#bbb' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Phone size={14} color="var(--thm-accent)" />
              <a href="tel:18005550198" style={{ color: '#fff' }}>+1 (800) 555-0198</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Mail size={14} color="var(--thm-accent)" />
              <a href="mailto:contact@opusbyte.com" style={{ color: '#fff' }}>contact@opusbyte.com</a>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <a href="#" className="mobile-social-icon" aria-label="LinkedIn">
              <Linkedin size={15} />
            </a>
            <a href="#" className="mobile-social-icon" aria-label="GitHub">
              <Github size={15} />
            </a>
            <a href="#" className="mobile-social-icon" aria-label="Twitter">
              <Twitter size={15} />
            </a>
            <a href="#" className="mobile-social-icon" aria-label="YouTube">
              <Youtube size={15} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
