import React, { useEffect, useRef } from 'react';
import {
  ReactIcon,
  TypeScriptIcon,
  PythonIcon,
  NodeJsIcon,
  FlutterIcon,
  PostgresIcon,
  SwiftIcon,
  GoIcon,
  AwsIcon,
  AzureIcon,
  GcpIcon,
  KubernetesIcon,
  OpenAiIcon,
  PyTorchIcon,
  TerraformIcon,
  RedisIcon
} from './TechBrandIcons';

const allTechnologies = [
  { name: 'React & Next.js', category: 'Frontend Framework', icon: ReactIcon },
  { name: 'TypeScript', category: 'Typed Core Language', icon: TypeScriptIcon },
  { name: 'Python & FastAPI', category: 'Backend & AI Systems', icon: PythonIcon },
  { name: 'Node.js & Express', category: 'Server Architecture', icon: NodeJsIcon },
  { name: 'Flutter & React Native', category: 'Cross-Platform Mobile', icon: FlutterIcon },
  { name: 'PostgreSQL & MongoDB', category: 'Relational & NoSQL', icon: PostgresIcon },
  { name: 'Swift & Kotlin', category: 'Native Mobile Engineering', icon: SwiftIcon },
  { name: 'Go & Microservices', category: 'High-Concurrency Systems', icon: GoIcon },
  { name: 'Amazon Web Services (AWS)', category: 'Cloud Infrastructure', icon: AwsIcon },
  { name: 'Microsoft Azure', category: 'Enterprise Cloud', icon: AzureIcon },
  { name: 'Google Cloud Platform (GCP)', category: 'Cloud & AI Platform', icon: GcpIcon },
  { name: 'Kubernetes & Docker', category: 'Container Orchestration', icon: KubernetesIcon },
  { name: 'Artificial Intelligence & OpenAI', category: 'Intelligent Automation', icon: OpenAiIcon },
  { name: 'PyTorch & TensorFlow', category: 'Machine Learning Models', icon: PyTorchIcon },
  { name: 'Terraform & CI/CD Pipelines', category: 'Infrastructure as Code', icon: TerraformIcon },
  { name: 'Redis & Apache Kafka', category: 'Caching & Event Streaming', icon: RedisIcon }
];

const domainHighlights = [
  { label: 'Cloud Transformation', desc: 'AWS, Azure, GCP & Kubernetes', icon: AzureIcon },
  { label: 'AI & Machine Learning', desc: 'OpenAI, PyTorch, TensorFlow & LLMs', icon: OpenAiIcon },
  { label: 'Modern Web & Mobile', desc: 'React, Next.js, TypeScript & Flutter', icon: ReactIcon },
  { label: 'Enterprise Systems', desc: 'PostgreSQL, Microservices & Docker', icon: KubernetesIcon }
];

export default function BrandMarquee() {
  const viewport = useRef(null);
  const drag = useRef(null);
  const hovered = useRef(false);

  useEffect(() => {
    const row = viewport.current;
    const track = row.firstElementChild;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let frame;
    let last = 0;
    let fraction = 0;
    let settle;

    // Keep a spare track on either side for uninterrupted left/right scrolling.
    const resize = new ResizeObserver(() => {
      const next = track.offsetWidth;
      if (next && next !== width) {
        row.scrollLeft = width ? (row.scrollLeft * next) / width : next;
        width = next;
      }
    });
    resize.observe(track);

    const recenter = () => {
      if (!width || drag.current) return;
      if (row.scrollLeft < width * 0.5) row.scrollLeft += width;
      else if (row.scrollLeft > width * 1.5) row.scrollLeft -= width;
    };

    const onScroll = () => {
      if (hovered.current || drag.current || reduced.matches) {
        clearTimeout(settle);
        settle = setTimeout(recenter, 180);
      }
    };

    const tick = (now) => {
      const elapsed = last ? Math.min(50, now - last) : 0;
      last = now;
      if (width && !hovered.current && !drag.current) {
        // Match the original 40s linear marquee speed.
        fraction += (elapsed * width) / 40000;
        if (fraction >= 1) {
          row.scrollLeft += Math.floor(fraction);
          fraction %= 1;
          recenter();
        }
      }
      frame = requestAnimationFrame(tick);
    };

    let visible = false;
    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !reduced.matches) frame = requestAnimationFrame(tick);
    };

    const onWheel = (e) => {
      if (!hovered.current) return;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (!delta) return;
      e.preventDefault();
      row.scrollLeft += delta;
      clearTimeout(settle);
      settle = setTimeout(recenter, 180);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(row);
    reduced.addEventListener('change', sync);
    row.addEventListener('scroll', onScroll, { passive: true });
    row.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      observer.disconnect();
      resize.disconnect();
      clearTimeout(settle);
      cancelAnimationFrame(frame);
      reduced.removeEventListener('change', sync);
      row.removeEventListener('scroll', onScroll);
      row.removeEventListener('wheel', onWheel);
    };
  }, []);

  const startDrag = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
  };

  const moveDrag = (e) => {
    if (!drag.current || !(e.buttons & 1)) return;
    const dx = e.clientX - drag.current.x;
    const row = e.currentTarget;
    if (!row.hasPointerCapture(e.pointerId)) {
      if (Math.abs(dx) < 6) return;
      row.setPointerCapture(e.pointerId);
      row.classList.add('is-dragging');
    }
    row.scrollLeft = drag.current.left - dx;
  };

  const stopDrag = () => {
    drag.current = null;
    viewport.current?.classList.remove('is-dragging');
  };

  return (
    <section className="technologies-section" id="technologies">
      <div className="container">
        {/* Section Title */}
        <div className="sec-title text-center" style={{ marginBottom: '28px' }}>
          <h2>
            Our <span className="text-glow-accent">Technology Stack</span> &amp; Ecosystem
          </h2>
          <p className="sec-subtitle">
             We bring together trusted technologies and modern tools to create powerful digital solutions for your business
          </p>
        </div>

        {/* Domain Highlights Cards */}
        <div className="tech-highlights-grid">
          {domainHighlights.map((dh, idx) => {
            const Icon = dh.icon;
            return (
              <div key={idx} className="tech-highlight-pill card-3d">
                <div className="tech-highlight-icon">
                  <Icon />
                </div>
                <div>
                  <strong>{dh.label}</strong>
                  <p>{dh.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Single Combined Horizontal Infinite Marquee Row (supports left/right scrolling) */}
      <div
        className="tech-marquee-wrapper"
        role="region"
        aria-label="Technology stack"
        onMouseEnter={() => {
          hovered.current = true;
        }}
        onMouseLeave={() => {
          hovered.current = false;
        }}
      >
        <div
          className="tech-marquee-row"
          ref={viewport}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={stopDrag}
          onPointerCancel={stopDrag}
          onLostPointerCapture={stopDrag}
          onPointerLeave={stopDrag}
        >
          {[-1, 0, 1].map((copy) => (
            <div className="tech-marquee-track" key={copy} aria-hidden={copy !== 0}>
              {allTechnologies.map((t, i) => {
                const Icon = t.icon;
                return (
                  <div key={`tech-${copy}-${i}`} className="tech-card-item">
                    <div className="tech-icon-box">
                      <Icon />
                    </div>
                    <div className="tech-info">
                      <span className="tech-name">{t.name}</span>
                      <span className="tech-category">{t.category}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
