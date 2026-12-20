import React, { useState } from 'react';
import { contactEmail } from '../contact';
import { allServices } from '../services';
import {
  ArrowUpRight,
  Check,
  UserRound,
  MapPin,
  Phone,
  Mail,
  Linkedin,
  Github,
  Twitter,
  Youtube
} from 'lucide-react';

const inquiryTopics = ['Web & Mobile', 'AI & Automation', 'Cloud & DevOps', 'Modernization'];

export default function Footer() {
  const [selectedTopic, setSelectedTopic] = useState(inquiryTopics[0]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = 'Proposal request: ' + selectedTopic;
    const body = [
      'Name: ' + data.get('fullName').trim(),
      'Email: ' + data.get('email').trim(),
      'Project focus: ' + selectedTopic,
      '',
      data.get('message').trim()
    ].join('\r\n');

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <footer className="footer-three" id="footer">
      <div className="container">
        <form className="footer-quote-box" onSubmit={handleSubmit} aria-labelledby="proposal-title">
          <div className="quote-box-text">
            <h2 id="proposal-title">Let&apos;s build something <span>extraordinary.</span></h2>
            <p>Tell us what you have in mind so we can tailor a proposal to your goals.</p>
            <fieldset className="quote-topics">
              <legend>Project focus</legend>
              <div className="quote-topic-chips">
                {inquiryTopics.map((topic) => (
                  <label key={topic} className="topic-chip">
                    <input
                      type="radio"
                      name="focus"
                      value={topic}
                      checked={selectedTopic === topic}
                      onChange={() => setSelectedTopic(topic)}
                    />
                    <span><Check size={14} aria-hidden="true" />{topic}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="quote-form-panel">
            <div className="quote-focus-summary">
              <span id="proposal-focus-label">Project focus</span>
              <output aria-labelledby="proposal-focus-label">
                <Check size={15} aria-hidden="true" />
                {selectedTopic}
              </output>
            </div>
            <div className="quote-contact-row">
              <label className="quote-field">
                <span>Full name <b aria-hidden="true">*</b></span>
                <span className="quote-control">
                  <UserRound size={17} aria-hidden="true" />
                  <input name="fullName" autoComplete="name" placeholder="Your name" maxLength={120} required />
                </span>
              </label>
              <label className="quote-field">
                <span>Email address <b aria-hidden="true">*</b></span>
                <span className="quote-control">
                  <Mail size={17} aria-hidden="true" />
                  <input type="email" name="email" autoComplete="email" placeholder="you@company.com" maxLength={254} required />
                </span>
              </label>
            </div>
            <label className="quote-field">
              <span>Project details <b aria-hidden="true">*</b></span>
              <textarea
                name="message"
                maxLength={5000}
                rows={5}
                placeholder="What would you like to build? Share your goals, timeline or any questions."
                required
              />
            </label>
            <div className="quote-actions">
              <button type="submit" className="thm-btn quote-submit-btn" aria-describedby="proposal-note">
                Get a proposal <ArrowUpRight size={19} aria-hidden="true" />
              </button>
              <p id="proposal-note">Review and send your request in your email app.</p>
            </div>
          </div>
        </form>

        {/* 4-Column Main Footer Grid */}
        <div className="footer-main-grid">
          {/* Col 1: Brand & Mission */}
          <div className="footer-widget footer-brand-col">
            <a href="#" className="header-logo footer-logo">
              <img src={`${import.meta.env.BASE_URL}Logo.svg`} alt="OpusByte Logo" className="header-logo-img" />
              <span>OpusByte</span>
            </a>
            <p className="footer-about-text">
              We combine software engineering excellence, cloud technologies, and artificial intelligence to deliver innovative solutions that drive growth, efficiency, and long-term success.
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
              {allServices.slice(0, 3).map(({ id, title }) => (
                <li key={id}><a href="#services">{title}</a></li>
              ))}
            </ul>
          </div>

          {/* Col 3: AI & Cloud */}
          <div className="footer-widget">
            <h3 className="widget-title">AI &amp; Cloud</h3>
            <ul className="footer-links-list">
              {allServices.slice(3).map(({ id, title }) => (
                <li key={id}><a href="#services">{title}</a></li>
              ))}
              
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
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="footer-bottom-bar">
          <div className="footer-bottom-left">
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
