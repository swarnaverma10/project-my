import React from 'react';
import CuteCouple from '../components/CuteCouple';

const DESTINATIONS = [
  {
    id: 'memories',
    label: 'Our Memories',
    emoji: '📸',
    subtitle: '4 moments I treasure',
    badgeClass: 'dest-memories',
    positionClass: 'pos-left',
  },
  {
    id: 'dream-date',
    label: 'Dream Date',
    emoji: '🌙',
    subtitle: 'Moonlit pier by the sea',
    badgeClass: 'dest-date',
    positionClass: 'pos-right',
  },
  {
    id: 'surprise',
    label: 'Special Surprise',
    emoji: '💌',
    subtitle: 'A letter waiting for you',
    badgeClass: 'dest-surprise',
    positionClass: 'pos-bottom',
  },
];

/**
 * 2. VIRTUAL WORLD
 * Illustrated pastel romantic island with ocean, swaying palm trees,
 * wooden boardwalk pathway, warm string lights, cute couple, and
 * three interactive destination pins.
 */
export default function VirtualWorldSection({ names, onNavigate }) {
  const displayPair = `${names.partnerOne || 'You'} & ${names.partnerTwo || 'Me'}`;

  return (
    <section id="world" className="section world-section" aria-label="Our Virtual Island">
      <div className="section-header">
        <span className="section-pill">Our Little Island</span>
        <h2 className="section-title">Welcome home, {displayPair}</h2>
        <p className="section-desc">
          Follow the glowing boardwalk and choose where we wander first.
        </p>
      </div>

      {/* Illustrated Island Stage */}
      <div className="island-stage">
        <svg
          className="island-svg"
          viewBox="0 0 1100 620"
          role="img"
          aria-label="Dreamy pastel island with ocean waves, palm trees, wooden pathway, and glowing fairy lights"
        >
          <defs>
            <linearGradient id="islandSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2e2d66" />
              <stop offset="45%" stopColor="#6c62a8" />
              <stop offset="82%" stopColor="#d99cc5" />
              <stop offset="100%" stopColor="#fbd1dc" />
            </linearGradient>
            <linearGradient id="islandSea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7b87cf" />
              <stop offset="50%" stopColor="#4f64a8" />
              <stop offset="100%" stopColor="#354078" />
            </linearGradient>
            <radialGradient id="islandSandGrad" cx="50%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#ffe7da" />
              <stop offset="68%" stopColor="#f0bfd1" />
              <stop offset="100%" stopColor="#d295b9" />
            </radialGradient>
            <radialGradient id="islandGrassGrad" cx="50%" cy="35%" r="58%">
              <stop offset="0%" stopColor="#9cd7c2" />
              <stop offset="70%" stopColor="#6db5a8" />
              <stop offset="100%" stopColor="#4b8b8e" />
            </radialGradient>
            <linearGradient id="woodPath" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f3caa4" />
              <stop offset="100%" stopColor="#b97b62" />
            </linearGradient>
            <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff7d1" stopOpacity="1" />
              <stop offset="40%" stopColor="#ffd38f" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ffd38f" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="moonGlowWorld" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff9e8" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#ffe5f1" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#ffe5f1" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Sky backdrop */}
          <rect x="0" y="0" width="1100" height="310" fill="url(#islandSky)" />

          {/* Soft crescent moon & halo */}
          <circle cx="885" cy="92" r="78" fill="url(#moonGlowWorld)" />
          <circle cx="885" cy="92" r="28" fill="#fff7e3" />
          <circle cx="897" cy="84" r="24" fill="#4f4888" opacity="0.72" />

          {/* Pastel clouds */}
          <g fill="#ffe9f4" opacity="0.32" className="cloud-drift-slow">
            <ellipse cx="220" cy="105" rx="88" ry="20" />
            <ellipse cx="265" cy="92" rx="52" ry="18" />
          </g>
          <g fill="#ffe9f4" opacity="0.26" className="cloud-drift-reverse">
            <ellipse cx="640" cy="84" rx="76" ry="16" />
            <ellipse cx="685" cy="74" rx="45" ry="14" />
          </g>

          {/* Ocean */}
          <rect x="0" y="255" width="1100" height="365" fill="url(#islandSea)" />

          {/* Gentle animated ocean ripples */}
          <g stroke="#e4ebff" strokeWidth="2.5" strokeLinecap="round" opacity="0.35" className="wave-drift">
            <path d="M80 315 Q130 307 180 315" fill="none" />
            <path d="M890 328 Q945 320 1000 328" fill="none" />
            <path d="M120 495 Q185 485 250 495" fill="none" />
            <path d="M830 512 Q895 502 960 512" fill="none" />
            <path d="M440 568 Q520 558 600 568" fill="none" />
          </g>

          {/* Island outer foam ring */}
          <ellipse cx="550" cy="435" rx="418" ry="146" fill="#fff1f8" opacity="0.26" />
          <ellipse cx="550" cy="428" rx="396" ry="136" fill="#ffeaf3" opacity="0.34" />

          {/* Sandy shore */}
          <ellipse cx="550" cy="420" rx="372" ry="126" fill="url(#islandSandGrad)" />

          {/* Lush pastel green center hill */}
          <ellipse cx="550" cy="396" rx="285" ry="96" fill="url(#islandGrassGrad)" />

          {/* Cozy little glowing heart-gazebo on back left */}
          <g transform="translate(295, 290)">
            <ellipse cx="0" cy="42" rx="42" ry="14" fill="#3a6d75" opacity="0.35" />
            <rect x="-26" y="4" width="6" height="36" rx="3" fill="#c98e75" />
            <rect x="20" y="4" width="6" height="36" rx="3" fill="#c98e75" />
            <path d="M-38 8 Q0 -34 38 8 Z" fill="#f7b7d2" stroke="#fff2f7" strokeWidth="2" />
            <circle cx="0" cy="-16" r="6" fill="#ffe29c" />
            <circle cx="0" cy="-16" r="22" fill="url(#lanternGlow)" />
          </g>

          {/* Little wooden photo signpost on right hill */}
          <g transform="translate(790, 308)">
            <rect x="-4" y="0" width="8" height="44" rx="3" fill="#a86d57" />
            <path d="M-36 4 L28 4 L38 14 L28 24 L-36 24 Z" fill="#ffd9c4" stroke="#b97b62" strokeWidth="2" />
            <circle cx="-18" cy="14" r="3" fill="#f284b0" />
            <circle cx="0" cy="14" r="3" fill="#f284b0" />
            <circle cx="18" cy="14" r="3" fill="#f284b0" />
          </g>

          {/* Wooden boardwalk pathway leading to front of island */}
          <path
            d="M465 552 C478 492 500 448 550 404 C600 448 622 492 635 552 Z"
            fill="url(#woodPath)"
          />
          {/* Individual wooden planks */}
          <g stroke="#99614d" strokeWidth="2" opacity="0.45">
            <line x1="472" y1="530" x2="628" y2="530" />
            <line x1="482" y1="506" x2="618" y2="506" />
            <line x1="494" y1="483" x2="606" y2="483" />
            <line x1="507" y1="461" x2="593" y2="461" />
            <line x1="521" y1="440" x2="579" y2="440" />
            <line x1="534" y1="421" x2="566" y2="421" />
          </g>

          {/* Left branch pathway to Memories */}
          <path
            d="M488 430 Q395 405 305 352"
            stroke="#e9bc98"
            strokeWidth="18"
            strokeLinecap="round"
            fill="none"
            opacity="0.88"
          />
          {/* Right branch pathway to Dream Date */}
          <path
            d="M612 430 Q705 405 795 352"
            stroke="#e9bc98"
            strokeWidth="18"
            strokeLinecap="round"
            fill="none"
            opacity="0.88"
          />

          {/* Decorative little flowers */}
          {[
            [420, 415, '#ffd0e2'],
            [442, 425, '#fff3b8'],
            [670, 412, '#ffd0e2'],
            [652, 428, '#c9dbff'],
            [355, 392, '#fff3b8'],
            [738, 396, '#ffd0e2'],
            [495, 368, '#ffe0ee'],
            [608, 365, '#fff3b8'],
          ].map(([cx, cy, color], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="5.5" fill={color} opacity="0.92" />
          ))}

          {/* Left Palm Tree */}
          <g className="palm-sway-left" transform="translate(230, 385)">
            <path d="M0 0 Q-18 -85 -40 -158" stroke="#9e6d56" strokeWidth="15" strokeLinecap="round" fill="none" />
            <g transform="translate(-40, -158)">
              <path d="M0 0 Q-56 -28 -102 18 Q-48 -2 0 0 Z" fill="#5da69b" />
              <path d="M0 0 Q-26 -68 -78 -48 Q-30 -28 0 0 Z" fill="#77c2b0" />
              <path d="M0 0 Q22 -70 76 -46 Q28 -26 0 0 Z" fill="#67b6a5" />
              <path d="M0 0 Q58 -22 98 24 Q48 2 0 0 Z" fill="#4f938d" />
              <path d="M0 0 Q-48 16 -74 52 Q-34 22 0 0 Z" fill="#4f938d" />
            </g>
          </g>

          {/* Right Palm Tree */}
          <g className="palm-sway-right" transform="translate(868, 385)">
            <path d="M0 0 Q18 -88 38 -155" stroke="#9e6d56" strokeWidth="15" strokeLinecap="round" fill="none" />
            <g transform="translate(38, -155)">
              <path d="M0 0 Q-56 -22 -100 22 Q-46 0 0 0 Z" fill="#4f938d" />
              <path d="M0 0 Q-22 -68 -72 -46 Q-26 -28 0 0 Z" fill="#77c2b0" />
              <path d="M0 0 Q26 -66 78 -46 Q30 -26 0 0 Z" fill="#67b6a5" />
              <path d="M0 0 Q56 -24 102 18 Q48 -2 0 0 Z" fill="#5da69b" />
              <path d="M0 0 Q48 16 74 52 Q34 22 0 0 Z" fill="#4f938d" />
            </g>
          </g>

          {/* Decorative glowing string lights curving behind the couple */}
          <path
            d="M235 280 Q550 355 865 280"
            stroke="#ffe8c2"
            strokeWidth="2"
            fill="none"
            opacity="0.72"
          />
          {[
            [295, 297],
            [365, 311],
            [435, 321],
            [505, 326],
            [575, 326],
            [645, 321],
            [715, 311],
            [785, 297],
          ].map(([x, y], idx) => (
            <g key={`bulb-${idx}`} className="bulb-twinkle" style={{ animationDelay: `${idx * 0.35}s` }}>
              <circle cx={x} cy={y} r="18" fill="url(#lanternGlow)" />
              <circle cx={x} cy={y} r="4.8" fill="#fff8d6" />
            </g>
          ))}

          {/* Wooden lantern posts lining the boardwalk */}
          {[
            [458, 520],
            [642, 520],
            [486, 466],
            [614, 466],
          ].map(([x, y], idx) => (
            <g key={`post-${idx}`}>
              <rect x={x - 3} y={y - 26} width="6" height="30" rx="2" fill="#8f5d4c" />
              <circle cx={x} cy={y - 28} r="20" fill="url(#lanternGlow)" />
              <circle cx={x} cy={y - 28} r="5.5" fill="#fff6cf" />
            </g>
          ))}
        </svg>

        {/* Cute cartoon couple standing together on the wooden pathway */}
        <div className="island-couple-anchor">
          <CuteCouple mood="day" showHeart={true} />
        </div>

        {/* Desktop floating interactive destination pins on the island */}
        <div className="island-pins-desktop" aria-label="Island destinations">
          {DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              type="button"
              className={`destination-pin ${dest.badgeClass} ${dest.positionClass}`}
              onClick={() => onNavigate(dest.id)}
            >
              <span className="dest-emoji" aria-hidden="true">
                {dest.emoji}
              </span>
              <span className="dest-text">
                <strong>{dest.label}</strong>
                <small>{dest.subtitle}</small>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Mobile-first / accessible destination cards */}
      <div className="destination-cards-grid">
        {DESTINATIONS.map((dest) => (
          <button
            key={`card-${dest.id}`}
            type="button"
            className={`destination-card ${dest.badgeClass}`}
            onClick={() => onNavigate(dest.id)}
          >
            <span className="dest-card-icon" aria-hidden="true">
              {dest.emoji}
            </span>
            <span className="dest-card-copy">
              <strong>{dest.label}</strong>
              <small>{dest.subtitle}</small>
            </span>
            <span className="dest-card-arrow" aria-hidden="true">
              →
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
