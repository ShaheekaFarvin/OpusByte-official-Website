import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { allServices, serviceDetail } from '../services';

function ServiceHeading({ item, mobile = false }) {
  const Title = mobile ? 'span' : 'h3';
  return (
    <>
      <span className="service-card-index">{item.num}</span>
      <Title className="service-card-title">{item.title}</Title>
      <span className="service-photo">
        <img
          src={`${import.meta.env.BASE_URL}services/${item.artwork}.webp`}
          alt=""
          width="800"
          height="720"
          loading="lazy"
          decoding="async"
          draggable="false"
        />
      </span>
    </>
  );
}

function ServiceFlowCard({ item, onSelect, duplicate }) {
  return (
    <div
      className="service-flow-card service-glass"
      role="button"
      tabIndex={duplicate ? -1 : 0}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
    >
      <div className="service-title-row">
        <ServiceHeading item={item} />
      </div>

      <p>
        <strong className="service-tagline">{item.subtitle}</strong>
        {item.description}
      </p>

      <span className="service-card-link">
        <span>View Details</span>
        <ArrowRight size={18} aria-hidden="true" />
      </span>
    </div>
  );
}

function ServicesCarousel({ onSelect }) {
  const viewport = useRef(null);
  const drag = useRef(null);
  const hovered = useRef(false);

  useEffect(() => {
    const row = viewport.current;
    const group = row.firstElementChild;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let frame;
    let last = 0;
    let fraction = 0;
    let settle;

    // Keep a spare copy on either side for uninterrupted scrolling in both directions.
    const resize = new ResizeObserver(() => {
      const next = group.offsetWidth;
      if (next && next !== width) {
        row.scrollLeft = width ? row.scrollLeft * next / width : next;
        width = next;
      }
    });
    resize.observe(group);

    const recenter = () => {
      if (!width || drag.current) return;
      if (row.scrollLeft < width * 0.5) row.scrollLeft += width;
      else if (row.scrollLeft > width * 1.5) row.scrollLeft -= width;
    };
    const onScroll = () => {
      if (hovered.current || reduced.matches) {
        clearTimeout(settle);
        settle = setTimeout(recenter, 180);
      }
    };
    const tick = now => {
      const elapsed = Math.min(50, now - last);
      last = now;
      if (width && !hovered.current) {
        fraction += elapsed * width / 42000;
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
      if (visible && !reduced.matches) frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(row);
    reduced.addEventListener('change', sync);
    row.addEventListener('scroll', onScroll);
    return () => {
      observer.disconnect();
      resize.disconnect();
      clearTimeout(settle);
      cancelAnimationFrame(frame);
      reduced.removeEventListener('change', sync);
      row.removeEventListener('scroll', onScroll);
    };
  }, []);

  const step = direction => {
    const row = viewport.current;
    const stride = row.firstElementChild.offsetWidth / allServices.length;
    row.scrollBy({
      left: direction * stride,
      behavior: hovered.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant'
    });
  };

  const startDrag = e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
  };
  const moveDrag = e => {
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
    viewport.current.classList.remove('is-dragging');
  };

  return (
    <div className="services-marquee-wrapper" role="region" aria-label="Browse services"
      onPointerEnter={e => { if (e.pointerType === 'mouse') hovered.current = true; }}
      onPointerLeave={e => { if (e.pointerType === 'mouse') hovered.current = false; }}
      onKeyDown={e => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        step(e.key === 'ArrowLeft' ? -1 : 1);
      }}>
      <div className="services-marquee-row" ref={viewport}
        onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={stopDrag}
        onPointerCancel={stopDrag} onLostPointerCapture={stopDrag} onPointerLeave={stopDrag}>
        {[-1, 0, 1].map(copy => (
          <div className="services-marquee-group" key={copy} aria-hidden={copy !== 0}>
            {allServices.map(item => (
              <ServiceFlowCard key={item.id} item={item} onSelect={onSelect} duplicate={copy !== 0} />
            ))}
          </div>
        ))}
      </div>
      <div className="services-controls">
        <button type="button" aria-label="Previous service" onClick={() => step(-1)}><ArrowLeft size={20} /></button>
        <button type="button" aria-label="Next service" onClick={() => step(1)}><ArrowRight size={20} /></button>
      </div>
    </div>
  );
}

export default function ServicesSection({ onSelectDetail }) {
  const [openMobileId, setOpenMobileId] = useState(allServices[0]?.id);

  const handleSelect = (item) => {
    onSelectDetail?.(serviceDetail(item));
  };

  const toggleMobileAccordion = (id) => {
    setOpenMobileId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="service-three" id="services">
      <div className="container">
        <div className="sec-title text-center">
          <h2>
            Comprehensive <span className="text-glow-accent">Technology</span> Solutions
          </h2>
          <p className="sec-subtitle">
            From concept to deployment, we provide end-to-end solutions for your digital journey.
          </p>
        </div>
      </div>

      <ServicesCarousel onSelect={handleSelect} />

      {/* Mobile (<= 768px): Interactive Accordion Dropdown List */}
      <div className="container services-mobile-stack">
        {allServices.map((item) => {
          const isOpen = openMobileId === item.id;
          return (
            <div
              key={`mob-acc-${item.id}`}
              className={`service-mobile-accordion-item service-glass ${isOpen ? 'is-open' : ''}`}
            >
              <button
                type="button"
                className="service-title-row service-mobile-trigger"
                aria-expanded={isOpen}
                aria-controls={`service-panel-${item.id}`}
                onClick={() => toggleMobileAccordion(item.id)}
              >
                <ServiceHeading item={item} mobile />
                <span className="service-mobile-chevron">
                  <ChevronDown size={18} />
                </span>
              </button>

              <div className="service-mobile-panel" id={`service-panel-${item.id}`} aria-hidden={!isOpen}>
                <div className="service-mobile-panel-inner">
                  <p>
                    <strong className="service-tagline">{item.subtitle}</strong>
                    {item.description}
                  </p>

                  <div className="service-mobile-tags">
                    {item.highlights.map((tag) => (
                      <span key={tag} className="service-mobile-tag-pill">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="service-card-link"
                    tabIndex={isOpen ? 0 : -1}
                    onClick={() => handleSelect(item)}
                  >
                    <span>View Details</span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
