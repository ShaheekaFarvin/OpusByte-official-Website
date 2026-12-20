import React from 'react';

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

export default function WorkingProcessSection() {
  return (
    <section className="working-process-one" id="process">
      <div className="container">
        <div className="sec-title text-center dark">
          <h2>How OpusByte Brings Your Ideas to Life</h2>
        </div>

        <div className="process-grid">
          {steps.map((step, idx) => (
            <div key={idx} className="process-card">
              <div className="process-step-indicator">
                <span>{step.num}</span>
              </div>
              <span
                style={{
                  color: '#ccd933',
                  fontSize: '13px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  display: 'block',
                  marginBottom: '8px'
                }}
              >
                {step.label}
              </span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
