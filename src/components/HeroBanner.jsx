import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';

export default function HeroBanner({ onOpenVideo }) {
  return (
    <section className="banner-three" id="hero">
      <div className="container">
        <div className="banner-three-grid">
          {/* Left Content Column */}
          <div className="banner-content">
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

          {/* Right Background-Removed 3D Cloud & AI Architecture Visual */}
          <div className="hero-visual-stack">
            <div className="hero-single-showcase">
              <img
                src="/hero-tech-architecture.png"
                alt="Enterprise Cloud and AI Architecture Visualization"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
