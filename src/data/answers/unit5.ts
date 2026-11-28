import type { AnswerSpec } from '../../types/befa';

export const UNIT5_LAQ_ANSWERS: Record<string, AnswerSpec> = {
  'Liquidity Ratios - utility and objectives': {
    summary:
      'Liquidity ratios measure a firm’s short-term ability to meet immediate financial obligations (creditors, wages, bills) out of current assets without distress.',
    sections: [
      {
        heading: '1. Core Liquidity Ratios & Ideal Norms',
        formulaIds: ['u5-liquidity-ratios'],
        table: {
          headers: ['Ratio', 'Formula', 'Ideal Benchmark'],
          rows: [
            ['Current Ratio', 'Current Assets / Current Liabilities', '2 : 1'],
            ['Quick (Acid-Test) Ratio', '(Current Assets − Stock − Prepaid) / Current Liabilities', '1 : 1'],
            ['Absolute Cash Ratio', '(Cash + Bank + Marketable Securities) / Current Liabilities', '0.5 : 1'],
          ],
        },
      },
      {
        heading: '2. Utility & Objectives in Financial Analysis',
        points: [
          'Tests Short-Term Solvency: Shows banks and suppliers whether bills can be paid on time.',
          'Prevents Working Capital Crunch: Early warning before cash runs dry even in profitable firms.',
          'Detects Over-Trading or Idle Cash: A ratio far above 2:1 signals idle inventory/cash hurting returns.',
          'Creditworthiness Assessment: Commercial banks check Current & Quick ratios before sanctioning overdraft/working-capital limits.',
          'Inventory Dependence Check: Comparing Current vs Quick Ratio highlights if liquidity is trapped in slow-moving stock.',
        ],
      },
    ],
    examTip:
      'Include the Liquidity Formula image plate + state ideal benchmarks (2:1 and 1:1) + explain why Stock is removed in Quick Ratio.',
  },

  'Profitability Ratios - use and importance': {
    summary:
      'Profitability ratios evaluate how efficiently a business converts sales and invested capital into profits, helping owners, managers, and investors judge overall earning power.',
    sections: [
      {
        heading: '1. Major Profitability Ratios',
        formulaIds: ['u5-profitability-ratios'],
        table: {
          headers: ['Ratio', 'What It Reveals'],
          rows: [
            ['Gross Profit (GP) Ratio = (GP / Net Sales) × 100', 'Core production/trading margin before office overhead'],
            ['Net Profit (NP) Ratio = (NP / Net Sales) × 100', 'Overall net margin left after all operating & financing costs'],
            ['Operating Ratio = ((COGS + Operating Exp) / Net Sales) × 100', 'Cost efficiency (lower operating ratio = higher profit)'],
            ['ROCE / ROI = (EBIT / Capital Employed) × 100', 'Overall return generated on long-term funds invested'],
            ['Earnings Per Share (EPS) = PAT / Equity Shares', 'Profit earned per equity share for shareholders'],
          ],
        },
      },
      {
        heading: '2. Importance in Financial Analysis',
        points: [
          'Measures Overall Management Efficiency: Summarizes pricing power and cost discipline.',
          'Attracts Investors & Lenders: High ROCE & EPS build market confidence and capital access.',
          'Guides Product-Mix & Pricing Decisions: Pinpoints which product lines deliver healthy GP margins.',
          'Enables Inter-Firm & Trend Comparison: Percentage ratios compare a ₹10 Cr firm fairly with a ₹1,000 Cr rival.',
        ],
      },
    ],
    examTip:
      'Present the Profitability Formula image plate + show GP %, NP %, Operating Ratio, ROCE, and EPS.',
  },

  'Ratio Analysis - concept, importance and types': {
    summary:
      'Ratio Analysis expresses the quantitative relationship between two accounting figures from financial statements to diagnose liquidity, profitability, solvency, and operating efficiency.',
    sections: [
      {
        heading: '1. Concept & Classification by Purpose',
        diagramId: 'ratio-mindmap',
        formulaIds: ['u5-liquidity-ratios', 'u5-profitability-ratios'],
      },
      {
        heading: '2. Importance & Limitations of Ratio Analysis',
        table: {
          headers: ['Importance / Advantages', 'Limitations to Keep in Mind'],
          rows: [
            ['Simplifies complex Balance Sheet & P&L data into clear gauges', 'Ignores price-level inflation across years'],
            ['Facilitates inter-firm & multi-year trend comparison', 'Only quantitative—misses management quality & brand strength'],
            ['Assists forecasting, budgeting, and credit rating', 'Window-dressing near year-end can distort Current Ratio'],
            ['Pinpoints weak departments (excess stock, slow debtors)', 'Different accounting policies (FIFO vs LIFO) reduce comparability'],
          ],
        },
      },
    ],
    examTip:
      'Draw the 4-branch Ratio Mindmap + list examples under Liquidity, Profitability, Solvency, and Turnover + add 3–4 limitations for a complete 12M answer.',
  },

  'Financial Analysis - meaning and tools': {
    summary:
      'Financial Analysis is the systematic evaluation of Balance Sheet and Income Statement figures to assess profitability, solvency, growth trend, and financial health for informed decisions.',
    sections: [
      {
        heading: '1. Meaning & Objectives',
        paragraph:
          'Raw financial statements list figures without context. Financial analysis rearranges and compares relationships across accounts and years so managers, banks, and investors can assess earning capacity, short-term cash safety, and long-term survival.',
      },
      {
        heading: '2. Five Core Tools of Financial Analysis',
        table: {
          headers: ['Tool', 'How It Works', 'Primary Use'],
          rows: [
            ['1. Comparative Financial Statements', 'Places 2+ years side-by-side showing absolute ₹ and % changes', 'Tracks multi-year revenue, cost & asset growth'],
            ['2. Common-Size Statements', 'Converts every line to % of Sales (P&L) or % of Total Assets (BS)', 'Compares companies of completely different sizes'],
            ['3. Trend Percentage Analysis', 'Sets a base year = 100 and indexes subsequent years', 'Reveals long-term growth or decline trajectories'],
            ['4. Ratio Analysis', 'Computes Liquidity, Profitability, Solvency & Turnover ratios', 'Benchmarking against industry norms'],
            ['5. Cash Flow & Fund Flow Analysis', 'Tracks cash inflows/outflows (Operating, Investing, Financing)', 'Explains why profitable firms can still run low on cash'],
          ],
        },
      },
    ],
    examTip:
      'Cover all 5 tools cleanly with 1 crisp sentence on how each works and when managers use it.',
  },

  'Solvency Ratios and Turnover Ratios': {
    summary:
      'Solvency (Leverage) ratios evaluate a firm’s long-term debt-paying capacity, whereas Turnover (Activity) ratios measure how fast inventory, receivables, and assets convert into sales.',
    sections: [
      {
        heading: '1. Long-Term Solvency Ratios',
        formulaIds: ['u5-solvency-ratios'],
        table: {
          headers: ['Solvency Ratio', 'Formula & Interpretation'],
          rows: [
            ['Debt-Equity Ratio', 'Long-Term Debt / Shareholders’ Funds (Ideal ≤ 2:1; lower = safer leverage)'],
            ['Proprietary Ratio', 'Shareholders’ Funds / Total Assets (measures equity cushion)'],
            ['Interest Coverage Ratio', 'EBIT / Interest Expense (times interest is earned; higher = safer)'],
          ],
        },
      },
      {
        heading: '2. Activity / Turnover Ratios',
        formulaIds: ['u5-turnover-ratios'],
        table: {
          headers: ['Turnover Ratio', 'Formula & Interpretation'],
          rows: [
            ['Inventory (Stock) Turnover', 'Cost of Goods Sold / Average Inventory (faster = less dead stock)'],
            ['Debtors (Receivables) Turnover', 'Net Credit Sales / Average Debtors (Avg Collection Period = 365 / Ratio)'],
            ['Creditors Turnover', 'Net Credit Purchases / Average Creditors'],
            ['Fixed Assets / Working Capital Turnover', 'Net Sales / Net Fixed Assets (or Working Capital)'],
          ],
        },
      },
    ],
    examTip:
      'Include BOTH Solvency & Turnover formula image plates and highlight Debt-Equity Ratio (asked specifically in IMP/Model bank).',
  },
};

