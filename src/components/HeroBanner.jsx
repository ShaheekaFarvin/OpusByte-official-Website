import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Play,
  CheckCircle2,
  Cpu,
  Mouse,
  ShieldCheck,
  Activity
} from 'lucide-react';

export default function HeroBanner({ onOpenVideo }) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = Math.min(window.scrollY, 600);
      setScrollOffset(y * 0.08);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x, y });
  };

  const handleMouseLeave = () => {
    setPointer({ x: 0, y: 0 });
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

          {/* Right Multi-Plane 3D Parallax Showcase */}
          <div className="hero-parallax-stage">
            {/* Back Ambient Frame */}
            <div
              className="parallax-back-glow"
              style={{
                transform: `translate3d(${pointer.x * -14}px, ${pointer.y * -14 - scrollOffset * 0.4}px, 0)`
              }}
              aria-hidden="true"
            />

            {/* Main Primary Photo Plane */}
            <div
              className="parallax-main-frame card-3d"
              style={{
                transform: `perspective(1200px) rotateY(${pointer.x * 8}deg) rotateX(${pointer.y * -8}deg) translateY(${-scrollOffset * 0.5}px)`
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=85"
                alt="OpusByte Engineering Team Collaborating"
                className="parallax-main-img"
              />
              <div className="parallax-img-vignette" />
            </div>

            {/* Mid-Layer Top-Right Architecture Card */}
            <div
              className="parallax-layer-card parallax-card-top"
              style={{
                transform: `translate3d(${pointer.x * 22}px, ${pointer.y * 18 - scrollOffset * 0.9}px, 40px)`
              }}
            >
              <div className="p-card-icon">
                <Activity size={17} />
              </div>
              <div>
                <span className="p-card-kicker">Cloud &amp; AI Core</span>
                <strong>Real-Time Delivery</strong>
              </div>
            </div>

            {/* Foreground Bottom-Left Metrics Plane */}
            <div
              className="parallax-layer-card parallax-card-bottom"
              style={{
                transform: `translate3d(${pointer.x * 28}px, ${pointer.y * 24 + scrollOffset * 0.45}px, 60px)`
              }}
            >
              <div className="parallax-stat-pair">
                <div className="p-stat-item">
                  <div className="stat-icon-box">
                    <CheckCircle2 size={17} />
                  </div>
                  <div className="stat-text">
                    <h4>99.9%</h4>
                    <p>Enterprise SLA</p>
                  </div>
                </div>
                <div className="p-stat-divider" />
                <div className="p-stat-item">
                  <div className="stat-icon-box">
                    <ShieldCheck size={17} />
                  </div>
                  <div className="stat-text">
                    <h4>100+</h4>
                    <p>Deployments</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
