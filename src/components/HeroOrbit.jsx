import React, { useEffect, useRef } from 'react';
import { Code2, Globe, Smartphone, Monitor, BrainCircuit, Cloud, Layers, Plug, ShieldCheck } from 'lucide-react';

const TILE_COLORS = {
  '01': '#7c8526',
  '02': '#1f9d92',
  '03': '#6b9a22',
  '04': '#2d7f73',
  '05': '#16a6a0',
  '06': '#3f8f9e',
  '07': '#8a9a2e',
  '08': '#2f7d4a',
  '09': '#5e8f3b',
};

const ICONS = {
  '01': Code2,
  '02': Globe,
  '03': Smartphone,
  '04': Monitor,
  '05': BrainCircuit,
  '06': Cloud,
  '07': Layers,
  '08': Plug,
  '09': ShieldCheck,
};

const TILT_DEG = 26;
const SIN_T = Math.sin((TILT_DEG * Math.PI) / 180);
const COS_T = Math.cos((TILT_DEG * Math.PI) / 180);
const PERSPECTIVE = 900;
const CYCLE_MS = 40000;

/**
 * Services orbit in 3D around the central architecture visual.
 * Positions are written straight to the DOM each frame (no React re-renders).
 */
export default function HeroOrbit({ services, onSelectDetail, imageSrc }) {
  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const cardRefs = useRef([]);
  const st = useRef({ angle: 0, paused: false, last: 0, w: 560, rPct: 34, raf: 0 });

  useEffect(() => {
    const stage = stageRef.current;
    const ring = ringRef.current;
    const s = st.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const measure = () => {
      s.w = stage.clientWidth;
      s.rPct = s.w < 600 ? 38 : 49;
      const ell = ring.querySelector('ellipse');
      ell.setAttribute('rx', s.rPct);
      ell.setAttribute('ry', (s.rPct * SIN_T).toFixed(2));
    };

    const layout = () => {
      const R = (s.rPct / 100) * s.w;
      const n = services.length;
      for (let i = 0; i < n; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const a = s.angle + (i / n) * Math.PI * 2;
        const zc = R * Math.cos(a);           // depth before tilt
        const x = R * Math.sin(a);
        const y = zc * SIN_T;                 // front of ring sits lower
        const z = zc * COS_T;                 // toward viewer = positive
        const scale = PERSPECTIVE / (PERSPECTIVE - z);
        const t = (z + R) / (2 * R);          // 0 = back, 1 = front
        el.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = (0.28 + 0.72 * t).toFixed(3);
        el.style.zIndex = t < 0.5 ? 10 : 60;
      }
    };

    measure();
    const ro = new ResizeObserver(() => { measure(); layout(); });
    ro.observe(stage);

    let visible = true;
    const frame = (now) => {
      if (!visible) { s.raf = 0; s.last = 0; return; }
      if (!s.last) s.last = now;
      const dt = now - s.last;
      s.last = now;
      if (!s.paused) s.angle += (dt / CYCLE_MS) * Math.PI * 2;
      layout();
      s.raf = requestAnimationFrame(frame);
    };

    if (reduce) {
      layout();
    } else {
      s.raf = requestAnimationFrame(frame);
    }

    // Only animate while the hero is on screen, so scrolling the rest of the page stays smooth
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduce && !s.raf) s.raf = requestAnimationFrame(frame);
    }, { threshold: 0 });
    io.observe(stage);

    return () => {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
      s.last = 0;
      io.disconnect();
      ro.disconnect();
    };
  }, [services]);

  const pause = () => { st.current.paused = true; };
  const resume = () => { st.current.paused = false; };

  const handleMove = (e) => {
    const r = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    stageRef.current.style.setProperty('--tx', (px * 8).toFixed(2));
    stageRef.current.style.setProperty('--ty', (-py * 6).toFixed(2));
  };

  const handleLeave = () => {
    resume();
    stageRef.current.style.setProperty('--tx', 0);
    stageRef.current.style.setProperty('--ty', 0);
  };

  return (
    <div
      className="hero-orbit"
      ref={stageRef}
      onMouseEnter={pause}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="hero-orbit-tilt">
        <svg className="hero-orbit-ring" ref={ringRef} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <ellipse cx="50" cy="50" rx="49" ry="24.5" fill="none" stroke="#7c8526" strokeOpacity="0.28" strokeWidth="0.35" strokeDasharray="1.2 1.6" vectorEffect="non-scaling-stroke" />
          <ellipse cx="50" cy="50" rx="24" ry="7.5" fill="none" stroke="#ccd933" strokeOpacity="0.2" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="hero-orbit-core">
          <img className="hero-core-img" src={imageSrc} alt="Enterprise Cloud and AI Architecture Visualization" />
        </div>

        {services.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className="orbit-card"
            aria-label={item.short}
            title={item.short}
            style={{ '--tile': TILE_COLORS[item.num] }}
            ref={(el) => { cardRefs.current[i] = el; }}
            onFocus={pause}
            onBlur={resume}
            onClick={() =>
              onSelectDetail?.({
                badge: `Service ${item.num}`,
                title: item.title,
                description: item.desc,
                highlights: item.tags
              })
            }
          >
            <span className="orbit-tile">
              {React.createElement(ICONS[item.num], { size: 24, strokeWidth: 2, 'aria-hidden': true })}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
