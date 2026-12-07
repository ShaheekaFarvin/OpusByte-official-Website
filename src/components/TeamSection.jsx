import React from 'react';
import { Linkedin, Github, Twitter, Sparkles } from 'lucide-react';

const teamMembers = [
  {
    id: 1,
    name: 'David Vance',
    role: 'Principal Solutions Architect & Founder',
    experience: '14+ Yrs · Enterprise Systems',
    bio: 'Architects high-availability distributed platforms and cloud-native core banking & logistics systems.',
    skills: ['System Design', 'Microservices', 'FinTech'],
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 2,
    name: 'Elena Rostova',
    role: 'Head of AI & Intelligent Automation',
    experience: '11+ Yrs · AI & ML Ops',
    bio: 'Leads applied LLM engineering, predictive analytics pipelines, and autonomous enterprise workflow agents.',
    skills: ['LLM Ops', 'PyTorch', 'Automation'],
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 3,
    name: 'Marcus Chen',
    role: 'VP of Cloud Engineering & Infrastructure',
    experience: '12+ Yrs · Cloud & DevSecOps',
    bio: 'Specializes in zero-downtime Kubernetes migrations, multi-region resilience, and automated IaC.',
    skills: ['AWS / GCP', 'Kubernetes', 'Terraform'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80'
  }
];

export default function TeamSection({ onSelectDetail }) {
  const openMember = (member) => {
    onSelectDetail?.({
      badge: member.experience,
      title: member.name,
      subtitle: member.role,
      description: member.bio,
      image: member.image,
      highlights: member.skills
    });
  };

  return (
    <section className="team-two" id="team">
      <div className="section-ambient-glow team-glow" aria-hidden="true" />

      <div className="container">
        <div className="sec-title text-center">
          <div className="sub-title">
            <h4>Technology Leadership</h4>
          </div>
          <h2>
            The <span className="text-glow-accent">Engineering Minds</span> at OpusByte
          </h2>
          <p className="sec-subtitle">
            Principal architects and domain leaders guiding every build from blueprint to global scale.
          </p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="team-card card-3d"
              role="button"
              tabIndex={0}
              onClick={() => openMember(member)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openMember(member);
                }
              }}
            >
              {/* Clean Circular Portrait with Clear Face */}
              <div className="team-circle-stage">
                <div className="team-avatar-ring">
                  <img src={member.image} alt={member.name} />
                </div>
              </div>

              {/* Always Visible Name & Role */}
              <div className="team-base-info">
                <h3>{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <span className="team-hover-hint">Hover or tap for profile</span>
              </div>

              {/* Hover Reveal Details Panel */}
              <div className="team-hover-drawer">
                <div className="team-exp-badge">
                  <Sparkles size={12} />
                  <span>{member.experience}</span>
                </div>

                <h3>{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-bio">{member.bio}</p>

                <div className="team-skills-row">
                  {member.skills.map((skill) => (
                    <span key={skill} className="team-skill-pill">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="team-social-row" onClick={(e) => e.stopPropagation()}>
                  <a href="#" aria-label="LinkedIn"><Linkedin size={15} /></a>
                  <a href="#" aria-label="GitHub"><Github size={15} /></a>
                  <a href="#" aria-label="Twitter"><Twitter size={15} /></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
