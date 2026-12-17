import React from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import HeroIllustration from './HeroIllustration';

function HeroTagline() {
  return (
    <div className="hero-tagline">
      <svg className="tagline-pass" viewBox="0 0 36 28" aria-hidden="true">
        <defs>
          <linearGradient id="pass-steel" x2=".4" y2="1">
            <stop stopColor="#135b2a" />
            <stop offset=".38" stopColor="#1b8335" />
            <stop offset=".52" stopColor="#77ce91" />
            <stop offset=".66" stopColor="#1b8335" />
            <stop offset="1" stopColor="#104f26" />
          </linearGradient>
          <clipPath id="pass-brush">
            <path d="M1 14 C3 11 5 10 7 12 C9 14 10 17 11 19
              C17 11 27 3 35 1 C27 6 19 15 13 25
              C11 28 8 27 7 24 C5 19 4 15 1 14Z" />
          </clipPath>
          <linearGradient id="pass-sheen">
            <stop stopColor="white" stopOpacity="0" />
            <stop offset=".5" stopColor="white" stopOpacity=".72" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g clipPath="url(#pass-brush)">
          <path className="pass-ink" pathLength="100" stroke="url(#pass-steel)" strokeWidth="9"
            d="M1 13 Q6 11 10 24 Q22 7 35 1" />
          <rect className="pass-glint" x="-10" width="9" height="28" fill="url(#pass-sheen)" />
        </g>
      </svg>
      <span>Your Technology Partner for Growth</span>
    </div>
  );
}

export default function HeroBanner({ onOpenVideo, onSelectDetail }) {
  return (
    <section className="banner-three" id="hero">
      <svg className="hero-honeycomb" aria-hidden="true">
        <defs>
          <pattern id="hero-hex-net" patternUnits="userSpaceOnUse" width="72" height="41.57">
            <path d="M0 20.785H12L24 0H48L60 20.785H72 M12 20.785L24 41.57H48L60 20.785"
              fill="none" stroke="#849445" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-hex-net)" />
      </svg>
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
