import React from 'react';
import {
  ArrowUpRight,
  Play,
  Cpu
} from 'lucide-react';

export default function HeroBanner({ onOpenVideo }) {
  return (
    <section className="banner-three" id="hero">
      <div className="container">
        <div className="banner-three-grid">
          {/* Left Content Column */}
          <div className="banner-content">
            <div className="hero-badge">
              <Cpu size={14} className="badge-accent-icon" />
              <span>Technology Solutions &amp; AI Innovation</span>
            </div>

            <h1>
              Transform Ideas Into{' '}
              <span className="text-glow-accent">Impactful</span> Digital Products
            </h1>

            <p className="hero-desc">
              We combine software engineering excellence, cloud technologies, and artificial intelligence to deliver innovative solutions that drive growth, efficiency, and long-term success.
            </p>

            <div className="banner-btn-group">
              <a href="#services" className="thm-btn">
                Explore Services <ArrowUpRight size={16} />
              </a>

              <div className="video-trigger-btn" onClick={onOpenVideo}>
                <div className="play-pulse-circle">
                  <Play size={16} fill="currentColor" />
                </div>
                <div className="video-btn-text">
                  <span className="label">Watch Company</span>
                  <span className="title">Overview Video</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Overlapping Dual-Photo Showcase + Green-Border Stat Boxes */}
          <div className="hero-visual-stack">
            <div className="hero-overlap-gallery">
              <div className="hero-overlap-primary card-3d">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=85"
                  alt="OpusByte Engineering Team Collaborating"
                />
              </div>

              <div className="hero-overlap-secondary card-3d">
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=85"
                  alt="Software Engineers Designing Scalable Systems"
                />
              </div>
            </div>

            {/* Stat Boxes Matching AboutSection's Green Left-Border Box Style */}
            <div className="hero-stats-row">
              <div className="hero-stat-box card-3d">
                <h3>99.9%</h3>
                <p>Enterprise Scalability &amp; SLA</p>
              </div>

              <div className="hero-stat-box card-3d">
                <h3>100+</h3>
                <p>Cloud &amp; AI Deployments</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
