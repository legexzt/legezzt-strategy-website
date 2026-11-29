import React from 'react';

/**
 * Secondary Laurel-Z / Shield-Z Crest used strictly in Question Bank & Model Set headers
 * per Visual Brief §9 (while Hero Entrance preserves the folded gunmetal Z).
 */
export const LaurelZCrest: React.FC<{ size?: number }> = ({ size = 54 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 80 80"
    fill="none"
    role="img"
    aria-label="Legezt Strategy Academic Crest"
  >
    {/* Left & Right Laurel Wreaths */}
    <path
      d="M20 56 C12 46, 12 28, 22 18"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      opacity="0.72"
    />
    <path
      d="M60 56 C68 46, 68 28, 58 18"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      opacity="0.72"
    />
    {[22, 30, 38, 46, 52].map((y, idx) => (
      <g key={y} fill="currentColor" opacity="0.65">
        <ellipse
          cx={14 + idx * 1.1}
          cy={y}
          rx="4.2"
          ry="2.1"
          transform={`rotate(${-32 + idx * 12} ${14 + idx * 1.1} ${y})`}
        />
        <ellipse
          cx={66 - idx * 1.1}
          cy={y}
          rx="4.2"
          ry="2.1"
          transform={`rotate(${32 - idx * 12} ${66 - idx * 1.1} ${y})`}
        />
      </g>
    ))}
    {/* Inner Shield Ring */}
    <path
      d="M27 22 H53 V43 C53 53, 40 61, 40 61 C40 61, 27 53, 27 43 Z"
      stroke="currentColor"
      strokeWidth="1.6"
      fill="currentColor"
      fillOpacity="0.06"
    />
    <text
      x="40"
      y="46"
      textAnchor="middle"
      fill="currentColor"
      fontFamily="Newsreader, Georgia, serif"
      fontSize="22"
      fontWeight="600"
    >
      Z
    </text>
  </svg>
);

export const LordsHeaderMark: React.FC = () => (
  <span
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      padding: '4px 10px',
      borderRadius: 999,
      border: '1px solid var(--app-border)',
      background: 'var(--app-surface)',
      fontSize: '0.73rem',
      fontWeight: 700,
      letterSpacing: '0.06em',
      color: 'var(--app-ink-secondary)',
    }}
  >
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2L20 6V12C20 17.2 16.6 21 12 22C7.4 21 4 17.2 4 12V6L12 2Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M8.5 9.5H15.5L9 15.5H15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    LORDS · LR24 V-SEM SEE
  </span>
);
