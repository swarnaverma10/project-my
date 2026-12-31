import React, { useRef, useState } from 'react';
import { siteConfig } from '../config/siteConfig';

const BURST_HEARTS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  angle: `${(i * 360) / 14}deg`,
  tx: `${Math.cos((i * 2 * Math.PI) / 14) * (95 + (i % 3) * 35)}px`,
  ty: `${Math.sin((i * 2 * Math.PI) / 14) * (80 + (i % 2) * 30) - 45}px`,
  delay: `${(i % 4) * 0.05}s`,
  size: 14 + (i % 3) * 6,
}));

/**
 * 5. FINAL SURPRISE
 * Animated closed envelope with wax heart seal.
 * Letter remains completely hidden until the user clicks "Open Your Letter ❤️".
 */
export default function SurpriseSection({ names, onContinue }) {
  const [isOpen, setIsOpen] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const letterRef = useRef(null);

  const partnerTwo = names.partnerTwo?.trim() || 'My Love';
  const partnerOne = names.partnerOne?.trim() || 'Me';
  const { letter } = siteConfig.surprise;

  const handleOpen = () => {
    setIsOpen(true);
    setBurstKey((k) => k + 1);
    window.setTimeout(() => {
      letterRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 320);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <section id="surprise" className="section surprise-section" aria-label="Special Surprise">
      <div className="section-header">
        <span className="section-pill">Special Surprise</span>
        <h2 className="section-title">{siteConfig.surprise.heading}</h2>
        <p className="section-desc">{siteConfig.surprise.subtext}</p>
      </div>

      {/* Closed / Opening Envelope */}
      <div className={`envelope-stage ${isOpen ? 'is-open' : ''}`}>
        {/* Heart burst emitted on open */}
        {isOpen && (
          <div key={burstKey} className="heart-burst" aria-hidden="true">
            {BURST_HEARTS.map((h) => (
              <span
                key={h.id}
                className="burst-heart"
                style={{
                  '--tx': h.tx,
                  '--ty': h.ty,
                  animationDelay: h.delay,
                  fontSize: `${h.size}px`,
                }}
              >
                ♥
              </span>
            ))}
          </div>
        )}

        <div className="envelope-wrapper">
          <div className="envelope-shadow" aria-hidden="true" />
          <div className="envelope">
            <div className="envelope-back" />
            <div className="envelope-letter-peek" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="envelope-pocket" />
            <div className="envelope-flap" />
            <button
              type="button"
              className="wax-seal"
              onClick={handleOpen}
              aria-label="Open your letter"
              title="Tap to open"
            >
              ♥
            </button>
          </div>
        </div>

        {!isOpen && (
          <div className="surprise-cta">
            <button type="button" className="btn btn-primary btn-glow btn-large" onClick={handleOpen}>
              <span>{siteConfig.surprise.buttonLabel}</span>
            </button>
          </div>
        )}
      </div>

      {/* Letter — strictly hidden until "Open Your Letter ❤️" is clicked */}
      {isOpen && (
        <article
          ref={letterRef}
          className="letter-card"
          aria-live="polite"
          aria-label="Personalized New Year letter"
        >
          <div className="letter-corner top-left" aria-hidden="true" />
          <div className="letter-corner top-right" aria-hidden="true" />
          <div className="letter-corner bottom-left" aria-hidden="true" />
          <div className="letter-corner bottom-right" aria-hidden="true" />

          <div className="letter-meta">
            <span className="letter-stamp">With Love</span>
            <span className="letter-date">{letter.date}</span>
          </div>

          <p className="letter-greeting">
            {letter.greetingPrefix} {partnerTwo},
          </p>

          <div className="letter-body">
            {letter.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="letter-signoff">
            <span>{letter.signOff}</span>
            <strong>{partnerOne}</strong>
          </div>

          <p className="letter-final-line">{letter.finalLine}</p>

          <div className="letter-actions">
            <button type="button" className="btn btn-primary btn-glow" onClick={onContinue}>
              <span>{siteConfig.surprise.continueLabel}</span>
            </button>
            <button type="button" className="btn btn-ghost" onClick={handleClose}>
              {siteConfig.surprise.closeLabel}
            </button>
          </div>
        </article>
      )}
    </section>
  );
}
