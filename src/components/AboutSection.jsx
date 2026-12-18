import React from 'react';
import {
  BriefcaseBusiness,
  CheckCircle,
  ArrowUpRight,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="about-three" id="about">
      <div className="container">
        <div className="about-three-grid">
          {/* Left Collage Column */}
          <div className="about-collage-wrapper">
            <div className="collage-col-left">
              <div className="collage-img-card card-3d" style={{ height: '225px' }}>
                <img
                  loading="lazy" decoding="async"
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80"
                  alt="Software Engineering Team Collaborating"
                />
              </div>
              <div className="collage-img-card card-3d" style={{ height: '225px' }}>
                <img
                  loading="lazy" decoding="async"
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80"
                  alt="Data Architecture and Real-Time Telemetry"
                />
              </div>
            </div>

            <div className="collage-col-right">
              <div className="collage-img-card card-3d" style={{ height: '225px' }}>
                <img
                  loading="lazy" decoding="async"
                  src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=700&q=80"
                  alt="Cloud Native Infrastructure Monitoring"
                />
              </div>
              <div className="collage-img-card card-3d" style={{ height: '225px' }}>
                <img
                  loading="lazy" decoding="async"
                  src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=700&q=80"
                  alt="AI Product Architecture Strategy"
                />
              </div>
            </div>

            {/* Dead-Center Circular Badge Across All 4 Images */}
            <div className="about-exp-badge-center">
              <div className="about-exp-badge float-bob-y">
                <span className="years">100%</span>
                <span className="label">Future-Ready</span>
              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="about-content">
            <div className="sec-title">
              <h2>
                Building Better Businesses with <span className="text-glow-accent">Technology</span>
              </h2>
            </div>

            <p className="about-desc secondary">
              We help businesses build powerful digital solutions, improve existing systems, and use AI to work smarter, grow faster, and achieve better results.
            </p>

            <div className="about-stats-row">
              <div className="about-stat-box">
                <span className="about-stat-icon" aria-hidden="true">
                  <BriefcaseBusiness size={22} strokeWidth={1.9} />
                </span>
                <div className="about-stat-text">
                  <h3>Built for Your Business</h3>
                  <p>Custom solutions tailored to your needs.</p>
                </div>
              </div>

              <div className="about-stat-box">
                <span className="about-stat-icon" aria-hidden="true">
                  <TrendingUp size={22} strokeWidth={1.9} />
                </span>
                <div className="about-stat-text">
                  <h3>Ready for the Future</h3>
                  <p>Modern technology that grows with you.</p>
                </div>
              </div>
            </div>

            {/* Checklist */}
            <div className="about-feature-list">
              <div className="about-feature-item">
                <CheckCircle size={19} />
                <span>Complete digital solutions - Software, Web, Mobile, Cloud &amp; AI</span>
              </div>
              <div className="about-feature-item">
                <CheckCircle size={19} />
                <span>Simplify operations and improve business efficiency</span>
              </div>
              <div className="about-feature-item">
                <ShieldCheck size={19} />
                <span>Secure, reliable and flexible technology solutions</span>
              </div>
            </div>

            <a href="#services" className="thm-btn">
              Discover Our Services <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
