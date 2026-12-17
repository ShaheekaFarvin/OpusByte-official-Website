import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { allServices, serviceDetail } from '../services';

const serviceRows = [allServices.slice(0, 3), allServices.slice(3)];

function ServiceFlowCard({ item, onSelect, duplicate }) {
  return (
    <div
      className="service-flow-card card-3d"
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
        <span className="service-card-index">{item.num}</span>
        <h3>{item.title}</h3>
      </div>

      <p>
        <strong className="service-tagline">{item.subtitle}</strong>
        {item.description}
      </p>

      <span className="service-card-link">
        <span>View Details</span>
        <ArrowRight size={15} />
      </span>
    </div>
  );
}

export default function ServicesSection({ onSelectDetail }) {
  const [openMobileId, setOpenMobileId] = useState(null);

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

      <div className="services-marquee-wrapper">
        {serviceRows.map((row, index) => (
          <div className="services-marquee-row" key={row[0].id}>
            {/* Two equal groups keep the half-width animation seamless. */}
            <div className={`services-marquee-track${index ? ' reverse' : ''}`}>
              {Array.from({ length: 12 / row.length }, (_, copy) => (
                <div className="services-marquee-group" key={copy} aria-hidden={copy > 0}>
                  {row.map(item => (
                    <ServiceFlowCard key={item.id} item={item} onSelect={handleSelect} duplicate={copy > 0} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Mobile (<= 768px): Interactive Accordion Dropdown List */}
      <div className="container services-mobile-stack">
        {allServices.map((item) => {
          const isOpen = openMobileId === item.id;
          return (
            <div
              key={`mob-acc-${item.id}`}
              className={`service-mobile-accordion-item card-3d ${isOpen ? 'is-open' : ''}`}
            >
              <button
                type="button"
                className="service-mobile-trigger"
                aria-expanded={isOpen}
                onClick={() => toggleMobileAccordion(item.id)}
              >
                <span className="service-mobile-num">{item.num}</span>
                <span className="service-mobile-title">{item.title}</span>
                <span className="service-mobile-chevron">
                  <ChevronDown size={18} />
                </span>
              </button>

              <div className="service-mobile-panel">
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
                    className="service-mobile-detail-link"
                    tabIndex={isOpen ? 0 : -1}
                    onClick={() => handleSelect(item)}
                  >
                    <span>View Full Details</span>
                    <ArrowRight size={14} />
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
