import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Enterprise Core Modernization',
    category: 'Modernization',
    desc: 'Re-architected a monolithic legacy ERP into a resilient, zero-downtime cloud-native platform serving 180+ global branches.',
    highlights: ['Zero Downtime', 'Microservices', '65% Faster'],
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'AI Customer Intelligence Engine',
    category: 'Cloud & AI',
    desc: 'Deployed an automated LLM & predictive telemetry engine that processes 2M+ daily customer signals with real-time insights.',
    highlights: ['LLM Pipelines', '80% Automated', 'Real-Time'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    title: 'Scalable Fintech Banking Core',
    category: 'Custom Software',
    desc: 'Engineered a high-throughput settlement and ledger core with bank-grade encryption, auditability, and 99.99% uptime.',
    highlights: ['High Concurrency', 'SOC2 Ready', '99.99% SLA'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    title: 'Global Supply Chain Mobile Suite',
    category: 'Mobile & Web',
    desc: 'Built cross-platform iOS, Android, and web command dashboards with offline-first sync for field logistics teams.',
    highlights: ['iOS & Android', 'Offline Sync', 'Live GPS'],
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5,
    title: 'Cloud-Native Telemetry & Analytics',
    category: 'Cloud & AI',
    desc: 'Unified multi-region Kubernetes observability and real-time streaming analytics across AWS and Google Cloud.',
    highlights: ['Kubernetes', 'Kafka', 'Multi-Region'],
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    title: 'High-Performance Desktop Engine',
    category: 'Custom Software',
    desc: 'Crafted a native Windows & macOS workstation suite for intensive CAD/data visualization and hardware integration.',
    highlights: ['Cross-OS', 'GPU Accelerated', 'Low Latency'],
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80'
  }
];

const categories = ['All', 'Custom Software', 'Cloud & AI', 'Mobile & Web', 'Modernization'];

export default function PortfolioSection({ onSelectDetail }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  const openProject = (p) => {
    onSelectDetail?.({
      badge: p.category,
      title: p.title,
      description: p.desc,
      image: p.image,
      highlights: p.highlights
    });
  };

  return (
    <section className="project-two" id="portfolio">
      <div className="container">
        {/* Centered Header Matching Other Sections */}
        <div className="sec-title text-center" style={{ marginBottom: '26px' }}>
          <div className="sub-title">
            <h4>Case Studies</h4>
          </div>
          <h2>
            Impactful <span className="text-glow-accent">Digital Solutions</span> in Action
          </h2>
          <p className="sec-subtitle">
            Explore real-world enterprise platforms, AI engines, and cloud transformations delivered by OpusByte.
          </p>
        </div>

        <div className="portfolio-filters portfolio-filters-centered">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="portfolio-grid">
          {filteredProjects.map((p) => (
            <div
              key={p.id}
              className="project-card"
              role="button"
              tabIndex={0}
              style={{ cursor: 'pointer' }}
              onClick={() => openProject(p)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openProject(p);
                }
              }}
            >
              <div className="project-img-box">
                <img src={p.image} alt={p.title} />
                <div className="project-card-overlay">
                  <div className="overlay-content">
                    <span className="category">{p.category}</span>
                    <h3>{p.title}</h3>
                  </div>
                </div>
              </div>

              <div className="project-card-body">
                <div>
                  <div className="cat">{p.category}</div>
                  <h3>{p.title}</h3>
                </div>
                <button
                  type="button"
                  className="project-action-btn"
                  aria-label={`View ${p.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    openProject(p);
                  }}
                >
                  <ArrowUpRight size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
