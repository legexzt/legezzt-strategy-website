import React from 'react';
import type { SubjectCode } from '../types/app';

interface Props {
  code: SubjectCode;
  customBefaUrl?: string | null;
  compact?: boolean;
}

export const SubjectArtwork: React.FC<Props> = ({ code, customBefaUrl, compact = false }) => {
  if (code === 'BEFA' && customBefaUrl) {
    return (
      <img
        src={customBefaUrl}
        alt="BEFA Custom Cover"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          borderRadius: 10,
          border: '1px solid rgba(255,255,255,0.16)',
        }}
      />
    );
  }

  switch (code) {
    case 'BEFA':
      return (
        <svg
          viewBox="0 0 220 155"
          width="100%"
          height="100%"
          role="img"
          aria-label="BEFA Accounts Ledger and Books"
        >
          {/* Stacked background ledger volumes */}
          <g transform="translate(105, 8)">
            <rect x="6" y="4" width="96" height="24" rx="4" fill="#2a312d" stroke="#8b948c" strokeOpacity="0.45" />
            <line x1="14" y1="10" x2="94" y2="10" stroke="#c8bfa9" strokeOpacity="0.28" />
            <rect x="0" y="22" width="102" height="28" rx="4" fill="#222824" stroke="#a6b0a7" strokeOpacity="0.45" />
            <line x1="10" y1="30" x2="92" y2="30" stroke="#e5dec9" strokeOpacity="0.32" />
          </g>
          {/* Open Accounts Ledger */}
          <g transform="translate(8, 34) rotate(-4 95 55)">
            <rect x="6" y="8" width="176" height="104" rx="6" fill="#222624" stroke="#b6ae9a" strokeOpacity="0.5" />
            <rect x="11" y="12" width="166" height="94" rx="4" fill="#ebe3d1" />
            {/* Center book spine */}
            <line x1="94" y1="12" x2="94" y2="106" stroke="#b4aa94" strokeWidth="2" />
            {/* Left page lines */}
            <text x="52" y="27" textAnchor="middle" fill="#262c27" fontFamily="Newsreader, Georgia, serif" fontSize="9.5" fontWeight="600">
              Accounts
            </text>
            <line x1="19" y1="33" x2="87" y2="33" stroke="#7f7765" strokeWidth="0.8" />
            <text x="20" y="45" fill="#464c47" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="7" fontWeight="600">Particulars</text>
            <text x="64" y="45" fill="#464c47" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="7" fontWeight="600">Debit</text>
            <line x1="19" y1="49" x2="87" y2="49" stroke="#99917e" strokeWidth="0.7" />
            <text x="20" y="61" fill="#2b302c" fontSize="7.2">Sales</text>
            <text x="62" y="61" fill="#1e4b35" fontFamily="JetBrains Mono, monospace" fontSize="6.8">1,20,000</text>
            <text x="20" y="75" fill="#2b302c" fontSize="7.2">Expenses</text>
            <text x="65" y="75" fill="#434944" fontFamily="JetBrains Mono, monospace" fontSize="6.8">72,500</text>
            <line x1="19" y1="81" x2="87" y2="81" stroke="#8c8472" strokeWidth="0.7" />
            <text x="20" y="93" fill="#181c19" fontSize="7.4" fontWeight="700">Profit</text>
            <text x="65" y="93" fill="#1e4b35" fontFamily="JetBrains Mono, monospace" fontSize="7.2" fontWeight="700">47,500</text>

            {/* Right page ledger lines */}
            <text x="135" y="27" textAnchor="middle" fill="#262c27" fontFamily="Newsreader, Georgia, serif" fontSize="8.5">
              Credit · Ratios
            </text>
            {[38, 50, 62, 74, 86, 97].map((y) => (
              <line key={y} x1="102" y1={y} x2="169" y2={y} stroke="#b6ad99" strokeWidth="0.7" />
            ))}
            <polyline
              points="106,84 122,72 138,76 154,54 166,44"
              fill="none"
              stroke="#1f5a3e"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
          {/* Wooden pencil across bottom right */}
          {!compact && (
            <g transform="translate(88, 126) rotate(-13)">
              <rect x="0" y="0" width="94" height="7" rx="2" fill="#c9a870" stroke="#30281c" strokeWidth="0.7" />
              <polygon points="0,0 -11,3.5 0,7" fill="#dfd1b8" />
              <polygon points="-8,2.5 -11,3.5 -8,4.5" fill="#1e221f" />
              <rect x="86" y="0" width="9" height="7" rx="1" fill="#7c877f" />
            </g>
          )}
        </svg>
      );

    case 'CN':
      return (
        <svg viewBox="0 0 220 155" width="100%" height="100%" role="img" aria-label="Computer Networks Connected Nodes">
          <defs>
            <radialGradient id="cnNodeGlow" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#d9ece7" />
              <stop offset="55%" stopColor="#6c8b87" />
              <stop offset="100%" stopColor="#1b2829" />
            </radialGradient>
          </defs>
          {/* Wireframe mesh links */}
          <g stroke="#8fc7bc" strokeOpacity="0.46" strokeWidth="1.3">
            <line x1="56" y1="42" x2="122" y2="28" />
            <line x1="122" y1="28" x2="182" y2="54" />
            <line x1="56" y1="42" x2="112" y2="78" />
            <line x1="122" y1="28" x2="112" y2="78" />
            <line x1="182" y1="54" x2="112" y2="78" />
            <line x1="42" y1="112" x2="112" y2="78" />
            <line x1="42" y1="112" x2="56" y2="42" />
            <line x1="42" y1="112" x2="162" y2="122" />
            <line x1="112" y1="78" x2="162" y2="122" />
            <line x1="182" y1="54" x2="162" y2="122" />
          </g>
          {/* Connected 3D spheres */}
          {[
            { cx: 56, cy: 42, r: 10 },
            { cx: 122, cy: 28, r: 9 },
            { cx: 182, cy: 54, r: 11 },
            { cx: 42, cy: 112, r: 11 },
            { cx: 162, cy: 122, r: 10 },
            { cx: 112, cy: 78, r: 17 },
          ].map((n, i) => (
            <g key={i}>
              <circle cx={n.cx} cy={n.cy} r={n.r + 4} fill="rgba(125, 211, 200, 0.12)" />
              <circle cx={n.cx} cy={n.cy} r={n.r} fill="url(#cnNodeGlow)" stroke="#cfe6e2" strokeOpacity="0.5" />
            </g>
          ))}
        </svg>
      );

    case 'OS':
      return (
        <svg viewBox="0 0 220 155" width="100%" height="100%" role="img" aria-label="Operating Systems Kernel Rings">
          <circle cx="112" cy="78" r="54" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" strokeDasharray="5 4" />
          <circle cx="112" cy="78" r="37" fill="rgba(43,107,77,0.16)" stroke="#7ee8b4" strokeOpacity="0.45" strokeWidth="1.5" />
          <circle cx="112" cy="78" r="18" fill="#1e4632" stroke="#b9f5d8" strokeOpacity="0.7" strokeWidth="1.5" />
          <text x="112" y="81" textAnchor="middle" fill="#eff6f1" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fontWeight="700">
            KERN
          </text>
          {/* Scheduling bars */}
          <rect x="26" y="132" width="42" height="9" rx="3" fill="#6ef7bd" fillOpacity="0.75" />
          <rect x="72" y="132" width="58" height="9" rx="3" fill="#e5dec9" fillOpacity="0.7" />
          <rect x="134" y="132" width="60" height="9" rx="3" fill="#ffb84d" fillOpacity="0.75" />
        </svg>
      );

    case 'AI':
      return (
        <svg viewBox="0 0 220 155" width="100%" height="100%" role="img" aria-label="Artificial Intelligence Heuristic Search Tree">
          <g stroke="rgba(220, 230, 224, 0.4)" strokeWidth="1.4">
            <line x1="110" y1="28" x2="62" y2="74" />
            <line x1="110" y1="28" x2="158" y2="74" />
            <line x1="62" y1="74" x2="36" y2="124" />
            <line x1="62" y1="74" x2="88" y2="124" />
            <line x1="158" y1="74" x2="136" y2="124" />
            <line x1="158" y1="74" x2="184" y2="124" />
          </g>
          {/* Optimal A* path highlight */}
          <polyline points="110,28 158,74 136,124" fill="none" stroke="#6ef7bd" strokeWidth="2.4" />
          {[
            { x: 110, y: 28, active: true, label: 'S' },
            { x: 62, y: 74, active: false, label: 'A' },
            { x: 158, y: 74, active: true, label: 'B' },
            { x: 36, y: 124, active: false, label: 'C' },
            { x: 88, y: 124, active: false, label: 'D' },
            { x: 136, y: 124, active: true, label: 'G' },
            { x: 184, y: 124, active: false, label: 'E' },
          ].map((node) => (
            <g key={node.label}>
              <circle
                cx={node.x}
                cy={node.y}
                r="13"
                fill={node.active ? '#1d4f38' : '#252b28'}
                stroke={node.active ? '#6ef7bd' : 'rgba(255,255,255,0.35)'}
                strokeWidth="1.5"
              />
              <text x={node.x} y={node.y + 4} textAnchor="middle" fill="#f3eee3" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'BDS':
    default:
      return (
        <svg viewBox="0 0 220 155" width="100%" height="100%" role="img" aria-label="Basics of Data Science Distribution and DataFrame">
          <rect x="26" y="22" width="168" height="110" rx="8" fill="#1e2421" stroke="rgba(255,255,255,0.22)" />
          <line x1="42" y1="114" x2="180" y2="114" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />
          <path
            d="M 44 112 C 66 112, 84 42, 110 42 C 136 42, 154 112, 176 112"
            fill="rgba(110, 247, 189, 0.18)"
            stroke="#6ef7bd"
            strokeWidth="2.2"
          />
          {[
            [64, 92],
            [88, 70],
            [110, 56],
            [128, 78],
            [150, 96],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#f3eee3" />
          ))}
          <text x="110" y="128" textAnchor="middle" fill="#b7bdb7" fontFamily="JetBrains Mono, monospace" fontSize="8.5">
            df.head(5) · μ ± σ
          </text>
        </svg>
      );
  }
};
