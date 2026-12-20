import React, { useEffect, useRef } from 'react';
import './WorkingProcessSection.css';

const steps = [
  {
    num: '01',
    label: 'DISCOVERY & PLANNING',
    title: 'Understand Your Business',
    desc: 'We learn about your business, understand your challenges, and review your existing systems to create a clear technology plan that supports your goals and future growth.'
  },
  {
    num: '02',
    label: 'DESIGN & DEVELOPMENT',
    title: 'Build the Right Solution',
    desc: 'We design and develop software tailored to your needs, using modern technologies, and cloud services to simplify operations and improve efficiency.'
  },
  {
    num: '03',
    label: 'LAUNCH & SUPPORT',
    title: 'Verification, Launch & Proactive Support',
    desc: 'We test your software for quality, security, and performance, ensure a smooth launch, and provide ongoing support as your business grows'
  }
];

const travelMs = 600;
const settleMs = 300;

function useProcessReveal(section) {
  useEffect(() => {
    const root = section.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches || !('IntersectionObserver' in window)) return;

    const vertical = window.matchMedia('(max-width: 991px)');
    const heading = root.querySelector('.process-heading');
    const cards = [...root.querySelectorAll('.process-card')];
    let next = 0;
    let lastArrival = 0;

    // Share an arrival time between each incoming beam and its destination.
    // A fast scroll can expose multiple steps in a single observer callback.
    function revealThrough(index) {
      const now = performance.now();
      while (next <= index) {
        const card = cards[next];
        if (next > 0) {
          const departure = Math.max(now, lastArrival + settleMs);
          const line = cards[next - 1].querySelector('.process-line');
          line.style.setProperty('--departure', `${departure - now}ms`);
          line.classList.add('is-linked');
          lastArrival = departure + travelMs;
        } else {
          lastArrival = now;
        }
        card.style.setProperty('--arrival', `${lastArrival - now}ms`);
        card.classList.add('is-active');
        observer.unobserve(card);
        next++;
      }
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        heading.classList.add('is-active');
        observer.unobserve(heading);
        if (entry.target !== heading) {
          revealThrough(vertical.matches ? cards.indexOf(entry.target) : cards.length - 1);
        }
      }
    }, { rootMargin: '0px 0px -24px 0px' });

    root.style.setProperty('--travel', `${travelMs}ms`);
    root.classList.add('has-motion');
    observer.observe(heading);
    cards.forEach(card => observer.observe(card));

    const finish = () => {
      observer.disconnect();
      root.classList.remove('has-motion');
    };
    reduced.addEventListener('change', finish);
    return () => {
      finish();
      reduced.removeEventListener('change', finish);
    };
  }, [section]);
}

function tiltCircle(event) {
  if (event.pointerType !== 'mouse' || !window.matchMedia(
    '(min-width: 992px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
  ).matches) return;

  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  card.style.setProperty('--magnet-x', `${x * 12}px`);
  card.style.setProperty('--magnet-y', `${y * 8}px`);
  card.style.setProperty('--tilt-x', `${-y * 12}deg`);
  card.style.setProperty('--tilt-y', `${x * 12}deg`);
}

export default function WorkingProcessSection() {
  const section = useRef(null);
  useProcessReveal(section);

  return (
    <section ref={section} className="working-process-one" id="process" aria-labelledby="process-title">
      <div className="container">
        <h2 className="process-heading" id="process-title">How OpusByte Brings Your Ideas to Life</h2>

        <ol className="process-grid">
          {steps.map((step, idx) => (
            <li key={step.num} className="process-card" onPointerMove={tiltCircle}>
              {idx < steps.length - 1 && (
                <span className="process-line" aria-hidden="true">
                  <span className="process-beam" />
                </span>
              )}
              <div className="process-marker" aria-hidden="true">
                <div className="process-glass">
                  <svg viewBox="0 0 112 112" focusable="false">
                    <circle cx="56" cy="56" r="55" pathLength="1" />
                  </svg>
                  <span>{step.num}</span>
                </div>
              </div>
              <div className="process-copy">
                <span className="process-label">{step.label}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
