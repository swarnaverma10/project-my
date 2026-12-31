import React, { useEffect, useRef } from 'react';
import { siteConfig } from '../config/siteConfig';

const PASTEL_COLORS = ['#ff9ecb', '#ffd88f', '#c6b6ff', '#9be2ff', '#ffb8d4', '#fff5d6'];

/**
 * 6. FINAL SCREEN
 * Romantic sky with subtle pastel fireworks (canvas) and floating hearts,
 * celebrating Happy New Year 2027.
 */
export default function FinalScreen({ names, onReplay }) {
  const canvasRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let particles = [];
    let isVisible = true;
    let spawnTimer = 0;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 320);
      height = Math.max(rect.height, 420);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnFirework = () => {
      const cx = width * (0.14 + Math.random() * 0.72);
      const cy = height * (0.14 + Math.random() * 0.42);
      const color = PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)];
      const count = 26 + Math.floor(Math.random() * 14);

      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 1.1 + Math.random() * 2.1;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.008 + Math.random() * 0.009,
          radius: 1.6 + Math.random() * 1.9,
          color,
        });
      }
    };

    const tick = () => {
      if (isVisible) {
        ctx.clearRect(0, 0, width, height);

        spawnTimer += 1;
        if (spawnTimer > 68 && particles.length < 180) {
          spawnFirework();
          spawnTimer = 0;
        }

        particles = particles.filter((p) => p.life > 0.02);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.022;
          p.vx *= 0.99;
          p.life -= p.decay;

          ctx.globalAlpha = Math.max(0, p.life);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );

    resize();
    spawnFirework();
    window.addEventListener('resize', resize);
    observer.observe(section);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, []);

  const displayPair = `${names.partnerOne || 'You'} & ${names.partnerTwo || 'Me'}`;

  return (
    <section
      ref={sectionRef}
      id="celebration"
      className="section final-section"
      aria-label="Happy New Year 2027 celebration"
    >
      <canvas ref={canvasRef} className="fireworks-canvas" aria-hidden="true" />

      {/* Subtle floating hearts rising in background */}
      <div className="final-hearts" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <span
            key={i}
            style={{
              left: `${6 + ((i * 7.1) % 88)}%`,
              animationDelay: `${(i * 0.85) % 8}s`,
              animationDuration: `${7 + (i % 4) * 1.6}s`,
              fontSize: `${14 + (i % 4) * 7}px`,
            }}
          >
            ♥
          </span>
        ))}
      </div>

      <div className="final-card">
        <span className="section-pill pill-celebration">Forever &amp; Always</span>
        <p className="final-line-one">{siteConfig.finalScreen.lineOne}</p>
        <h2 className="final-line-two">{siteConfig.finalScreen.lineTwo}</h2>
        <p className="final-names">Here’s to us — {displayPair}</p>

        <div className="final-actions">
          <button type="button" className="btn btn-soft" onClick={onReplay}>
            <span aria-hidden="true">↺</span>
            <span>{siteConfig.finalScreen.replayLabel}</span>
          </button>
        </div>
      </div>

      <footer className="site-footer">
        Made with love for a brand new year together ♥
      </footer>
    </section>
  );
}
