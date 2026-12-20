import React from 'react';

/** Live 3D isometric stack: translucent teal glass plates, lime edges, glowing chip. */
export default function HeroStack() {
  return (
    <div className="hs-core" aria-label="Enterprise Cloud and AI Architecture Visualization" role="img">
      <div className="hs-stack">
        <div className="hs-plate hs-plate-0"><span className="hs-circuit" /></div>
        <div className="hs-plate hs-plate-1"><span className="hs-circuit" /></div>
        <div className="hs-plate hs-plate-2"><span className="hs-circuit" /></div>
        <div className="hs-chip"><span className="hs-chip-core" /></div>
      </div>
      <div className="hs-shadow" />
    </div>
  );
}
