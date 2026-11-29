import type { UnitName } from '../types/befa';

export interface UnitDashboardStripData {
  unit: UnitName;
  keywords: string[];
  keynotes: string[];
  examFocus: string;
}

export const BEFA_UNIT_STUDY_STRIP: UnitDashboardStripData[] = [
  {
    unit: 'Unit I',
    examFocus: 'Frequently tested focus: Business Entities or Business Cycle LAQs and Economics/Inflation SAQs.',
    keywords: [
      'Sole Proprietorship',
      'Partnership Deed',
      'Joint Stock Company',
      'Limited Liability (LLP)',
      'Boom / Peak / Trough',
      'Scarcity (Robbins)',
      'Micro vs Macro',
      'Demand-Pull & Cost-Push Inflation',
      'Equity vs Debt Capital',
      'Retained Earnings',
      'GDP / GNP / NFIA',
    ],
    keynotes: [
      'Business Structure (12M): Compare Sole Trading, Partnership, Joint Stock Co., Cooperative, and Public Enterprise using liability, continuity & capital.',
      'Business Cycle (6M/12M): Always draw the 4-phase sine wave around the upward secular trend line (Expansion → Peak → Recession → Trough → Recovery).',
      'Economics (Robbins): Scarcity + Unlimited Wants + Alternative Uses. Contrast Micro (individual firm) vs Macro (national economy) and Positive (what is) vs Normative (what ought to be).',
      'Sources of Finance: Internal (Retained earnings, Depreciation funds) vs External (Equity shares, Preference shares, Debentures, Term loans, Venture capital).',
    ],
  },
  {
    unit: 'Unit II',
    examFocus: 'High historical density: every topic in Unit II is HIGH tier, especially Elasticity and Demand Forecasting.',
    keywords: [
      'Law of Demand',
      'Ceteris Paribus',
      'Giffen & Veblen Exceptions',
      'Price Elasticity (Ed)',
      'Income & Cross Elasticity',
      'Consumer Survey & Delphi',
      'Sales Force Opinion',
      'Trend Projection',
      'Regression & Econometric',
      'Barometric Indicators',
      'Law of Supply',
    ],
    keynotes: [
      'Demand vs Law of Demand: Demand requires Desire + Ability to Pay + Willingness to Pay at a given price & time.',
      '5 Price Elasticities: Ed = ∞ (Perfectly Elastic), Ed = 0 (Perfectly Inelastic), Ed > 1 (Elastic), Ed < 1 (Inelastic), Ed = 1 (Unitary). Always draw the 5 mini graphs.',
      'Demand Forecasting (12M): Split cleanly into Survey/Qualitative (Consumer Survey, Sales Force Opinion, Delphi) and Statistical/Quantitative (Trend Projection, Regression, Econometric, Barometric).',
      'Law of Supply: Direct relationship (Price ↑ → Supply ↑) driven by Cost of Production, Technology, Input Prices & Taxes.',
    ],
  },
  {
    unit: 'Unit III',
    examFocus: 'BEP formulas + Factors of Production + Market Classification + 8 Pricing Methods dominate Part B.',
    keywords: [
      'Land / Labour / Capital / Entrepreneur',
      'Short-Run vs Long-Run Production',
      'Law of Variable Proportions',
      'Returns to Scale',
      'Cobb-Douglas (Q = A·L^α·K^β)',
      'Iso-Quants & MRTS',
      'BEP = FC / Contribution',
      'P/V Ratio & Margin of Safety',
      'Perfect Competition vs Monopoly',
      'Monopolistic & Oligopoly',
      'Price Skimming vs Penetration',
    ],
    keynotes: [
      'Break-Even Analysis (6M): Must write Contribution = SP − VC, BEP = FC / Contribution, 5 assumptions (fixed FC, constant VC/unit, single product, etc.) and 5 importance points + BEP chart.',
      'Factors of Production: 4 factors & rewards — Land (Rent), Labour (Wages), Capital (Interest), Organisation/Entrepreneur (Profit).',
      'Markets Classification: Organize by Area (Local–International), Time (Very Short–Secular), Competition (Perfect, Monopoly, Monopolistic, Oligopoly) & Nature of Goods.',
      'Pricing Methods: Cost-Plus, Marginal Cost, Target Return, Going-Rate, Sealed-Bid, Penetration, Price Skimming, and Psychological Pricing.',
    ],
  },
  {
    unit: 'Unit IV',
    examFocus: 'Expect 1 Theory LAQ (Accounting Concepts or Double Entry) + 1 Numerical (Journal Entries or Trading & P&L).',
    keywords: [
      'Separate Entity & Going Concern',
      'Money Measurement & Dual Aspect',
      'Accrual & Matching Concept',
      'Conservatism / Prudence',
      'Personal / Real / Nominal A/c',
      '3 Golden Rules',
      'Journalising (Primary Book)',
      'Ledger Posting (T-Account)',
      'Trial Balance Check',
      'Trading A/c (Gross Profit)',
      'P&L A/c & Balance Sheet',
    ],
    keynotes: [
      'Accounting Concepts vs Conventions: Concepts are foundational assumptions (Entity, Going Concern, Dual Aspect, Matching); Conventions are traditions (Conservatism, Consistency, Full Disclosure, Materiality).',
      'Double Entry Golden Rules: Personal (Dr Receiver / Cr Giver), Real (Dr What Comes In / Cr What Goes Out), Nominal (Dr Expenses & Losses / Cr Incomes & Gains).',
      'Trading & P&L Split: Direct expenses (Wages, Carriage Inward, Factory Rent) go to Trading A/c → Gross Profit; Indirect expenses (Salaries, Office Rent, Depreciation) go to P&L A/c → Net Profit.',
      'Accounting Cycle: 8 steps from Voucher/Transaction → Journal → Ledger → Trial Balance → Adjustments → Final Accounts → Closing.',
    ],
  },
  {
    unit: 'Unit V',
    examFocus: 'Liquidity + Profitability + Ratio Analysis importance are repeating 6M/12M anchors.',
    keywords: [
      'Current Ratio (Ideal 2:1)',
      'Quick / Acid-Test Ratio (1:1)',
      'Gross Profit & Net Profit %',
      'ROI & ROCE',
      'Debt-Equity & Solvency',
      'Inventory & Debtors Turnover',
      'Comparative & Common-Size',
      'Trend Percentage Analysis',
      'Cash Flow (Operating/Investing/Financing)',
      'Working Capital Management',
    ],
    keynotes: [
      '4 Ratio Families: Liquidity (short-term survival), Profitability (earning efficiency), Solvency (long-term debt capacity), Turnover (asset utilization speed).',
      'Liquidity Benchmarks: Current Ratio benchmark is 2:1; Quick Ratio benchmark is 1:1 (excludes Stock & Prepaid expenses from Current Assets).',
      'Tools of Financial Analysis: Ratio Analysis, Comparative Statements, Common-Size Statements, Trend Analysis, Fund Flow & Cash Flow Statements.',
      'Cash Flow vs Fund Flow: Cash Flow tracks actual cash inflows/outflows across Operating, Investing, and Financing activities (AS-3).',
    ],
  },
];
