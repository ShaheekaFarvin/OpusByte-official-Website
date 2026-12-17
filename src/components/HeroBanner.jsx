import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import HeroIllustration from './HeroIllustration';

function HeroTagline() {
  return (
    <div className="hero-tagline">
      <svg className="tagline-hex" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="hex-glass" x2=".7" y2="1">
            <stop stopColor="#a5b712" />
            <stop offset=".24" stopColor="#edfa92" />
            <stop offset=".42" stopColor="#ffffff" stopOpacity=".88" />
            <stop offset=".68" stopColor="#cbd931" stopOpacity=".78" />
            <stop offset="1" stopColor="#89991c" />
          </linearGradient>
          <path id="hex-face" d="M10 21 19 6H45L59 30 45 54H19L5 30 8 24H20L17 30 25 44H39L47 30 39 16H25L22 21Z" />
        </defs>
        <use href="#hex-face" y="4" fill="#74831e" />
        <use href="#hex-face" y="2" fill="#d4e634" />
        <use href="#hex-face" fill="url(#hex-glass)" stroke="#98a928" strokeWidth=".75" />
        <path d="M19 6H45L39 16H25Z M5 30H17L25 44 19 54Z" fill="white" opacity=".42" />
        <path d="M59 30H47L39 44 45 54Z" fill="#667719" opacity=".26" />
        <path d="M11 20 19 7H44 M18 30 25 43H39L46 30" stroke="white" fill="none" />
        <path className="hex-light" pathLength="100" d="M10 21 19 6H45L59 30 45 54H19L5 30 8 24" />
      </svg>
      <span>Your Technology Partner for Growth</span>
    </div>
  );
}

export default function HeroBanner({ onOpenVideo, onSelectDetail }) {
  return (
    <section className="banner-three" id="hero">
      <div className="container">
        <div className="banner-three-grid">
          {/* Left Content Column */}
          <div className="banner-content">
            <HeroTagline />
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

              <button type="button" className="video-trigger-btn" onClick={onOpenVideo}>
                <span className="play-pulse-circle">
                  <Play size={16} fill="currentColor" />
                </span>
                <span className="video-btn-text">
                  <span className="label">Watch Company</span>
                  <span className="title">Overview Video</span>
                </span>
              </button>
            </div>
          </div>

          <HeroIllustration onSelectDetail={onSelectDetail} />
        </div>
      </div>
    </section>
  );
}
