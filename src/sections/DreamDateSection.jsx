import React from 'react';
import CuteCouple from '../components/CuteCouple';
import { siteConfig } from '../config/siteConfig';

/**
 * 4. DREAM DATE
 * Night ocean scene with glowing moon, stars, shimmering water reflection,
 * illuminated wooden pier, cute couple together, quote, and Continue button.
 */
export default function DreamDateSection({ names, onContinue }) {
  return (
    <section id="dream-date" className="section dream-section" aria-label="Dream Date scene">
      <div className="dream-stage">
        <svg
          className="dream-svg"
          viewBox="0 0 1200 620"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Romantic moonlit night ocean with glowing pathway and stars"
        >
          <defs>
            <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#141436" />
              <stop offset="48%" stopColor="#2c2b63" />
              <stop offset="86%" stopColor="#5c4b8f" />
              <stop offset="100%" stopColor="#8d6ca8" />
            </linearGradient>
            <linearGradient id="nightOcean" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3c3a7d" />
              <stop offset="35%" stopColor="#272d66" />
              <stop offset="100%" stopColor="#15193d" />
            </linearGradient>
            <radialGradient id="fullMoonHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fffdf2" stopOpacity="0.95" />
              <stop offset="28%" stopColor="#ffecf5" stopOpacity="0.5" />
              <stop offset="65%" stopColor="#bca6f5" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#bca6f5" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="pierWood" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b08982" />
              <stop offset="45%" stopColor="#7a5760" />
              <stop offset="100%" stopColor="#4c3547" />
            </linearGradient>
            <radialGradient id="pierLampGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff9db" stopOpacity="1" />
              <stop offset="35%" stopColor="#ffcf8c" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#ffcf8c" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Sky */}
          <rect x="0" y="0" width="1200" height="330" fill="url(#nightSky)" />

          {/* Twinkling stars inside scene */}
          {[
            [110, 62, 2.2],
            [210, 128, 1.8],
            [305, 58, 2.6],
            [412, 102, 1.7],
            [500, 48, 2.2],
            [725, 62, 2.4],
            [828, 125, 1.8],
            [935, 70, 2.8],
            [1040, 118, 2.1],
            [1120, 56, 1.9],
            [160, 200, 1.6],
            [355, 188, 2.0],
            [860, 204, 1.8],
            [1080, 212, 2.2],
          ].map(([cx, cy, r], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={r}
              fill="#fff7ff"
              className="scene-star"
              style={{ animationDelay: `${idx * 0.4}s` }}
            />
          ))}

          {/* Subtle shooting star */}
          <line
            x1="280"
            y1="82"
            x2="380"
            y2="112"
            stroke="#fff4f9"
            strokeWidth="2"
            strokeLinecap="round"
            className="shooting-star"
          />

          {/* Glowing Moon */}
          <circle cx="600" cy="148" r="145" fill="url(#fullMoonHalo)" />
          <circle cx="600" cy="148" r="46" fill="#fffaf0" />
          <circle cx="585" cy="136" r="8" fill="#f0e3da" opacity="0.5" />
          <circle cx="618" cy="158" r="10" fill="#ebdce3" opacity="0.45" />
          <circle cx="595" cy="168" r="5" fill="#ebdce3" opacity="0.4" />

          {/* Ocean */}
          <rect x="0" y="305" width="1200" height="315" fill="url(#nightOcean)" />

          {/* Moon reflection shimmering on ocean */}
          <g className="moon-shimmer">
            <ellipse cx="600" cy="322" rx="110" ry="8" fill="#fff3e2" opacity="0.72" />
            <ellipse cx="600" cy="342" rx="88" ry="6" fill="#ffe4f2" opacity="0.52" />
            <ellipse cx="600" cy="364" rx="68" ry="5" fill="#e6dcff" opacity="0.38" />
            <ellipse cx="600" cy="388" rx="52" ry="4" fill="#e6dcff" opacity="0.28" />
          </g>

          {/* Subtle distant waves */}
          <g stroke="#b8c4ff" strokeWidth="2" strokeLinecap="round" opacity="0.22" className="wave-drift">
            <path d="M90 365 Q160 356 230 365" fill="none" />
            <path d="M960 385 Q1040 375 1120 385" fill="none" />
            <path d="M130 480 Q210 470 290 480" fill="none" />
            <path d="M900 505 Q980 495 1060 505" fill="none" />
          </g>

          {/* Glowing wooden pier perspective */}
          <polygon points="525,355 675,355 835,620 365,620" fill="url(#pierWood)" />
          {/* Pier planks */}
          <g stroke="#342336" strokeWidth="2" opacity="0.42">
            <line x1="510" y1="382" x2="690" y2="382" />
            <line x1="490" y1="414" x2="710" y2="414" />
            <line x1="466" y1="452" x2="734" y2="452" />
            <line x1="438" y1="496" x2="762" y2="496" />
            <line x1="406" y1="548" x2="794" y2="548" />
            <line x1="376" y1="598" x2="824" y2="598" />
          </g>

          {/* Warm glowing string lanterns lining both sides of the pier */}
          {[
            [520, 355],
            [680, 355],
            [486, 412],
            [714, 412],
            [442, 488],
            [758, 488],
            [388, 578],
            [812, 578],
          ].map(([x, y], idx) => (
            <g key={`pier-lamp-${idx}`}>
              <rect x={x - 3} y={y - 36} width="6" height="42" rx="2" fill="#4f3747" />
              <circle cx={x} cy={y - 38} r="28" fill="url(#pierLampGlow)" className="bulb-twinkle" style={{ animationDelay: `${idx * 0.3}s` }} />
              <circle cx={x} cy={y - 38} r="5.5" fill="#fff7d6" />
            </g>
          ))}

          {/* Floating sky lanterns drifting softly */}
          {[
            [210, 225, 0],
            [975, 195, 1.4],
            [820, 248, 2.2],
          ].map(([x, y, delay], idx) => (
            <g key={`sky-lantern-${idx}`} transform={`translate(${x}, ${y})`}>
              <g className="sky-lantern-bob" style={{ animationDelay: `${delay}s` }}>
                <circle cx="0" cy="0" r="26" fill="url(#pierLampGlow)" opacity="0.55" />
                <rect x="-7" y="-9" width="14" height="17" rx="4" fill="#ffe1a8" />
                <rect x="-5" y="5" width="10" height="3" rx="1" fill="#f7b279" />
              </g>
            </g>
          ))}
        </svg>

        {/* Couple sitting/standing together gazing at the moonlit horizon */}
        <div className="dream-couple-anchor">
          <CuteCouple mood="night" showHeart={true} />
        </div>

        {/* Romantic Quote Overlay Card */}
        <div className="dream-quote-card">
          <span className="section-pill pill-night">{siteConfig.dreamDate.heading}</span>
          <blockquote className="dream-quote">
            “{siteConfig.dreamDate.quote}”
          </blockquote>
          <p className="dream-subtitle">
            {siteConfig.dreamDate.subtitle}{' '}
            <span className="dream-names">
              ({names.partnerOne || 'You'} &amp; {names.partnerTwo || 'Me'})
            </span>
          </p>
          <button type="button" className="btn btn-primary btn-glow" onClick={onContinue}>
            <span>{siteConfig.dreamDate.ctaLabel}</span>
            <span className="btn-arrow" aria-hidden="true">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
