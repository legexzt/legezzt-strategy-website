import type { DiagramAsset, FormulaAsset } from '../types/befa';

export const BEFA_FORMULAS: FormulaAsset[] = [
  {
    id: 'u1-gdp-gnp',
    unit: 'Unit I',
    title: 'National Income Core Identities (GDP, GNP, NNP)',
    plainNote: 'GDP = C + I + G + (X − M), GNP = GDP + NFIA, NNP = GNP − Depreciation',
    src: '/formulas/u1-gdp-gnp.png',
  },
  {
    id: 'u2-price-elasticity',
    unit: 'Unit II',
    title: 'Price Elasticity of Demand (Ed)',
    plainNote: 'Ratio of percentage change in quantity demanded to percentage change in price',
    src: '/formulas/u2-price-elasticity.png',
  },
  {
    id: 'u2-income-cross-elasticity',
    unit: 'Unit II',
    title: 'Income Elasticity (Ey) & Cross Elasticity (Exy)',
    plainNote: 'Measures demand sensitivity to consumer income and related goods prices',
    src: '/formulas/u2-income-cross-elasticity.png',
  },
  {
    id: 'u3-cobb-douglas',
    unit: 'Unit III',
    title: 'Cobb-Douglas Production Function',
    plainNote: 'Q = A · L^α · K^β showing labour/capital contributions and returns to scale',
    src: '/formulas/u3-cobb-douglas.png',
  },
  {
    id: 'u3-bep-units',
    unit: 'Unit III',
    title: 'Break-Even Point (in Units) & Contribution',
    plainNote: 'BEP Units = Fixed Cost divided by (Selling Price − Variable Cost)',
    src: '/formulas/u3-bep-units.png',
  },
  {
    id: 'u3-bep-sales',
    unit: 'Unit III',
    title: 'P/V Ratio & Break-Even Sales (₹)',
    plainNote: 'P/V Ratio and Break-Even Sales value in rupees',
    src: '/formulas/u3-bep-sales.png',
  },
  {
    id: 'u3-margin-of-safety',
    unit: 'Unit III',
    title: 'Margin of Safety (₹ & %)',
    plainNote: 'Excess of actual sales above Break-Even sales',
    src: '/formulas/u3-margin-of-safety.png',
  },
  {
    id: 'u3-cost-equations',
    unit: 'Unit III',
    title: 'Total, Average & Marginal Cost',
    plainNote: 'Core short-run production cost identities',
    src: '/formulas/u3-cost-equations.png',
  },
  {
    id: 'u4-accounting-equation',
    unit: 'Unit IV',
    title: 'Fundamental Accounting Equation',
    plainNote: 'Assets equal Liabilities plus Owner Capital',
    src: '/formulas/u4-accounting-equation.png',
  },
  {
    id: 'u4-gross-net-profit',
    unit: 'Unit IV',
    title: 'Trading Gross Profit & Net Profit',
    plainNote: 'Core final accounts profit formulas',
    src: '/formulas/u4-gross-net-profit.png',
  },
  {
    id: 'u5-liquidity-ratios',
    unit: 'Unit V',
    title: 'Liquidity Ratios (Current & Quick)',
    plainNote: 'Short-term obligation coverage ratios',
    src: '/formulas/u5-liquidity-ratios.png',
  },
  {
    id: 'u5-profitability-ratios',
    unit: 'Unit V',
    title: 'Profitability Ratios (GP %, NP %, ROCE)',
    plainNote: 'Profit margin and return on capital employed',
    src: '/formulas/u5-profitability-ratios.png',
  },
  {
    id: 'u5-solvency-ratios',
    unit: 'Unit V',
    title: 'Long-Term Solvency Ratios',
    plainNote: 'Debt-Equity and Interest Coverage formulas',
    src: '/formulas/u5-solvency-ratios.png',
  },
  {
    id: 'u5-turnover-ratios',
    unit: 'Unit V',
    title: 'Activity / Turnover Ratios',
    plainNote: 'Inventory Turnover and Debtors Turnover formulas',
    src: '/formulas/u5-turnover-ratios.png',
  },
];

export const FORMULA_BY_ID = new Map<string, FormulaAsset>(
  BEFA_FORMULAS.map((f) => [f.id, f])
);

export const BEFA_DIAGRAMS: DiagramAsset[] = [
  {
    id: 'business-cycle',
    unit: 'Unit I',
    title: 'Business Cycle — 4 Phases & Secular Trend',
    caption: 'Expansion (Boom) → Peak → Recession (Contraction) → Depression (Trough) → Recovery',
  },
  {
    id: 'business-entities',
    unit: 'Unit I',
    title: 'Business Entities Classification Tree',
    caption: 'Sole Proprietorship · Partnership · Joint Stock Company · Cooperative Society · Public Enterprise',
  },
  {
    id: 'demand-supply',
    unit: 'Unit II',
    title: 'Law of Demand, Supply & Equilibrium Price',
    caption: 'Downward-sloping Demand curve (D) intersecting upward-sloping Supply curve (S) at equilibrium E',
  },
  {
    id: 'elasticity-types',
    unit: 'Unit II',
    title: '5 Types of Price Elasticity of Demand',
    caption: 'Perfectly Elastic (∞) · Perfectly Inelastic (0) · Unitary (=1) · Elastic (>1) · Inelastic (<1)',
  },
  {
    id: 'break-even-chart',
    unit: 'Unit III',
    title: 'Break-Even Chart (Cost-Volume-Profit)',
    caption: 'Total Cost & Total Revenue intersect at BEP; Loss zone below BEP, Profit & Margin of Safety above BEP',
  },
  {
    id: 'market-structures',
    unit: 'Unit III',
    title: 'Classification of Markets Tree',
    caption: 'By Area, Time, Competition (Perfect, Monopoly, Monopolistic, Oligopoly), and Nature of Goods',
  },
  {
    id: 'accounting-cycle',
    unit: 'Unit IV',
    title: '8-Step Accounting Cycle Loop',
    caption: 'Transactions → Journal → Ledger → Trial Balance → Adjustments → Adjusted TB → Final Accounts → Closing',
  },
  {
    id: 'double-entry-rules',
    unit: 'Unit IV',
    title: 'Classification of Accounts & 3 Golden Rules',
    caption: 'Personal (Receiver Dr / Giver Cr) · Real (In Dr / Out Cr) · Nominal (Expenses Dr / Incomes Cr)',
  },
  {
    id: 'ratio-mindmap',
    unit: 'Unit V',
    title: 'Financial Ratio Analysis Framework',
    caption: 'Liquidity · Profitability · Solvency (Leverage) · Activity (Turnover) Ratio Pillars',
  },
];
