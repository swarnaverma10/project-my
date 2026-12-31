import React, { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';

/**
 * 3. MEMORY GALLERY
 * Displays all 4 original photos inside romantic frames with captions,
 * hover animations, mobile-friendly layout, and a clean full-photo lightbox.
 */
export default function MemoryGallerySection({ onContinue }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const memories = siteConfig.memories;

  const isOpen = selectedIndex !== null;
  const activePhoto = isOpen ? memories[selectedIndex] : null;

  const showPrev = () => {
    setSelectedIndex((prev) => (prev - 1 + memories.length) % memories.length);
  };

  const showNext = () => {
    setSelectedIndex((prev) => (prev + 1) % memories.length);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <section id="memories" className="section memories-section" aria-label="Our Memories gallery">
      <div className="section-header">
        <span className="section-pill">Memory Gallery</span>
        <h2 className="section-title">Little Pieces of Us</h2>
        <p className="section-desc">
          Four favorite frames I keep coming back to — tap any photo to view it up close.
        </p>
      </div>

      <div className="memory-grid">
        {memories.map((item, idx) => (
          <figure
            key={item.id}
            className="memory-frame"
            style={{ '--card-tilt': item.tilt }}
          >
            <button
              type="button"
              className="memory-button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Open photo: ${item.title}`}
            >
              <span className="frame-tape" aria-hidden="true" />
              <div className="memory-photo-wrap">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  style={{ objectPosition: item.objectPosition }}
                />
                <span className="photo-hover-pill" aria-hidden="true">
                  View Full Photo
                </span>
              </div>
              <figcaption className="memory-caption">
                <div className="memory-meta">
                  <span className="memory-tag">{item.dateLabel}</span>
                  <span className="memory-heart" aria-hidden="true">
                    ♥
                  </span>
                </div>
                <h3 className="memory-title">{item.title}</h3>
                <p className="memory-text">{item.caption}</p>
              </figcaption>
            </button>
          </figure>
        ))}
      </div>

      <div className="section-footer-action">
        <button type="button" className="btn btn-soft" onClick={onContinue}>
          <span>Walk to Our Dream Date</span>
          <span className="btn-arrow" aria-hidden="true">
            →
          </span>
        </button>
      </div>

      {/* Lightbox modal — shows full uncropped portrait */}
      {isOpen && activePhoto && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close photo preview"
            >
              ×
            </button>

            <div className="lightbox-media">
              <button
                type="button"
                className="lightbox-nav prev"
                onClick={showPrev}
                aria-label="Previous photo"
              >
                ‹
              </button>
              <img src={activePhoto.src} alt={activePhoto.alt} />
              <button
                type="button"
                className="lightbox-nav next"
                onClick={showNext}
                aria-label="Next photo"
              >
                ›
              </button>
            </div>

            <div className="lightbox-caption">
              <h3>{activePhoto.title}</h3>
              <p>{activePhoto.caption}</p>
              <span className="lightbox-counter">
                {selectedIndex + 1} / {memories.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
