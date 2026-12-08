import React from 'react';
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
  ArrowRight
} from 'lucide-react';

const row1Services = [
  {
    id: 1,
    num: '01',
    title: 'Custom Software Development',
    desc: 'Bespoke enterprise applications and robust architectures engineered to solve complex operational challenges and align with strategic goals.',
    icon: Code2
  },
  {
    id: 2,
    num: '02',
    title: 'Web Application Development',
    desc: 'High-performance, secure, and modern web platforms built with reactive frameworks, optimized for rapid rendering and fluid user experiences.',
    icon: Globe
  },
  {
    id: 3,
    num: '03',
    title: 'Mobile Application Development',
    desc: 'Intuitive native and cross-platform iOS and Android applications crafted for high engagement, offline capabilities, and seamless sync.',
    icon: Smartphone
  },
  {
    id: 4,
    num: '04',
    title: 'Desktop Software Solutions',
    desc: 'Engineered desktop systems for Windows, macOS, and Linux that demand intensive data processing, hardware integration, and enterprise reliability.',
    icon: Monitor
  },
  {
    id: 5,
    num: '05',
    title: 'AI Integration & Automation',
    desc: 'Harnessing machine learning, predictive intelligence, and intelligent automation to eliminate repetitive workflows and unlock actionable insights.',
    icon: Bot
  }
];

const row2Services = [
  {
    id: 6,
    num: '06',
    title: 'Cloud Migration & Cloud-Native',
    desc: 'Modernizing IT estates through seamless migration to AWS, Azure, and GCP, architecting microservices with resilient containerization.',
    icon: Cloud
  },
  {
    id: 7,
    num: '07',
    title: 'Legacy System Modernization',
    desc: 'Transforming monolithic and outdated legacy systems into agile, maintainable, and cloud-ready architectures without disrupting active operations.',
    icon: RefreshCw
  },
  {
    id: 8,
    num: '08',
    title: 'API Development & Integration',
    desc: 'Designing secure, standards-compliant RESTful & GraphQL APIs that unify disparate software systems and foster seamless interoperability.',
    icon: Network
  },
  {
    id: 9,
    num: '09',
    title: 'Maintenance & Technical Support',
    desc: 'Continuous proactive monitoring, security patch management, performance tuning, and 24/7 technical support for mission-critical software.',
    icon: LifeBuoy
  }
];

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
  const handleSelect = (item) => {
    onSelectDetail?.({
      badge: `Service ${item.num}`,
      title: item.title,
      description: item.desc,
      icon: item.icon,
      highlights: ['Architecture Blueprint', 'Agile Delivery', 'Enterprise SLA']
    });
  };

  return (
    <section className="service-three" id="services">
      <div className="section-ambient-glow services-glow" aria-hidden="true" />

      <div className="container">
        <div className="sec-title text-center">
          <div className="sub-title">
            <h4>Our Services</h4>
          </div>
          <h2>
            Comprehensive <span className="text-glow-accent">Technology</span> Solutions
          </h2>
          <p className="sec-subtitle">
            From concept to deployment, we provide end-to-end solutions for your digital journey. Tap any card to explore.
          </p>
        </div>
      </div>

      {/* Two Opposite-Flowing Horizontal Rows */}
      <div className="services-marquee-wrapper">
        {/* Row 1: Flowing Left */}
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

        {/* Row 2: Flowing Right (Opposite Direction) */}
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
    </section>
  );
}
