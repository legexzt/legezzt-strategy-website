import React from 'react';

interface Props {
  diagramId: string;
}

export const BefaDiagramSvg: React.FC<Props> = ({ diagramId }) => {
  switch (diagramId) {
    case 'business-cycle':
      return (
        <svg viewBox="0 0 640 260" className="diagram-svg" role="img" aria-label="Business Cycle 4 Phases">
          <rect x="0" y="0" width="640" height="260" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          {/* Axes */}
          <line x1="56" y1="220" x2="604" y2="220" stroke="#7d8999" strokeWidth="1.5" />
          <line x1="56" y1="24" x2="56" y2="220" stroke="#7d8999" strokeWidth="1.5" />
          <text x="20" y="130" fill="#a8b2be" fontSize="11" transform="rotate(-90 20 130)" textAnchor="middle">Economic Activity / GDP</text>
          <text x="330" y="244" fill="#a8b2be" fontSize="11" textAnchor="middle">Time (Years)</text>
          {/* Secular Growth Trend Line */}
          <line x1="64" y1="168" x2="594" y2="88" stroke="#ffb84d" strokeWidth="1.5" strokeDasharray="6 5" opacity="0.85" />
          <text x="530" y="80" fill="#ffb84d" fontSize="10.5" fontWeight="700">Growth Trend</text>
          {/* Business Cycle Wave */}
          <path
            d="M 64 166 C 110 140, 145 58, 195 58 C 245 58, 285 182, 340 182 C 395 182, 445 50, 500 50 C 542 50, 570 105, 594 128"
            fill="none"
            stroke="#00f59b"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Phase Points */}
          <circle cx="195" cy="58" r="5.5" fill="#00f59b" />
          <text x="195" y="44" fill="#00f59b" fontSize="11.5" fontWeight="700" textAnchor="middle">1. Peak / Boom</text>
          <text x="116" y="106" fill="#dce3ea" fontSize="10.5" textAnchor="middle">Expansion</text>
          <text x="266" y="116" fill="#ff5c7c" fontSize="10.5" fontWeight="600" textAnchor="middle">Recession</text>
          <circle cx="340" cy="182" r="5.5" fill="#ff5c7c" />
          <text x="340" y="203" fill="#ff5c7c" fontSize="11.5" fontWeight="700" textAnchor="middle">Trough / Depression</text>
          <text x="424" y="110" fill="#00f59b" fontSize="10.5" fontWeight="600" textAnchor="middle">Recovery</text>
          <circle cx="500" cy="50" r="5.5" fill="#00f59b" />
          <text x="500" y="36" fill="#00f59b" fontSize="11" fontWeight="700" textAnchor="middle">Next Peak</text>
        </svg>
      );

    case 'business-entities':
      return (
        <svg viewBox="0 0 640 250" className="diagram-svg" role="img" aria-label="Types of Business Entities">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <rect x="215" y="18" width="210" height="36" rx="10" fill="rgba(0,245,155,0.14)" stroke="#00f59b" />
          <text x="320" y="40" fill="#00f59b" fontSize="13" fontWeight="800" textAnchor="middle">BUSINESS ENTITIES</text>
          <line x1="320" y1="54" x2="320" y2="76" stroke="#7d8999" strokeWidth="1.5" />
          <line x1="74" y1="76" x2="566" y2="76" stroke="#7d8999" strokeWidth="1.5" />
          {[
            { x: 74, title: 'Sole Trading', sub: '1 Owner · Unlimited Liability' },
            { x: 197, title: 'Partnership', sub: '2–50 Partners · Deed' },
            { x: 320, title: 'Joint Stock Co.', sub: 'Private / Public Ltd' },
            { x: 443, title: 'Cooperative', sub: 'Mutual Service Motto' },
            { x: 566, title: 'Public Sector', sub: 'Govt Owned / PSU' },
          ].map((item, idx) => (
            <g key={item.title}>
              <line x1={item.x} y1="76" x2={item.x} y2="104" stroke="#7d8999" strokeWidth="1.5" />
              <rect
                x={item.x - 54}
                y="104"
                width="108"
                height="62"
                rx="10"
                fill={idx === 2 ? 'rgba(255,184,77,0.12)' : 'rgba(255,255,255,0.05)'}
                stroke={idx === 2 ? '#ffb84d' : 'rgba(255,255,255,0.18)'}
              />
              <text x={item.x} y="128" fill="#f3f6fa" fontSize="11.5" fontWeight="700" textAnchor="middle">{item.title}</text>
              <text x={item.x} y="148" fill="#9aa6b4" fontSize="9.5" textAnchor="middle">{item.sub.split(' · ')[0]}</text>
              <text x={item.x} y="160" fill="#9aa6b4" fontSize="9" textAnchor="middle">{item.sub.split(' · ')[1] ?? ''}</text>
            </g>
          ))}
          <rect x="36" y="190" width="568" height="40" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.09)" />
          <text x="320" y="214" fill="#dce3ea" fontSize="11" textAnchor="middle">
            LLP (Limited Liability Partnership) blends Partnership flexibility with Limited Liability protection.
          </text>
        </svg>
      );

    case 'demand-supply':
      return (
        <svg viewBox="0 0 640 250" className="diagram-svg" role="img" aria-label="Law of Demand, Law of Supply and Market Equilibrium">
          <rect x="0" y="0" width="640" height="250" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <line x1="74" y1="210" x2="320" y2="210" stroke="#7d8999" strokeWidth="1.5" />
          <line x1="74" y1="30" x2="74" y2="210" stroke="#7d8999" strokeWidth="1.5" />
          <text x="48" y="120" fill="#a8b2be" fontSize="11" transform="rotate(-90 48 120)" textAnchor="middle">Price (₹)</text>
          <text x="197" y="232" fill="#a8b2be" fontSize="11" textAnchor="middle">Quantity</text>
          {/* Demand downward */}
          <line x1="95" y1="52" x2="295" y2="192" stroke="#00f59b" strokeWidth="3" />
          <text x="298" y="188" fill="#00f59b" fontSize="12" fontWeight="700">D (Demand)</text>
          {/* Supply upward */}
          <line x1="95" y1="190" x2="295" y2="52" stroke="#ffb84d" strokeWidth="3" />
          <text x="298" y="56" fill="#ffb84d" fontSize="12" fontWeight="700">S (Supply)</text>
          {/* Equilibrium */}
          <circle cx="195" cy="121" r="6" fill="#f3f6fa" stroke="#00f59b" strokeWidth="2.5" />
          <line x1="74" y1="121" x2="195" y2="121" stroke="#9aa6b4" strokeDasharray="4 4" />
          <line x1="195" y1="121" x2="195" y2="210" stroke="#9aa6b4" strokeDasharray="4 4" />
          <text x="64" y="125" fill="#f3f6fa" fontSize="11" textAnchor="end">P*</text>
          <text x="195" y="224" fill="#f3f6fa" fontSize="11" textAnchor="middle">Q*</text>
          <text x="208" y="114" fill="#f3f6fa" fontSize="11.5" fontWeight="700">E (Equilibrium)</text>
          {/* Right summary box */}
          <rect x="380" y="42" width="234" height="162" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
          <text x="398" y="72" fill="#00f59b" fontSize="12.5" fontWeight="700">Law of Demand (Inverse)</text>
          <text x="398" y="92" fill="#dce3ea" fontSize="11">Price ↑ ⇒ Quantity Demanded ↓</text>
          <text x="398" y="108" fill="#dce3ea" fontSize="11">Price ↓ ⇒ Quantity Demanded ↑</text>
          <line x1="398" y1="122" x2="594" y2="122" stroke="rgba(255,255,255,0.1)" />
          <text x="398" y="146" fill="#ffb84d" fontSize="12.5" fontWeight="700">Law of Supply (Direct)</text>
          <text x="398" y="166" fill="#dce3ea" fontSize="11">Price ↑ ⇒ Quantity Supplied ↑</text>
          <text x="398" y="182" fill="#dce3ea" fontSize="11">Price ↓ ⇒ Quantity Supplied ↓</text>
        </svg>
      );

    case 'elasticity-types':
      return (
        <svg viewBox="0 0 640 220" className="diagram-svg" role="img" aria-label="5 Types of Price Elasticity of Demand">
          <rect x="0" y="0" width="640" height="220" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          {[
            { x: 24, title: 'Ed = ∞', sub: 'Perfectly Elastic', line: 'M 42 92 L 116 92' },
            { x: 146, title: 'Ed = 0', sub: 'Perfectly Inelastic', line: 'M 192 54 L 192 146' },
            { x: 268, title: 'Ed > 1', sub: 'Relatively Elastic', line: 'M 284 78 L 362 114' },
            { x: 390, title: 'Ed < 1', sub: 'Relatively Inelastic', line: 'M 416 56 L 444 146' },
            { x: 512, title: 'Ed = 1', sub: 'Unitary Elastic', line: 'M 528 58 Q 542 122 606 140' },
          ].map((c) => (
            <g key={c.title}>
              <rect x={c.x} y="20" width="108" height="178" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.1)" />
              <line x1={c.x + 14} y1="48" x2={c.x + 14} y2="152" stroke="#7d8999" strokeWidth="1.2" />
              <line x1={c.x + 14} y1="152" x2={c.x + 96} y2="152" stroke="#7d8999" strokeWidth="1.2" />
              <path d={c.line} fill="none" stroke="#00f59b" strokeWidth="2.6" strokeLinecap="round" />
              <text x={c.x + 54} y="174" fill="#ffb84d" fontSize="12" fontWeight="700" textAnchor="middle">{c.title}</text>
              <text x={c.x + 54} y="190" fill="#dce3ea" fontSize="9.5" textAnchor="middle">{c.sub}</text>
            </g>
          ))}
        </svg>
      );

    case 'break-even-chart':
      return (
        <svg viewBox="0 0 640 270" className="diagram-svg" role="img" aria-label="Break Even Chart">
          <rect x="0" y="0" width="640" height="270" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <line x1="72" y1="226" x2="540" y2="226" stroke="#7d8999" strokeWidth="1.5" />
          <line x1="72" y1="26" x2="72" y2="226" stroke="#7d8999" strokeWidth="1.5" />
          <text x="38" y="128" fill="#a8b2be" fontSize="11" transform="rotate(-90 38 128)" textAnchor="middle">Cost &amp; Revenue (₹)</text>
          <text x="306" y="250" fill="#a8b2be" fontSize="11" textAnchor="middle">Output / Units Sold</text>
          {/* Profit & Loss shading */}
          <polygon points="72,164 290,124 72,226" fill="rgba(255,92,124,0.14)" />
          <polygon points="290,124 510,44 510,84" fill="rgba(0,245,155,0.16)" />
          {/* Fixed Cost line */}
          <line x1="72" y1="164" x2="510" y2="164" stroke="#9aa6b4" strokeWidth="2" strokeDasharray="6 4" />
          <text x="518" y="168" fill="#dce3ea" fontSize="11" fontWeight="600">Fixed Cost (FC)</text>
          {/* Total Cost line */}
          <line x1="72" y1="164" x2="510" y2="84" stroke="#ffb84d" strokeWidth="2.8" />
          <text x="518" y="88" fill="#ffb84d" fontSize="11" fontWeight="700">Total Cost (TC)</text>
          {/* Total Revenue line */}
          <line x1="72" y1="226" x2="510" y2="44" stroke="#00f59b" strokeWidth="3" />
          <text x="518" y="48" fill="#00f59b" fontSize="11" fontWeight="700">Total Revenue (TR)</text>
          {/* BEP Point */}
          <circle cx="290" cy="124" r="6" fill="#00f59b" stroke="#0b0e14" strokeWidth="2" />
          <line x1="290" y1="124" x2="290" y2="226" stroke="#00f59b" strokeDasharray="4 4" />
          <text x="290" y="106" fill="#f3f6fa" fontSize="11.5" fontWeight="800" textAnchor="middle">BEP (TR = TC)</text>
          <text x="150" y="192" fill="#ff5c7c" fontSize="11" fontWeight="700">LOSS ZONE</text>
          <text x="415" y="106" fill="#00f59b" fontSize="11" fontWeight="700">PROFIT ZONE</text>
          {/* Margin of Safety bracket */}
          <line x1="290" y1="212" x2="470" y2="212" stroke="#00f59b" strokeWidth="2" />
          <text x="380" y="206" fill="#00f59b" fontSize="10" fontWeight="700" textAnchor="middle">Margin of Safety</text>
        </svg>
      );

    case 'market-structures':
      return (
        <svg viewBox="0 0 640 245" className="diagram-svg" role="img" aria-label="Classification of Markets">
          <rect x="0" y="0" width="640" height="245" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <rect x="220" y="16" width="200" height="34" rx="10" fill="rgba(0,245,155,0.14)" stroke="#00f59b" />
          <text x="320" y="38" fill="#00f59b" fontSize="13" fontWeight="800" textAnchor="middle">CLASSIFICATION OF MARKETS</text>
          <line x1="320" y1="50" x2="320" y2="68" stroke="#7d8999" strokeWidth="1.5" />
          <line x1="90" y1="68" x2="550" y2="68" stroke="#7d8999" strokeWidth="1.5" />
          {[
            { x: 90, title: 'By Area', items: ['Local', 'Regional', 'National', 'International'] },
            { x: 243, title: 'By Time', items: ['Very Short', 'Short Period', 'Long Period', 'Secular'] },
            { x: 396, title: 'By Competition', items: ['Perfect Comp.', 'Monopoly', 'Monopolistic', 'Oligopoly'] },
            { x: 550, title: 'Nature of Goods', items: ['Commodity', 'Factor Market', 'Capital Market', 'Money Market'] },
          ].map((col, idx) => (
            <g key={col.title}>
              <line x1={col.x} y1="68" x2={col.x} y2="86" stroke="#7d8999" strokeWidth="1.5" />
              <rect
                x={col.x - 66}
                y="86"
                width="132"
                height="136"
                rx="10"
                fill={idx === 2 ? 'rgba(255,184,77,0.1)' : 'rgba(255,255,255,0.04)'}
                stroke={idx === 2 ? '#ffb84d' : 'rgba(255,255,255,0.14)'}
              />
              <text x={col.x} y="108" fill={idx === 2 ? '#ffb84d' : '#00f59b'} fontSize="11.5" fontWeight="700" textAnchor="middle">{col.title}</text>
              <line x1={col.x - 52} y1="118" x2={col.x + 52} y2="118" stroke="rgba(255,255,255,0.1)" />
              {col.items.map((item, j) => (
                <text key={item} x={col.x} y={139 + j * 21} fill="#dce3ea" fontSize="11" textAnchor="middle">• {item}</text>
              ))}
            </g>
          ))}
        </svg>
      );

    case 'accounting-cycle':
      return (
        <svg viewBox="0 0 640 230" className="diagram-svg" role="img" aria-label="8-Step Accounting Cycle">
          <rect x="0" y="0" width="640" height="230" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          {[
            { x: 30, y: 34, label: '1. Transactions', sub: 'Vouchers / Bills' },
            { x: 180, y: 34, label: '2. Journal', sub: 'Primary Entry' },
            { x: 330, y: 34, label: '3. Ledger', sub: 'Posting T-Accounts' },
            { x: 480, y: 34, label: '4. Trial Balance', sub: 'Arithmetic Check' },
            { x: 480, y: 138, label: '5. Adjustments', sub: 'Accruals / Dep.' },
            { x: 330, y: 138, label: '6. Adjusted TB', sub: 'Corrected Balances' },
            { x: 180, y: 138, label: '7. Final Accounts', sub: 'Trading, P&L, BS' },
            { x: 30, y: 138, label: '8. Closing Entries', sub: 'Next Period Open' },
          ].map((s, i) => (
            <g key={s.label}>
              <rect
                x={s.x}
                y={s.y}
                width="130"
                height="56"
                rx="10"
                fill={i === 6 ? 'rgba(0,245,155,0.13)' : 'rgba(255,255,255,0.04)'}
                stroke={i === 6 ? '#00f59b' : 'rgba(255,255,255,0.16)'}
              />
              <text x={s.x + 65} y={s.y + 24} fill="#f3f6fa" fontSize="11.5" fontWeight="700" textAnchor="middle">{s.label}</text>
              <text x={s.x + 65} y={s.y + 42} fill="#9aa6b4" fontSize="9.8" textAnchor="middle">{s.sub}</text>
            </g>
          ))}
          <path d="M 162 62 L 178 62 M 312 62 L 328 62 M 462 62 L 478 62 M 545 92 L 545 134 M 478 166 L 462 166 M 328 166 L 312 166 M 178 166 L 162 166 M 95 136 L 95 94" stroke="#00f59b" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'double-entry-rules':
      return (
        <svg viewBox="0 0 640 230" className="diagram-svg" role="img" aria-label="Classification of Accounts and 3 Golden Rules">
          <rect x="0" y="0" width="640" height="230" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <text x="320" y="34" fill="#00f59b" fontSize="13.5" fontWeight="800" textAnchor="middle">3 GOLDEN RULES OF DOUBLE-ENTRY ACCOUNTING</text>
          {[
            {
              x: 24,
              title: '1. Personal A/c',
              ex: 'Persons, Firms, Banks',
              dr: 'Debit: The Receiver',
              cr: 'Credit: The Giver',
              accent: '#00f59b',
            },
            {
              x: 226,
              title: '2. Real A/c',
              ex: 'Cash, Land, Machinery',
              dr: 'Debit: What Comes In',
              cr: 'Credit: What Goes Out',
              accent: '#ffb84d',
            },
            {
              x: 428,
              title: '3. Nominal A/c',
              ex: 'Rent, Salary, Sales',
              dr: 'Debit: Expenses & Losses',
              cr: 'Credit: Incomes & Gains',
              accent: '#f3f6fa',
            },
          ].map((card) => (
            <g key={card.title}>
              <rect x={card.x} y="54" width="188" height="154" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.15)" />
              <text x={card.x + 94} y="80" fill={card.accent} fontSize="13" fontWeight="800" textAnchor="middle">{card.title}</text>
              <text x={card.x + 94} y="100" fill="#9aa6b4" fontSize="10.5" textAnchor="middle">{card.ex}</text>
              <line x1={card.x + 16} y1="112" x2={card.x + 172} y2="112" stroke="rgba(255,255,255,0.1)" />
              <rect x={card.x + 14} y="124" width="160" height="32" rx="8" fill="rgba(0,245,155,0.12)" />
              <text x={card.x + 94} y="144" fill="#00f59b" fontSize="11" fontWeight="700" textAnchor="middle">{card.dr}</text>
              <rect x={card.x + 14} y="164" width="160" height="32" rx="8" fill="rgba(255,184,77,0.12)" />
              <text x={card.x + 94} y="184" fill="#ffb84d" fontSize="11" fontWeight="700" textAnchor="middle">{card.cr}</text>
            </g>
          ))}
        </svg>
      );

    case 'ratio-mindmap':
    default:
      return (
        <svg viewBox="0 0 640 230" className="diagram-svg" role="img" aria-label="Financial Ratio Analysis Classification">
          <rect x="0" y="0" width="640" height="230" rx="14" fill="#0b0e14" stroke="rgba(255,255,255,0.12)" />
          <rect x="210" y="16" width="220" height="34" rx="10" fill="rgba(0,245,155,0.14)" stroke="#00f59b" />
          <text x="320" y="38" fill="#00f59b" fontSize="12.5" fontWeight="800" textAnchor="middle">ACCOUNTING RATIOS (BY PURPOSE)</text>
          <line x1="320" y1="50" x2="320" y2="68" stroke="#7d8999" strokeWidth="1.5" />
          <line x1="90" y1="68" x2="550" y2="68" stroke="#7d8999" strokeWidth="1.5" />
          {[
            { x: 90, title: 'Liquidity', items: ['Current Ratio (2:1)', 'Quick Ratio (1:1)', 'Short-Term Safety'] },
            { x: 243, title: 'Profitability', items: ['Gross Profit %', 'Net Profit %', 'ROCE / ROI / EPS'] },
            { x: 396, title: 'Solvency', items: ['Debt-Equity Ratio', 'Proprietary Ratio', 'Interest Coverage'] },
            { x: 550, title: 'Turnover', items: ['Inventory Turnover', 'Debtors Turnover', 'Asset Efficiency'] },
          ].map((col, idx) => (
            <g key={col.title}>
              <line x1={col.x} y1="68" x2={col.x} y2="86" stroke="#7d8999" strokeWidth="1.5" />
              <rect
                x={col.x - 66}
                y="86"
                width="132"
                height="122"
                rx="10"
                fill="rgba(255,255,255,0.04)"
                stroke={idx < 2 ? '#00f59b' : '#ffb84d'}
                strokeOpacity="0.45"
              />
              <text x={col.x} y="108" fill={idx < 2 ? '#00f59b' : '#ffb84d'} fontSize="12" fontWeight="700" textAnchor="middle">{col.title}</text>
              <line x1={col.x - 50} y1="118" x2={col.x + 50} y2="118" stroke="rgba(255,255,255,0.1)" />
              {col.items.map((item, j) => (
                <text key={item} x={col.x} y={140 + j * 22} fill="#dce3ea" fontSize="10.5" textAnchor="middle">{item}</text>
              ))}
            </g>
          ))}
        </svg>
      );
  }
};
