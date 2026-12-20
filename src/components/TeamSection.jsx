import React, { useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

const teamMembers = [
  {
    id: 1,
    name: 'David Vance',
    role: 'Principal Solutions Architect & Founder',
    label: 'Founder',
    title: 'Principal Solutions Architect',
    bio: 'David has spent 14+ years designing cloud systems for banks and logistics companies.',
    skills: ['System Design', 'Microservices', 'FinTech'],
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 2,
    name: 'Elena Rostova',
    role: 'Head of AI & Intelligent Automation',
    label: 'AI & Automation',
    bio: 'Elena brings 11+ years of experience to AI systems that make predictions and automate workflows.',
    skills: ['LLM Ops', 'PyTorch', 'Automation'],
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 3,
    name: 'Marcus Chen',
    role: 'VP of Cloud Engineering & Infrastructure',
    label: 'Infrastructure',
    bio: 'Marcus has spent 12+ years building resilient cloud platforms and moving systems to Kubernetes.',
    skills: ['AWS / GCP', 'Kubernetes', 'Terraform'],
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80'
  }
];

const socialSearches = [
  ['LinkedIn', 'https://www.linkedin.com/search/results/people/?keywords='],
  ['GitHub', 'https://github.com/search?type=users&q='],
  ['X', 'https://x.com/search?f=user&q=']
];

function TeamCard({ member }) {
  const trigger = useRef(null);
  const [mode, setMode] = useState(null);
  const active = mode !== null;

  const closeProfile = () => {
    setMode(null);
    trigger.current?.focus({ preventScroll: true });
  };

  return (
    <article
      className={`team-card${active ? ' is-open' : ''}`}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse' && !active) setMode('hover');
      }}
      onPointerLeave={event => {
        if (mode === 'hover' && !event.currentTarget.querySelector(':focus-visible')) {
          setMode(null);
        }
      }}
      onBlur={event => {
        const card = event.currentTarget;
        if (mode === 'hover' && !card.contains(event.relatedTarget) && !card.matches(':hover')) {
          setMode(null);
        }
      }}
      onKeyDown={event => {
        if (event.key === 'Escape' && active) closeProfile();
      }}
    >
      <button
        type="button"
        ref={trigger}
        className="team-trigger"
        aria-expanded={active}
        aria-controls={`team-profile-${member.id}`}
        onClick={() => setMode(active ? null : 'pinned')}
      >
        <span className="team-box-stage">
          <img loading="lazy" decoding="async" src={member.image} alt="" />
        </span>
        <span className="team-base-info">
          <strong>{member.name}</strong>
          <span className="team-role">{member.role}</span>
        </span>
      </button>

      <div className="team-profile" id={`team-profile-${member.id}`} aria-hidden={!active}>
        <div className="team-profile-header">
          <img src={`${import.meta.env.BASE_URL}Logo.svg`} alt="OpusByte" width="42" height="42" />
          <span className="team-eyebrow">{member.label}</span>
          <button
            type="button"
            className="team-close"
            tabIndex={active ? 0 : -1}
            aria-label={`Close ${member.name}’s profile`}
            onClick={closeProfile}
          >
            <X size={17} />
          </button>
        </div>
        <div className="team-profile-copy">
          <h3>{member.name}</h3>
          <p className="team-role">{member.title || member.role}</p>
          <p className="team-bio">{member.bio}</p>
          <ul className="team-skills-row">
            {member.skills.map(skill => <li key={skill}>{skill}</li>)}
          </ul>
          <div className="team-social-row">
            {socialSearches.map(([site, url]) => (
              <a
                key={site}
                href={url + encodeURIComponent(member.name)}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={active ? 0 : -1}
                aria-label={`Search ${site} for ${member.name}`}
                title={`Search ${site} for ${member.name}`}
              >
                {site} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function TeamSection() {
  return (
    <section className="team-two" id="team">
      <div className="container">
        <div className="sec-title text-center">
          <h2>
            The <span className="text-glow-accent">Engineering Minds</span> at OpusByte
          </h2>
          <p className="sec-subtitle">
            A Team of Experienced Professionals who understand your business, solve complex challenges, and build technology that grows with you.
          </p>
        </div>

        <div className="team-grid">
          {teamMembers.map(member => <TeamCard key={member.id} member={member} />)}
        </div>
      </div>
    </section>
  );
}
