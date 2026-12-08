import React from 'react';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

const blogs = [
  {
    id: 1,
    title: 'Accelerating Enterprise Innovation with AI Integration & Intelligent Automation',
    date: 'Nov 12, 2026',
    readTime: '6 Min Read',
    summary:
      'Discover how modern engineering teams embed LLM pipelines, RAG architectures, and autonomous workflow agents into legacy enterprise systems to cut manual overhead by up to 80% while maintaining strict governance.',
    highlights: ['AI Integration', 'LLM Ops', 'Automation'],
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    title: 'De-Risking Legacy System Modernization: A Pragmatic Migration Guide',
    date: 'Nov 04, 2026',
    readTime: '8 Min Read',
    summary:
      'A step-by-step architectural blueprint for transitioning monolithic software to modular microservices using the strangler-fig pattern, automated contract testing, and zero-downtime cutovers.',
    highlights: ['Modernization', 'Zero Downtime', 'Architecture'],
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    title: 'Architecting Cloud-Native Microservices for Extreme Scale & Resilience',
    date: 'Oct 28, 2026',
    readTime: '5 Min Read',
    summary:
      'Explore proven patterns for multi-region Kubernetes orchestration, event-driven Kafka messaging, and automated observability to sustain 99.99% enterprise SLAs under peak traffic.',
    highlights: ['Cloud-Native', 'Kubernetes', '99.99% SLA'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
  }
];

export default function BlogSection({ onSelectDetail }) {
  const openArticle = (b) => {
    onSelectDetail?.({
      badge: 'Tech Insights',
      title: b.title,
      date: b.date,
      readTime: b.readTime,
      description: b.summary,
      image: b.image,
      highlights: b.highlights
    });
  };

  return (
    <section className="blog-three" id="blog">
      <div className="container">
        <div className="sec-title text-center">
          <div className="sub-title">
            <h4>Tech Insights</h4>
          </div>
          <h2>Latest Engineering &amp; Cloud Perspectives</h2>
        </div>

        <div className="blog-grid">
          {blogs.map((b) => (
            <article
              key={b.id}
              className="blog-card"
              role="button"
              tabIndex={0}
              style={{ cursor: 'pointer' }}
              onClick={() => openArticle(b)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openArticle(b);
                }
              }}
            >
              <div className="blog-img-box">
                <img src={b.image} alt={b.title} />
              </div>

              <div className="blog-card-content">
                <div className="blog-meta-box">
                  <div className="blog-meta-item">
                    <Calendar size={14} />
                    <span>{b.date}</span>
                  </div>
                  <div className="blog-meta-item">
                    <Clock size={14} />
                    <span>{b.readTime}</span>
                  </div>
                </div>

                <h3>{b.title}</h3>

                <span className="blog-read-more-link">
                  <span>Read Article</span>
                  <ArrowRight size={16} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
