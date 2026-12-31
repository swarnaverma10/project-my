import React, { useMemo } from 'react';

/**
 * Lightweight ambient floating pastel hearts and twinkling stars overlay.
 * Uses pure CSS keyframes and pointer-events: none for silky performance.
 */
export default function FloatingAtmosphere() {
  const stars = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${((i * 37) % 97) + 1.5}%`,
        top: `${((i * 53) % 92) + 2}%`,
        size: 1.5 + (i % 3) * 1.1,
        delay: `${(i * 0.43) % 5}s`,
        duration: `${2.6 + (i % 4) * 0.8}s`,
      })),
    []
  );

  const hearts = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${((i * 19 + 5) % 90) + 4}%`,
        size: 10 + (i % 4) * 4,
        delay: `${(i * 1.45) % 12}s`,
        duration: `${11 + (i % 5) * 2.5}s`,
        opacity: 0.16 + (i % 3) * 0.08,
      })),
    []
  );

  return (
    <div className="ambient-layer" aria-hidden="true">
      {stars.map((s) => (
        <span
          key={`star-${s.id}`}
          className="ambient-star"
          style={{
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        />
      ))}
      {hearts.map((h) => (
        <span
          key={`heart-${h.id}`}
          className="ambient-heart"
          style={{
            left: h.left,
            fontSize: `${h.size}px`,
            animationDelay: h.delay,
            animationDuration: h.duration,
            opacity: h.opacity,
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}
