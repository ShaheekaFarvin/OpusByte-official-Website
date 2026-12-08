import React, { useState } from 'react';
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Github,
  Twitter,
  Youtube,
  Sparkles,
  CheckCircle2,
  Clock
} from 'lucide-react';

const inquiryTopics = ['Web & Mobile', 'AI & Automation', 'Cloud & DevOps', 'Modernization'];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('Web & Mobile');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
      setEmail('');
    }
  };

  return (
    <footer className="footer-three" id="footer">
      {/* Top Glowing Light Horizon */}
      <div className="footer-horizon-glow" aria-hidden="true" />
      <div className="footer-ambient-orb" aria-hidden="true" />

      <div className="container">
        {/* Upgraded Attractive 3D "Get In Touch" Consultation Card */}
        <div className="footer-quote-box card-3d">
          <div className="quote-box-glow-sweep" aria-hidden="true" />

          <div className="quote-box-text">
            <div className="quote-badges-row">
              <div className="footer-pill-badge">
                <Sparkles size={13} />
                <span>Get In Touch</span>
              </div>
              <div className="footer-availability-badge">
                <span className="avail-dot" />
                <Clock size={12} />
                <span>Architects Online · Reply &lt; 2h</span>
              </div>
            </div>

            <h2>
              Let&apos;s Build Something <span className="text-glow-accent">Extraordinary</span> Together
            </h2>
            <p>
              Select your focus area and drop your business email—our solutions architects will send a tailored roadmap.
            </p>

            {/* Interactive Topic Chips */}
            <div className="quote-topic-chips">
              {inquiryTopics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className={`topic-chip ${selectedTopic === topic ? 'active' : ''}`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="quote-form-panel">
            <div className="quote-form-label">
              Selected Focus: <strong>{selectedTopic}</strong>
            </div>
            <div className="quote-form-flex">
              <div className="quote-input-group">
                <Mail size={17} className="quote-input-icon" />
                <input
                  type="email"
                  placeholder="Enter your business email..."
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="quote-input"
                />
              </div>
              <button type="submit" className="thm-btn quote-submit-btn">
                {submitted ? (
                  <>
                    Inquiry Sent <CheckCircle2 size={16} />
                  </>
                ) : (
                  <>
                    Get A Proposal <ArrowUpRight size={16} />
                  </>
                )}
              </button>
            </div>
            <span className="quote-form-note">
              Free 30-min architecture consultation · NDA-protected
            </span>
          </form>
        </div>

        {/* 4-Column Main Footer Grid */}
        <div className="footer-main-grid">
          {/* Col 1: Brand & Mission */}
          <div className="footer-widget footer-brand-col">
            <a href="#" className="header-logo footer-logo">
              <img src="/Logo.svg" alt="OpusByte Logo" className="header-logo-img" />
              <span>OpusByte</span>
            </a>
            <p className="footer-about-text">
              A technology solutions company dedicated to transforming ambitious ideas into scalable digital products, cloud platforms, and intelligent AI systems.
            </p>
            <div className="footer-social-links">
              <a href="#" aria-label="LinkedIn"><Linkedin size={16} /></a>
              <a href="#" aria-label="GitHub"><Github size={16} /></a>
              <a href="#" aria-label="Twitter"><Twitter size={16} /></a>
              <a href="#" aria-label="YouTube"><Youtube size={16} /></a>
            </div>
          </div>

          {/* Col 2: Core Services */}
          <div className="footer-widget">
            <h3 className="widget-title">Core Services</h3>
            <ul className="footer-links-list">
              <li><a href="#services">Custom Software Development</a></li>
              <li><a href="#services">Web Application Development</a></li>
              <li><a href="#services">Mobile Application Development</a></li>
              <li><a href="#services">Desktop Software Solutions</a></li>
              <li><a href="#services">AI Integration &amp; Automation</a></li>
            </ul>
          </div>

          {/* Col 3: Cloud & Systems */}
          <div className="footer-widget">
            <h3 className="widget-title">Cloud &amp; Systems</h3>
            <ul className="footer-links-list">
              <li><a href="#services">Cloud Migration &amp; Cloud-Native</a></li>
              <li><a href="#services">Legacy System Modernization</a></li>
              <li><a href="#services">API &amp; System Integration</a></li>
              <li><a href="#services">Maintenance &amp; Support</a></li>
              <li><a href="#portfolio">Case Studies &amp; Deliverables</a></li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="footer-widget">
            <h3 className="widget-title">Contact OpusByte</h3>
            <ul className="footer-contact-info">
              <li>
                <span className="contact-icon-chip"><MapPin size={15} /></span>
                <span>100 Innovation Way, Suite 400, Technology Corridor, NY 10001</span>
              </li>
              <li>
                <span className="contact-icon-chip"><Phone size={15} /></span>
                <a href="tel:18005550198">+1 (800) 555-0198</a>
              </li>
              <li>
                <span className="contact-icon-chip"><Mail size={15} /></span>
                <a href="mailto:contact@opusbyte.com">contact@opusbyte.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Status Bar */}
        <div className="footer-bottom-bar">
          <div className="footer-bottom-left">
            <span className="footer-status-dot" />
            <p>
              © 2026 <strong>OpusByte</strong>. Driven by innovation, guided by quality.
            </p>
          </div>
          <div className="footer-legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Security &amp; Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
