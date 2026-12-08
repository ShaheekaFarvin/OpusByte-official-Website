import React from 'react';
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
  return (
    <section className="technologies-section" id="technologies">
      <div className="container">
        {/* Section Title */}
        <div className="sec-title text-center" style={{ marginBottom: '28px' }}>
          <div className="sub-title">
            <h4>Technologies We Use</h4>
          </div>
          <h2>
            Our <span className="text-glow-accent">Technology Stack</span> &amp; Ecosystem
          </h2>
          <p className="sec-subtitle">
            We leverage industry-leading cloud platforms, modern frameworks, and artificial intelligence to engineer secure, scalable, and future-ready enterprise solutions.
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

      {/* Single Combined Horizontal Infinite Marquee Row */}
      <div className="tech-marquee-wrapper">
        <div className="tech-marquee-row">
          <div className="tech-marquee-track">
            {allTechnologies.map((t, i) => {
              const Icon = t.icon;
              return (
                <div key={`tech-a-${i}`} className="tech-card-item">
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

          <div className="tech-marquee-track" aria-hidden="true">
            {allTechnologies.map((t, i) => {
              const Icon = t.icon;
              return (
                <div key={`tech-b-${i}`} className="tech-card-item">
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
        </div>
      </div>
    </section>
  );
}
