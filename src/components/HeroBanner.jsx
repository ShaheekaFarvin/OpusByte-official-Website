import React, { useState } from 'react';
import {
  ArrowUpRight,
  Play,
  CheckCircle2,
  Cpu,
  Cloud,
  Rocket,
  Box,
  Mouse,
  Sparkles,
  ShieldCheck,
  Users
} from 'lucide-react';

export default function HeroBanner({ onOpenVideo }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      className="banner-three"
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient Light Rays ("Light Velicham") */}
      <div className="hero-light-stage" aria-hidden="true">
        <div className="light-beam light-beam-1" />
        <div className="light-beam light-beam-2" />
        <div className="light-orb light-orb-left" />
        <div className="light-orb light-orb-right" />
        <svg
          className="hero-light-waves"
          viewBox="0 0 1440 420"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-80 350C240 210 520 400 840 260C1140 130 1320 260 1520 140"
            stroke="url(#heroWaveGrad1)"
            strokeWidth="2.5"
          />
          <path
            d="M-80 385C280 260 560 420 880 295C1180 175 1340 300 1520 190"
            stroke="url(#heroWaveGrad2)"
            strokeWidth="1.5"
          />
          <defs>
            <linearGradient id="heroWaveGrad1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--thm-accent)" stopOpacity="0" />
              <stop offset="45%" stopColor="var(--thm-accent)" stopOpacity="0.55" />
              <stop offset="100%" stopColor="var(--thm-accent)" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heroWaveGrad2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--thm-accent)" stopOpacity="0" />
              <stop offset="60%" stopColor="var(--thm-accent)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="var(--thm-accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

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

            <a href="#services" className="hero-scroll-hint">
              <Mouse size={15} />
              <span>Scroll Down</span>
            </a>
          </div>

          {/* Right 3D Interactive Visual Stage */}
          <div className="banner-3d-wrapper">
            <div
              className="hero-3d-scene"
              style={{
                transform: `perspective(1100px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`
              }}
            >
              {/* Glowing Neural Backdrop Card */}
              <div className="hero-backdrop-grid" aria-hidden="true" />

              {/* Glowing Orbit Rings */}
              <div className="hero-orbit-ring ring-outer" />
              <div className="hero-orbit-ring ring-inner" />

              {/* Central 3D Laptop with Collaborative Team Visual Inside */}
              <div className="hero-3d-laptop">
                <div className="laptop-screen">
                  <div className="laptop-screen-topbar">
                    <span className="dot red" />
                    <span className="dot yellow" />
                    <span className="dot green" />
                    <span className="screen-file">opusbyte.workspace</span>
                  </div>
                  <div className="laptop-screen-photo-wrap">
                    <img
                      src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85"
                      alt="OpusByte Engineering Team Collaborating"
                      className="laptop-collab-img"
                    />
                    <div className="laptop-photo-overlay" />
                    <div className="laptop-live-status">
                      <span className="status-pulse" />
                      <Users size={11} />
                      <span>Team Sync · Live</span>
                    </div>
                  </div>
                </div>
                <div className="laptop-keyboard-base" />
              </div>

              {/* 3D Pedestal Platform */}
              <div className="hero-3d-pedestal">
                <div className="pedestal-glow" />
              </div>

              {/* Dedicated Foreground Layer so Cloud Native & tiles ALWAYS render in front */}
              <div className="hero-float-layer">
                <div className="hero-float-tile tile-cube-top float-bob-y">
                  <Box size={20} />
                </div>

                <div className="hero-float-tile tile-cloud float-bob-x">
                  <Cloud size={17} />
                  <span>Cloud Native</span>
                </div>

                <div className="hero-float-tile tile-ai float-bob-y">
                  <Sparkles size={14} className="ai-spark" />
                  <span className="ai-glyph">AI</span>
                </div>

                <div className="hero-float-tile tile-rocket float-bob-x">
                  <Rocket size={18} />
                </div>
              </div>
            </div>

            {/* Docked Bottom Metrics Bar */}
            <div className="hero-metrics-dock">
              <div className="hero-floating-stat">
                <div className="stat-icon-box">
                  <CheckCircle2 size={18} />
                </div>
                <div className="stat-text">
                  <h4>99.9%</h4>
                  <p>Enterprise Scalability &amp; SLA</p>
                </div>
              </div>

              <div className="hero-floating-stat">
                <div className="stat-icon-box">
                  <ShieldCheck size={18} />
                </div>
                <div className="stat-text">
                  <h4>100+</h4>
                  <p>Cloud &amp; AI Deployments</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
