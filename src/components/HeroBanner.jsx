import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Play,
  CheckCircle2,
  Cpu,
  ShieldCheck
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

          {/* Right Overlapping Dual-Image 3D Parallax Showcase */}
          <div className="hero-parallax-stage">
            <div
              className="parallax-back-frame"
              style={{
                transform: `translate3d(${pointer.x * -12}px, ${pointer.y * -12 - scrollOffset * 0.35}px, 0)`
              }}
              aria-hidden="true"
            />

            {/* Primary Main Photo Plane */}
            <div
              className="parallax-main-frame card-3d"
              style={{
                transform: `perspective(1200px) rotateY(${pointer.x * 7}deg) rotateX(${pointer.y * -7}deg) translateY(${-scrollOffset * 0.45}px)`
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=85"
                alt="OpusByte Engineering Team Collaborating"
                className="parallax-main-img"
              />
              <div className="parallax-img-vignette" />
            </div>

            {/* Secondary Overlapping Photo Plane */}
            <div
              className="parallax-secondary-frame card-3d"
              style={{
                transform: `translate3d(${pointer.x * 20}px, ${pointer.y * 16 - scrollOffset * 0.75}px, 45px)`
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=85"
                alt="Software Engineers Designing Scalable Systems"
                className="parallax-secondary-img"
              />
            </div>

            {/* Foreground Bottom-Left Metrics Plane */}
            <div
              className="parallax-layer-card parallax-card-bottom"
              style={{
                transform: `translate3d(${pointer.x * 26}px, ${pointer.y * 20 + scrollOffset * 0.4}px, 60px)`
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
