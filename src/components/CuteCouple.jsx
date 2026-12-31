import React from 'react';

/**
 * Cute, minimalist cartoon couple illustration (SVG).
 * Used in both the Virtual World island and the Dream Date moonlit pier.
 */
export default function CuteCouple({ className = '', mood = 'day', showHeart = true }) {
  const isNight = mood === 'night';

  return (
    <svg
      viewBox="0 0 180 180"
      className={`cute-couple ${className}`}
      role="img"
      aria-label="Cute illustrated couple holding hands together"
    >
      <defs>
        <radialGradient id={`coupleGlow-${mood}`} cx="50%" cy="60%" r="50%">
          <stop offset="0%" stopColor={isNight ? '#ffd4ec' : '#fff0d4'} stopOpacity="0.48" />
          <stop offset="100%" stopColor={isNight ? '#ffd4ec' : '#fff0d4'} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`boyShirt-${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isNight ? '#8aaae8' : '#7ea8e8'} />
          <stop offset="100%" stopColor={isNight ? '#5c78b8' : '#5f87cc'} />
        </linearGradient>
        <linearGradient id={`girlDress-${mood}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isNight ? '#f6a8cb' : '#ff9ec4'} />
          <stop offset="100%" stopColor={isNight ? '#c87da8' : '#e779ad'} />
        </linearGradient>
      </defs>

      {/* Soft aura behind couple */}
      <ellipse cx="90" cy="108" rx="74" ry="56" fill={`url(#coupleGlow-${mood})`} />

      {/* Ground shadow */}
      <ellipse cx="90" cy="160" rx="52" ry="8" fill="#1e1638" opacity={isNight ? '0.45' : '0.22'} />

      {/* Floating little heart above them */}
      {showHeart && (
        <g className="couple-heart-bob" transform="translate(90, 28)">
          <path
            d="M0 9 C-2 5 -11 2 -11 -4 C-11 -9 -5 -12 0 -7 C5 -12 11 -9 11 -4 C11 2 2 5 0 9 Z"
            fill="#ff87b2"
            stroke="#fff7fb"
            strokeWidth="1.2"
          />
        </g>
      )}

      {/* === Partner 1 (Left) === */}
      <g transform="translate(62, 56)">
        {/* Legs & shoes */}
        <rect x="-11" y="76" width="8" height="24" rx="4" fill="#323859" />
        <rect x="3" y="76" width="8" height="24" rx="4" fill="#323859" />
        <ellipse cx="-7" cy="102" rx="6" ry="3.5" fill="#463759" />
        <ellipse cx="7" cy="102" rx="6" ry="3.5" fill="#463759" />

        {/* Back arm */}
        <path
          d="M-15 48 C-21 56 -20 69 -15 76"
          stroke="#f5c9ae"
          strokeWidth="6.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Shirt/torso */}
        <path
          d="M-16 44 C-16 37 16 37 16 44 L18 78 C18 82 -18 82 -18 78 Z"
          fill={`url(#boyShirt-${mood})`}
        />
        {/* Collar */}
        <path d="M-6 39 L0 46 L6 39" fill="#fdf6f9" />

        {/* Holding arm reaching right */}
        <path
          d="M14 52 C20 61 23 66 28 67"
          stroke="#f5c9ae"
          strokeWidth="6.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Neck */}
        <rect x="-4.5" y="33" width="9" height="8" rx="3" fill="#edc0a4" />

        {/* Head */}
        <circle cx="0" cy="16" r="19" fill="#f7cfb5" />

        {/* Soft curly dark hair */}
        <path
          d="M-19 14 C-20 -6 -9 -11 2 -11 C13 -11 21 -4 19 13 C17 6 12 3 6 4 C-1 5 -6 1 -11 4 C-15 6 -17 10 -19 14 Z"
          fill="#2d2638"
        />
        <circle cx="-11" cy="-3" r="5" fill="#2d2638" />
        <circle cx="-2" cy="-7" r="6" fill="#2d2638" />
        <circle cx="9" cy="-5" r="5.5" fill="#2d2638" />
        <circle cx="15" cy="1" r="4.5" fill="#2d2638" />

        {/* Ears */}
        <circle cx="-18.5" cy="18" r="3.5" fill="#f3c3a6" />
        <circle cx="18.5" cy="18" r="3.5" fill="#f3c3a6" />

        {/* Cute eyes */}
        <circle cx="-6.5" cy="17" r="2.2" fill="#2b2236" />
        <circle cx="6.5" cy="17" r="2.2" fill="#2b2236" />
        <circle cx="-5.8" cy="16.2" r="0.7" fill="#ffffff" />
        <circle cx="7.2" cy="16.2" r="0.7" fill="#ffffff" />

        {/* Subtle glasses */}
        <circle cx="-6.5" cy="17" r="5.4" fill="none" stroke="#4a3f5c" strokeWidth="1.2" />
        <circle cx="6.5" cy="17" r="5.4" fill="none" stroke="#4a3f5c" strokeWidth="1.2" />
        <line x1="-1.1" y1="16.6" x2="1.1" y2="16.6" stroke="#4a3f5c" strokeWidth="1.2" />

        {/* Rosy cheeks & smile */}
        <ellipse cx="-11.5" cy="22.5" rx="3" ry="1.8" fill="#ff9bb5" opacity="0.55" />
        <ellipse cx="11.5" cy="22.5" rx="3" ry="1.8" fill="#ff9bb5" opacity="0.55" />
        <path
          d="M-4 24.5 Q0 28.5 4 24.5"
          stroke="#75414b"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* === Partner 2 (Right) === */}
      <g transform="translate(114, 62)">
        {/* Long flowing hair behind */}
        <path
          d="M-19 15 C-22 30 -20 50 -16 62 L18 62 C22 48 22 28 19 15 Z"
          fill="#2d2336"
        />

        {/* Legs & shoes */}
        <rect x="-9" y="72" width="7" height="22" rx="3.5" fill="#f7cfb5" />
        <rect x="2" y="72" width="7" height="22" rx="3.5" fill="#f7cfb5" />
        <ellipse cx="-5.5" cy="96" rx="5.5" ry="3.2" fill="#fff1f7" />
        <ellipse cx="5.5" cy="96" rx="5.5" ry="3.2" fill="#fff1f7" />

        {/* Holding arm reaching left */}
        <path
          d="M-14 48 C-19 56 -21 60 -24 61"
          stroke="#f5c9ae"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />

        {/* Right arm */}
        <path
          d="M14 46 C20 54 19 66 14 72"
          stroke="#f5c9ae"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />

        {/* Pastel dress/outfit */}
        <path
          d="M-13 38 C-13 34 13 34 13 38 L22 76 C12 80 -12 80 -22 76 Z"
          fill={`url(#girlDress-${mood})`}
        />
        {/* Small bow/waist detail */}
        <path d="M-13 55 Q0 58 13 55" stroke="#ffe5f1" strokeWidth="1.6" fill="none" opacity="0.85" />

        {/* Neck */}
        <rect x="-4" y="30" width="8" height="7" rx="3" fill="#edc0a4" />

        {/* Head */}
        <circle cx="0" cy="14" r="18" fill="#f9d4bd" />

        {/* Front hair sweep */}
        <path
          d="M-18.5 14 C-19 -6 -7 -10 1 -10 C11 -10 19 -4 18.5 14 C14 5 7 1 1 2 C-6 2 -13 6 -18.5 14 Z"
          fill="#2d2336"
        />
        {/* Cute tiny hair clip */}
        <circle cx="11" cy="3" r="2.4" fill="#ffe1a8" />

        {/* Cute eyes */}
        <circle cx="-6" cy="15.5" r="2.1" fill="#2b2236" />
        <circle cx="6" cy="15.5" r="2.1" fill="#2b2236" />
        <circle cx="-5.3" cy="14.7" r="0.7" fill="#ffffff" />
        <circle cx="6.7" cy="14.7" r="0.7" fill="#ffffff" />

        {/* Subtle glasses */}
        <circle cx="-6" cy="15.5" r="5.1" fill="none" stroke="#a693b8" strokeWidth="1.1" />
        <circle cx="6" cy="15.5" r="5.1" fill="none" stroke="#a693b8" strokeWidth="1.1" />
        <line x1="-0.9" y1="15.2" x2="0.9" y2="15.2" stroke="#a693b8" strokeWidth="1.1" />

        {/* Rosy cheeks & happy smile */}
        <ellipse cx="-11" cy="21" rx="3" ry="1.8" fill="#ff9bb5" opacity="0.6" />
        <ellipse cx="11" cy="21" rx="3" ry="1.8" fill="#ff9bb5" opacity="0.6" />
        <path
          d="M-4.2 22.8 Q0 27 4.2 22.8"
          stroke="#7c3e4f"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Joined hands highlight */}
      <circle cx="90" cy="123" r="4.5" fill="#f7cfb5" />
    </svg>
  );
}
