import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import portrait from '../Assets/consultation.webp';
import './CtaBanner.css';

export default function CtaBanner() {
  return (
    <section className="cta-section" aria-labelledby="consultation-title">
      <div className="cta-banner">
        <svg className="cta-pattern" aria-hidden="true" focusable="false">
          <defs>
            <pattern id="cta-pixels" width="42" height="42" patternUnits="userSpaceOnUse">
              <rect width="22" height="22" fill="white" opacity=".07" />
            </pattern>
            <pattern id="cta-highlights" width="294" height="252" patternUnits="userSpaceOnUse">
              <rect x="126" y="42" width="22" height="22" fill="#b6d338" opacity=".1" />
              <rect x="42" y="168" width="22" height="22" fill="#b6d338" opacity=".06" />
              <rect x="252" y="126" width="22" height="22" fill="#b6d338" opacity=".1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-pixels)" />
          <rect className="cta-pulse" width="100%" height="100%" fill="url(#cta-highlights)" />
        </svg>
        <div className="cta-content">
          <p className="cta-eyebrow">Driven by Innovation &amp; Guided by Quality</p>
          <h2 id="consultation-title">
            Ready to Transform Your Ideas Into{' '}
            <span>Impactful Digital Products?</span>
          </h2>
          <a href="#footer" className="cta-button">
            Schedule a Consultation <ArrowUpRight size={22} aria-hidden="true" />
          </a>
        </div>
        <img
          className="cta-portrait"
          src={portrait}
          width="1254"
          height="1254"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
