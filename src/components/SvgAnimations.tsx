import React from 'react';
import { SVG_ANIMATIONS_DATA } from './SvgAnimationsData';
import './SvgAnimations.css';

export default function SvgAnimations() {
  return (
    <section className="svg-animations-section">
      <div className="section-header">
        <h2 className="section-title">SVG ANIMATIONS</h2>
        <p className="section-subtitle">
          Motion graphics, animated interface details, and visual experiments built with lightweight SVG systems.
        </p>
      </div>

      <div className="animations-grid">
        {SVG_ANIMATIONS_DATA.map((item) => (
          <div key={item.id} className="animation-card" data-id={item.id}>
            <div className="animation-container-wrapper">
              <div 
                className="svg-animation-holder"
                dangerouslySetInnerHTML={{ __html: item.svg }} 
              />
            </div>
            <span className="animation-card-label">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
