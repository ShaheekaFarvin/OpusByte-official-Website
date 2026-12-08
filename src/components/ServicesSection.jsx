import React, { useState } from 'react';
import {
  Code2,
  Globe,
  Smartphone,
  Monitor,
  Bot,
  Cloud,
  RefreshCw,
  Network,
  LifeBuoy,
  ArrowRight,
  ChevronDown
} from 'lucide-react';

const row1Services = [
  {
    id: 1,
    num: '01',
    title: 'Custom Software Development',
    desc: 'Bespoke enterprise applications and robust architectures engineered to solve complex operational challenges and align with strategic goals.',
    tags: ['Microservices', 'Clean Code', 'Enterprise'],
    icon: Code2
  },
  {
    id: 2,
    num: '02',
    title: 'Web Application Development',
    desc: 'High-performance, secure, and modern web platforms built with reactive frameworks, optimized for rapid rendering and fluid user experiences.',
    tags: ['React & Next.js', 'TypeScript', 'Edge Ready'],
    icon: Globe
  },
  {
    id: 3,
    num: '03',
    title: 'Mobile Application Development',
    desc: 'Intuitive native and cross-platform iOS and Android applications crafted for high engagement, offline capabilities, and seamless sync.',
    tags: ['iOS & Android', 'Flutter', 'Offline Sync'],
    icon: Smartphone
  },
  {
    id: 4,
    num: '04',
    title: 'Desktop Software Solutions',
    desc: 'Engineered desktop systems for Windows, macOS, and Linux that demand intensive data processing, hardware integration, and enterprise reliability.',
    tags: ['Windows & Mac', 'Linux', 'High Speed'],
    icon: Monitor
  },
  {
    id: 5,
    num: '05',
    title: 'AI Integration & Automation',
    desc: 'Harnessing machine learning, predictive intelligence, and intelligent automation to eliminate repetitive workflows and unlock actionable insights.',
    tags: ['LLM Pipelines', 'ML Models', 'Automation'],
    icon: Bot
  }
];

const row2Services = [
  {
    id: 6,
    num: '06',
    title: 'Cloud Migration & Cloud-Native',
    desc: 'Modernizing IT estates through seamless migration to AWS, Azure, and GCP, architecting microservices with resilient containerization.',
    tags: ['AWS & GCP', 'Kubernetes', 'Docker'],
    icon: Cloud
  },
  {
    id: 7,
    num: '07',
    title: 'Legacy System Modernization',
    desc: 'Transforming monolithic and outdated legacy systems into agile, maintainable, and cloud-ready architectures without disrupting active operations.',
    tags: ['Zero Downtime', 'Cloud-Ready', 'Refactoring'],
    icon: RefreshCw
  },
  {
    id: 8,
    num: '08',
    title: 'API Development & Integration',
    desc: 'Designing secure, standards-compliant RESTful & GraphQL APIs that unify disparate software systems and foster seamless interoperability.',
    tags: ['REST & GraphQL', 'OAuth 2.0', 'Webhooks'],
    icon: Network
  },
  {
    id: 9,
    num: '09',
    title: 'Maintenance & Technical Support',
    desc: 'Continuous proactive monitoring, security patch management, performance tuning, and 24/7 technical support for mission-critical software.',
    tags: ['24/7 SLA', 'Monitoring', 'Security'],
    icon: LifeBuoy
  }
];

const allServices = [...row1Services, ...row2Services];

function ServiceFlowCard({ item, onSelect }) {
  const Icon = item.icon;
  return (
    <div
      className="service-flow-card card-3d"
      role="button"
      tabIndex={0}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
    >
      <div className="service-card-top">
        <div className="service-card-icon">
          <Icon size={22} />
        </div>
        <span className="service-card-index">{item.num}</span>
      </div>

      <h3>{item.title}</h3>
      <p>{item.desc}</p>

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
    onSelectDetail?.({
      badge: `Service ${item.num}`,
      title: item.title,
      description: item.desc,
      icon: item.icon,
      highlights: item.tags
    });
  };

  const toggleMobileAccordion = (id) => {
    setOpenMobileId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="service-three" id="services">
      <div className="container">
        <div className="sec-title text-center">
          <div className="sub-title">
            <h4>Our Services</h4>
          </div>
          <h2>
            Comprehensive <span className="text-glow-accent">Technology</span> Solutions
          </h2>
          <p className="sec-subtitle">
            From concept to deployment, we provide end-to-end solutions for your digital journey.
          </p>
        </div>
      </div>

      {/* Desktop / Tablet: Two Opposite-Flowing Horizontal Rows */}
      <div className="services-marquee-wrapper">
        <div className="services-marquee-row">
          <div className="services-marquee-track">
            {row1Services.map((item) => (
              <ServiceFlowCard key={`s1-a-${item.id}`} item={item} onSelect={handleSelect} />
            ))}
          </div>
          <div className="services-marquee-track" aria-hidden="true">
            {row1Services.map((item) => (
              <ServiceFlowCard key={`s1-b-${item.id}`} item={item} onSelect={handleSelect} />
            ))}
          </div>
        </div>

        <div className="services-marquee-row">
          <div className="services-marquee-track reverse">
            {row2Services.map((item) => (
              <ServiceFlowCard key={`s2-a-${item.id}`} item={item} onSelect={handleSelect} />
            ))}
          </div>
          <div className="services-marquee-track reverse" aria-hidden="true">
            {row2Services.map((item) => (
              <ServiceFlowCard key={`s2-b-${item.id}`} item={item} onSelect={handleSelect} />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile (<= 768px): Interactive Accordion Dropdown List */}
      <div className="container services-mobile-stack">
        {allServices.map((item) => {
          const Icon = item.icon;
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
                <span className="service-mobile-icon-sm">
                  <Icon size={18} />
                </span>
                <span className="service-mobile-title">{item.title}</span>
                <span className="service-mobile-chevron">
                  <ChevronDown size={18} />
                </span>
              </button>

              <div className="service-mobile-panel">
                <div className="service-mobile-panel-inner">
                  <p>{item.desc}</p>

                  <div className="service-mobile-tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="service-mobile-tag-pill">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="service-mobile-detail-link"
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
