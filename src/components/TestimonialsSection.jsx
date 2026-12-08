import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote:
      'OpusByte helped us re-architect our legacy system into a scalable cloud-native microservices platform. Application latency dropped by 65%, and our engineering velocity tripled within six months.',
    author: 'Jonathan Price',
    role: 'CTO, Apex Logistics',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
    rating: 5
  },
  {
    id: 2,
    quote:
      'The AI integration and workflow automation designed by OpusByte transformed our core data pipelines. We automated 80% of manual operations with near-zero error rates.',
    author: 'Alicia Gomez',
    role: 'VP of Technology, FinEdge Global',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    rating: 5
  },
  {
    id: 3,
    quote:
      'From custom web applications to cross-platform mobile tools, OpusByte delivered our enterprise product on schedule with rock-solid security and exceptional UI craft.',
    author: 'Robert Chen',
    role: 'Founder & CEO, CloudPulse Platforms',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    rating: 5
  },
  {
    id: 4,
    quote:
      'Their cloud migration blueprint moved 40+ production services to Kubernetes with zero downtime. OpusByte feels less like a vendor and more like an elite internal engineering team.',
    author: 'Sophia Lindqvist',
    role: 'Head of Platform, NordikPay',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    rating: 5
  },
  {
    id: 5,
    quote:
      'We partnered with OpusByte to build an AI-powered analytics portal for 120k daily active users. Performance, telemetry, and reliability have exceeded every benchmark.',
    author: 'Daniel Okonkwo',
    role: 'Director of Product, StrataHealth',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    rating: 5
  },
  {
    id: 6,
    quote:
      'OpusByte modernized our 12-year-old desktop and API stack into a unified real-time ecosystem. Our support tickets fell by half within the very first quarter after launch.',
    author: 'Maya Krishnan',
    role: 'COO, Veloce Commerce',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    rating: 5
  }
];

function TestimonialCard({ item, onSelect }) {
  return (
    <div
      className="testimonial-flow-card card-3d"
      role="button"
      tabIndex={0}
      style={{ cursor: 'pointer' }}
      onClick={() => onSelect(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
    >
      <div className="testimonial-card-top">
        <div className="testimonial-rating">
          {[...Array(item.rating)].map((_, i) => (
            <Star key={i} size={15} fill="#f59e0b" color="#f59e0b" />
          ))}
        </div>
        <Quote className="quote-mark-icon" size={28} />
      </div>

      <p className="testimonial-quote-text">“{item.quote}”</p>

      <div className="author-profile">
        <div className="author-avatar">
          <img src={item.avatar} alt={item.author} />
        </div>
        <div className="author-meta">
          <h3>{item.author}</h3>
          <p>{item.role}</p>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection({ onSelectDetail }) {
  const openTestimonial = (item) => {
    onSelectDetail?.({
      badge: 'Verified Client Review',
      title: item.author,
      subtitle: item.role,
      description: `“${item.quote}”`,
      image: item.avatar,
      rating: item.rating
    });
  };

  return (
    <section className="testimonials-three" id="testimonials">
      <div className="section-ambient-glow testimonials-glow" aria-hidden="true" />

      <div className="container">
        <div className="sec-title text-center">
          <div className="sub-title">
            <h4>Client Testimonials</h4>
          </div>
          <h2>
            Trusted by Fast-Growing Businesses &amp; <span className="text-glow-accent">Enterprise Leaders</span>
          </h2>
          <p className="sec-subtitle">
            Real outcomes from CTOs, founders, and engineering leaders who build with OpusByte.
          </p>
        </div>
      </div>

      {/* Horizontal Infinite Flowing Cards */}
      <div className="testimonials-marquee-wrapper">
        <div className="testimonials-marquee-row">
          <div className="testimonials-marquee-track">
            {testimonials.map((item) => (
              <TestimonialCard key={`t-a-${item.id}`} item={item} onSelect={openTestimonial} />
            ))}
          </div>
          <div className="testimonials-marquee-track" aria-hidden="true">
            {testimonials.map((item) => (
              <TestimonialCard key={`t-b-${item.id}`} item={item} onSelect={openTestimonial} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