export const UNIT5_SAQ_ANSWERS: Record<string, AnswerSpec> = {
  'Liquidity Ratios - utility and objectives': {
    summary:
      'Liquidity ratios measure a business’s ability to pay short-term liabilities within one year using current or quick assets.',
    sections: [
      {
        heading: 'Two Main Liquidity Ratios',
        formulaIds: ['u5-liquidity-ratios'],
        points: [
          'Current Ratio = Current Assets / Current Liabilities (Ideal norm 2:1).',
          'Quick (Acid-Test) Ratio = (Current Assets − Stock − Prepaid) / Current Liabilities (Ideal norm 1:1).',
        ],
      },
    ],
    examTip: 'Always state the ideal standards 2:1 and 1:1.',
  },
  'Profitability Ratios - use and importance': {
    summary:
      'Profitability ratios measure how efficiently a firm earns profit relative to sales revenue and invested capital.',
    sections: [
      {
        heading: 'Key Profitability Ratios',
        formulaIds: ['u5-profitability-ratios'],
        points: [
          'Gross Profit Ratio = (Gross Profit / Net Sales) × 100.',
          'Net Profit Ratio = (Net Profit / Net Sales) × 100.',
          'Return on Capital Employed (ROCE) = (EBIT / Capital Employed) × 100.',
          'Importance: Evaluates operational efficiency, pricing margin, and shareholder return.',
        ],
      },
    ],
    examTip: 'Include 2–3 exact formulas plus 1 line on investor/managerial usefulness.',
  },
  'Ratio Analysis - concept, importance and types': {
    summary:
      'Ratio Analysis expresses mathematical relationships between accounting items from Balance Sheet and P&L statements to evaluate business performance.',
    sections: [
      {
        heading: 'Concept & 4 Categories',
        points: [
          'Expressed as pure ratios (2:1), percentages (18%), or times (6 times).',
          'Four functional groups: Liquidity, Profitability, Solvency, and Activity (Turnover) ratios.',
        ],
      },
    ],
    examTip: 'Mention the 3 expression forms (pure, %, times) + 4 functional families.',
  },
  'Accounting Ratios - classification by purpose': {
    summary:
      'By functional purpose, accounting ratios are classified into Liquidity, Profitability, Solvency (Leverage), and Activity (Turnover) ratios.',
    sections: [
      {
        heading: '4 Functional Purposes',
        points: [
          'Liquidity Ratios (Short-term solvency): Current Ratio, Quick Ratio.',
          'Profitability Ratios (Earning power): GP %, NP %, ROCE, EPS.',
          'Solvency Ratios (Long-term stability): Debt-Equity Ratio, Interest Coverage.',
          'Turnover Ratios (Efficiency): Inventory Turnover, Debtors Turnover.',
        ],
      },
    ],
    examTip: 'Write all 4 purpose headings with 1 example ratio each for full 2 marks.',
  },
  'Cash Flow Analysis - importance': {
    summary:
      'Cash Flow Analysis tracks actual cash inflows and outflows during an accounting period across Operating, Investing, and Financing activities (AS-3).',
    sections: [
      {
        heading: 'Why Cash Flow Analysis Matters',
        points: [
          'Liquidity Visibility: Shows true cash generated—even profitable firms fail without cash.',
          'Tracks 3 Activities: Operating (core business), Investing (asset capex), Financing (loans/shares/dividends).',
          'Short-Term Cash Planning: Guides loan repayment, dividend timing, and working capital needs.',
        ],
      },
    ],
    examTip: 'Always name Operating, Investing, and Financing activities.',
  },
};
