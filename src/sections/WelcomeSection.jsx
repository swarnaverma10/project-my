import React from 'react';
import { siteConfig } from '../config/siteConfig';

/**
 * 1. WELCOME SCREEN
 * Full-screen dreamy pastel sunset island scene with editable couple names
 * and the "Enter Our World" button.
 */
export default function WelcomeSection({ names, onChangeName, onEnter }) {
  return (
    <section id="welcome" className="section welcome-section" aria-label="Welcome screen">
      {/* Layered sunset sky, glowing sun, soft clouds & ocean horizon */}
      <div className="welcome-backdrop" aria-hidden="true">
        <div className="sunset-glow" />
        <div className="sunset-sun" />

        <svg
          className="welcome-scenery"
          viewBox="0 0 1440 520"
          preserveAspectRatio="xMidYMax slice"
        >
          <defs>
            <linearGradient id="welcomeOcean" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f8b7d5" stopOpacity="0.85" />
              <stop offset="32%" stopColor="#9c93d9" stopOpacity="0.92" />
              <stop offset="72%" stopColor="#5d6cb5" />
              <stop offset="100%" stopColor="#3c4480" />
            </linearGradient>
            <linearGradient id="welcomeSand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f7d6cb" />
              <stop offset="100%" stopColor="#d99fb8" />
            </linearGradient>
            <linearGradient id="shimmerGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff2cf" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#ffd2e6" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Soft distant clouds */}
          <g fill="#ffeaf4" opacity="0.48" className="cloud-drift-slow">
            <ellipse cx="260" cy="110" rx="110" ry="26" />
            <ellipse cx="315" cy="96" rx="68" ry="24" />
            <ellipse cx="215" cy="100" rx="56" ry="20" />
          </g>
          <g fill="#ffe4ef" opacity="0.38" className="cloud-drift-reverse">
            <ellipse cx="1140" cy="128" rx="125" ry="28" />
            <ellipse cx="1195" cy="112" rx="70" ry="25" />
            <ellipse cx="1075" cy="116" rx="62" ry="22" />
          </g>

          {/* Ocean */}
          <rect x="0" y="250" width="1440" height="270" fill="url(#welcomeOcean)" />

          {/* Sun reflection path on ocean */}
          <ellipse cx="720" cy="272" rx="130" ry="12" fill="url(#shimmerGrad)" />
          <ellipse cx="720" cy="298" rx="102" ry="8" fill="#fff0d9" opacity="0.45" />
          <ellipse cx="720" cy="322" rx="76" ry="6" fill="#ffe4ee" opacity="0.32" />
          <ellipse cx="720" cy="346" rx="52" ry="4" fill="#ffe4ee" opacity="0.24" />

          {/* Distant dreamy island silhouette */}
          <path
            d="M0 315 Q190 250 380 305 Q520 345 640 318 L640 520 L0 520 Z"
            fill="#4c4a82"
            opacity="0.55"
          />
          <path
            d="M900 320 Q1120 245 1440 302 L1440 520 L900 520 Z"
            fill="#4c4a82"
            opacity="0.5"
          />

          {/* Soft foreground sandy island curve */}
          <path
            d="M-40 420 Q360 358 720 386 Q1090 415 1480 368 L1480 540 L-40 540 Z"
            fill="url(#welcomeSand)"
          />
          <path
            d="M-40 432 Q360 374 720 400 Q1090 426 1480 382"
            fill="none"
            stroke="#fff4f9"
            strokeWidth="4"
            opacity="0.5"
          />

          {/* Left palm silhouette */}
          <g className="palm-sway-left" transform="translate(115, 425)">
            <path d="M0 0 Q-18 -115 -34 -205" stroke="#362c59" strokeWidth="14" strokeLinecap="round" fill="none" />
            <g transform="translate(-34, -205)" fill="#3d3266">
              <path d="M0 0 Q-58 -36 -110 8 Q-58 -6 0 0 Z" />
              <path d="M0 0 Q-34 -72 -88 -54 Q-38 -36 0 0 Z" />
              <path d="M0 0 Q20 -78 72 -58 Q28 -36 0 0 Z" />
              <path d="M0 0 Q64 -30 112 18 Q58 0 0 0 Z" />
              <path d="M0 0 Q-54 12 -86 58 Q-40 24 0 0 Z" />
            </g>
          </g>

          {/* Right palm silhouette */}
          <g className="palm-sway-right" transform="translate(1320, 412)">
            <path d="M0 0 Q22 -118 32 -200" stroke="#362c59" strokeWidth="14" strokeLinecap="round" fill="none" />
            <g transform="translate(32, -200)" fill="#3d3266">
              <path d="M0 0 Q-62 -32 -114 14 Q-58 -4 0 0 Z" />
              <path d="M0 0 Q-26 -78 -78 -56 Q-32 -36 0 0 Z" />
              <path d="M0 0 Q30 -72 86 -52 Q36 -32 0 0 Z" />
              <path d="M0 0 Q60 -22 106 24 Q52 2 0 0 Z" />
              <path d="M0 0 Q52 14 78 58 Q36 22 0 0 Z" />
            </g>
          </g>
        </svg>
      </div>

      {/* Main glass welcome card */}
      <div className="welcome-content">
        <span className="eyebrow-badge">New Year’s Eve • 2026 → 2027</span>

        <h1 className="welcome-heading">{siteConfig.welcome.heading}</h1>
        <p className="welcome-subtitle">{siteConfig.welcome.subtitle}</p>

        {/* Editable couple names */}
        <div className="names-card" aria-label="Couple names">
          <div className="name-field">
            <label htmlFor="partner-one" className="name-label">
              Your name
            </label>
            <input
              id="partner-one"
              type="text"
              className="name-input"
              value={names.partnerOne}
              onChange={(e) => onChangeName('partnerOne', e.target.value)}
              placeholder="Name 1"
              maxLength={24}
              aria-label="First partner name"
            />
          </div>

          <span className="names-heart" aria-hidden="true">
            ♥
          </span>

          <div className="name-field">
            <label htmlFor="partner-two" className="name-label">
              Their name
            </label>
            <input
              id="partner-two"
              type="text"
              className="name-input"
              value={names.partnerTwo}
              onChange={(e) => onChangeName('partnerTwo', e.target.value)}
              placeholder="Name 2"
              maxLength={24}
              aria-label="Second partner name"
            />
          </div>
        </div>
        <p className="names-hint">Tip: tap either name above to personalize your island</p>

        <button type="button" className="btn btn-primary btn-glow" onClick={onEnter}>
          <span>{siteConfig.welcome.ctaLabel}</span>
          <span className="btn-arrow" aria-hidden="true">
            →
          </span>
        </button>
      </div>

      <button
        type="button"
        className="scroll-cue"
        onClick={onEnter}
        aria-label="Scroll to Our Virtual Island"
      >
        <span />
      </button>
    </section>
  );
}
