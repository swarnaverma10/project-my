import React from 'react';

const NAV_ITEMS = [
  { id: 'welcome', label: 'Welcome' },
  { id: 'world', label: 'Our Island' },
  { id: 'memories', label: 'Memories' },
  { id: 'dream-date', label: 'Dream Date' },
  { id: 'surprise', label: 'Surprise' },
  { id: 'celebration', label: '2027' },
];

export default function SectionNav({ activeSection, onNavigate }) {
  return (
    <nav className="section-dots" aria-label="Page sections">
      {NAV_ITEMS.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`section-dot ${isActive ? 'is-active' : ''}`}
            onClick={() => onNavigate(item.id)}
            aria-label={`Jump to ${item.label}`}
            aria-current={isActive ? 'true' : undefined}
            title={item.label}
          >
            <span className="dot-tooltip">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
