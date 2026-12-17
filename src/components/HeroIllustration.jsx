import React from 'react';
import { BrainCircuit, CloudUpload, CodeXml } from 'lucide-react';
import { allServices } from './ServicesSection';

// The artwork, connectors and buttons share a 620 × 502 design space.
const callouts = [
  {
    id: 1, label: 'Software Engineering', Icon: CodeXml,
    x: 110, y: 84, path: 'M110 106 V137 A41 41 0 0 0 151 178 H183',
    anchor: [183, 178], port: [110, 106]
  },
  {
    id: 5, label: 'Artificial Intelligence', Icon: BrainCircuit,
    x: 525, y: 212, path: 'M460 212 H435 C414 212 410 201 390 201',
    anchor: [390, 201], port: [460, 212]
  },
  {
    id: 6, label: 'Cloud Technologies', Icon: CloudUpload,
    x: 427, y: 379, path: 'M357 379 H334 A35 35 0 0 1 299 344 V330',
    anchor: [299, 330], port: [357, 379]
  }
];

function MetalReflection() {
  // Trace only the exposed metal in hero-stack.png's native coordinates.
  return (
    <svg className="hero-reflection" viewBox="0 0 1254 1254" aria-hidden="true">
      <defs>
        <clipPath id="hero-metal-faces">
          <path d="M178 710 L328 437 Q332 428 345 430 L423 440 L420 452
            L465 541 L374 529 Q363 528 357 538 L272 703 Q267 712 273 724
            L364 884 Q369 893 380 894 L589 913 Q600 913 604 905 L648 825
            L721 805 L626 993 Q622 1002 610 1001 L347 986 Q335 985 329 976 Z" />
          <path d="M489 399 L678 116 Q683 108 697 112 L1014 185 Q1027 188 1034 201
            L1187 490 Q1193 501 1186 514 L1051 783 Q1047 793 1034 791
            L833 773 L853 753 L885 682 L990 694 Q1002 696 1007 685 L1108 496
            Q1112 489 1106 478 L994 265 Q989 256 979 254 L750 203 Q739 200 732 210
            L599 412 Q593 421 599 432 L659 542 L618 602 L602 606 Z" />
        </clipPath>
        <linearGradient id="hero-brushed-light">
          <stop stopColor="#cedfff" stopOpacity="0" />
          <stop offset=".32" stopColor="#e4efff" stopOpacity=".18" />
          <stop offset=".43" stopColor="white" stopOpacity=".36" />
          <stop offset=".48" stopColor="white" stopOpacity=".62" />
          <stop offset=".52" stopColor="white" stopOpacity=".22" />
          <stop offset=".64" stopColor="#ebf4ff" stopOpacity=".05" />
          <stop offset=".73" stopColor="white" stopOpacity=".14" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g clipPath="url(#hero-metal-faces)">
        <g className="hero-reflection-sweep">
          <rect width="260" height="1254" transform="skewX(27)" fill="url(#hero-brushed-light)" />
        </g>
        <g transform="translate(1254 0) scale(-1 1)" opacity=".7">
          <g className="hero-reflection-sweep">
            <rect width="210" height="1254" transform="skewX(27)" fill="url(#hero-brushed-light)" />
          </g>
        </g>
      </g>
    </svg>
  );
}

export default function HeroIllustration({ onSelectDetail }) {
  return (
    <div className="hero-illustration">
      <div className="hero-assembly">
        <img src="/hero-stack.png" alt="" width="1254" height="1254" decoding="async" draggable="false" />
        <MetalReflection />
      </div>
      <div className="hero-annotations">
        {callouts.map(({ id, label, Icon, x, y, path, anchor, port }, index) => {
          const service = allServices.find(item => item.id === id);
          return (
            <div className="hero-callout" key={id} style={{ '--delay': `-${index * 1.4}s`, '--enter': `${380 + index * 180}ms` }}>
              <svg viewBox="0 0 620 502" aria-hidden="true">
                <path d={path} className="hero-wire" />
                <path d={path} className="hero-signal" pathLength="100" />
                <circle cx={port[0]} cy={port[1]} r="3.5" />
                <circle cx={anchor[0]} cy={anchor[1]} r="4" className="hero-node" />
              </svg>
              <button
                type="button"
                className="hero-label"
                style={{ '--x': `${x / 620 * 100}%`, top: `${y / 502 * 100}%` }}
                onClick={() => onSelectDetail({
                  badge: `Service ${service.num}`,
                  title: service.title,
                  description: service.desc,
                  highlights: service.tags
                })}
              >
                <span><Icon strokeWidth={2.6} aria-hidden="true" /></span>
                {label.replace(' ', '\n')}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
