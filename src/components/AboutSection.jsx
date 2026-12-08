import React from 'react';
import {
  CheckCircle,
  Award,
  Cpu,
  ArrowUpRight,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="about-three" id="about">
      <div className="section-ambient-glow about-glow" aria-hidden="true" />

      <div className="container">
        <div className="about-three-grid">
          {/* Left Collage Column */}
          <div className="about-collage-wrapper">
            <div className="collage-col-left">
              <div className="collage-img-card card-3d" style={{ height: '225px' }}>
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80"
                  alt="Software Engineering Team Collaborating"
                />
              </div>
              <div className="collage-img-card card-3d" style={{ height: '225px' }}>
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80"
                  alt="Data Architecture and Real-Time Telemetry"
                />
              </div>
            </div>

            <div className="collage-col-right">
              <div className="collage-img-card card-3d" style={{ height: '225px' }}>
                <img
                  src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=700&q=80"
                  alt="Cloud Native Infrastructure Monitoring"
                />
              </div>
              <div className="collage-img-card card-3d" style={{ height: '225px' }}>
                <img
                  src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=700&q=80"
                  alt="AI Product Architecture Strategy"
                />
              </div>
            </div>

            {/* Dead-Center Floating Circular Badge Across All 4 Images */}
            <div className="about-exp-badge-center">
              <div className="about-exp-badge float-bob-y">
                <span className="years">100%</span>
                <span className="label">Future-Ready</span>
              </div>
            </div>

            {/* Bottom-Right Projects Delivered Pill */}
            <div className="about-projects-pill float-bob-x">
              <div className="pill-icon">
                <TrendingUp size={19} />
              </div>
              <div>
                <strong>100+</strong>
                <span>Projects Delivered</span>
              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="about-content">
            <div className="sec-title">
              <div className="sub-title">
                <h4>About OpusByte</h4>
              </div>
              <h2>
                A Catalyst for <span className="text-glow-accent">Innovation &amp;</span> Business Transformation
              </h2>
            </div>

            <p className="about-desc secondary">
              We partner with ambitious organizations to build scalable digital products, modernize core systems, and embed AI that drives measurable growth.
            </p>

            {/* Stats Row */}
            <div className="about-stats-row">
              <div className="about-stat-box card-3d">
                <div className="about-stat-icon">
                  <Award size={21} />
                </div>
                <div className="about-stat-text">
                  <h3>Enterprise Solutions</h3>
                  <p>Delivered with 100% Precision</p>
                </div>
              </div>

              <div className="about-stat-box card-3d">
                <div className="about-stat-icon">
                  <Cpu size={21} />
                </div>
                <div className="about-stat-text">
                  <h3>Cloud &amp; AI Focus</h3>
                  <p>Intelligent, Scalable Architectures</p>
                </div>
              </div>
            </div>

            {/* Checklist */}
            <div className="about-feature-list">
              <div className="about-feature-item">
                <CheckCircle size={19} />
                <span>Full-Spectrum Expertise: Web, Mobile, Desktop, Cloud &amp; AI</span>
              </div>
              <div className="about-feature-item">
                <CheckCircle size={19} />
                <span>Legacy Modernization Without Disrupting Business Continuity</span>
              </div>
              <div className="about-feature-item">
                <ShieldCheck size={19} />
                <span>Enterprise-Grade Security, High Performance &amp; SLA Guarantees</span>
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
