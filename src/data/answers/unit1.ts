import type { AnswerSpec } from '../../types/befa';

export const UNIT1_LAQ_ANSWERS: Record<string, AnswerSpec> = {
  'Business Entities / Business Structure - types': {
    summary:
      'A business structure defines the legal ownership, liability, taxation, and control framework of an enterprise. Choosing the right entity balances capital needs, risk exposure, and ease of management.',
    sections: [
      {
        heading: '1. Meaning of Business Structure',
        paragraph:
          'Business structure refers to the legal form in which an organization is registered and operated. It determines how owners raise capital, share profits, make decisions, and bear business debts.',
      },
      {
        heading: '2. Major Types of Business Entities',
        diagramId: 'business-entities',
        points: [
          'Sole Proprietorship (Sole Trading): Owned, funded, and managed by a single person. Easy to start with minimal rules, full profit retention, but unlimited personal liability and limited life.',
          'Partnership Firm: Formed by 2 to 50 partners under the Indian Partnership Act, 1932 through a written Partnership Deed. Pools capital and skills; partners generally face joint and unlimited liability.',
          'Limited Liability Partnership (LLP): Hybrid structure combining partnership flexibility with limited liability—each partner is protected from another partner’s misconduct.',
          'Joint Stock Company (Private Ltd & Public Ltd): A separate legal entity with perpetual succession, governed by the Companies Act, 2013. Capital is divided into transferable shares and shareholders have limited liability.',
          'Cooperative Society: Voluntary association of members (minimum 10) formed for mutual welfare rather than profit maximization (e.g., Amul dairy cooperatives).',
          'Public Sector Enterprises (PSUs): Enterprises owned and controlled by Central or State Governments (e.g., BHEL, SAIL) to serve strategic public interests.',
        ],
      },
      {
        heading: '3. Quick Comparison Matrix',
        table: {
          headers: ['Entity Type', 'Owners', 'Liability', 'Legal Status', 'Capital Capacity'],
          rows: [
            ['Sole Proprietorship', '1 person', 'Unlimited', 'Not separate from owner', 'Low'],
            ['Partnership Firm', '2–50 partners', 'Unlimited (Joint & Several)', 'Not separate (registered optional)', 'Moderate'],
            ['Private Ltd Company', '2–200 members', 'Limited to share value', 'Separate legal entity', 'High'],
            ['Public Ltd Company', '7+ (no upper limit)', 'Limited to share value', 'Separate legal entity', 'Very High (IPO)'],
            ['Cooperative Society', '10+ members', 'Limited / Specified', 'Separate registered society', 'Moderate'],
          ],
        },
      },
    ],
    examTip:
      'For a 12M answer, draw the Business Entities tree + include the 5-row Comparison Matrix for a complete response.',
  },

  'Business Cycle - meaning, features and phases': {
    verifiedLabel: 'Verified Model Paper Style (6M / 12M)',
    summary:
      'A business cycle refers to recurring wave-like fluctuations in aggregate economic activity—output, employment, income, and prices—over a period of years. Every cycle moves through expansion, peak, recession, trough (depression), and recovery.',
    sections: [
      {
        heading: '1. Meaning & Definition',
        paragraph:
          'A business cycle (trade cycle) is the periodic up-and-down movement of overall economic activity around a long-term growth trend. According to Keynes, a trade cycle consists of periods of good trade (rising prices and low unemployment) alternating with periods of bad trade (falling prices and high unemployment).',
      },
      {
        heading: '2. Key Features of a Business Cycle',
        points: [
          'Wave-like & Cyclical: Fluctuations repeat in a sequence of upswings and downswings, though exact duration varies (usually 2 to 10 years).',
          'Economy-Wide Impact: Affects almost all sectors—manufacturing, banking, employment, and retail—simultaneously rather than one single firm.',
          'Self-Reinforcing Momentum: Prosperity breeds optimism and investment; downturns breed caution and spending cuts.',
          'Durable Goods Hit Hardest: Capital goods and automobiles fluctuate more sharply than essential food items.',
          'International Transmission: Through global trade and finance, downturns spread across countries.',
        ],
      },
      {
        heading: '3. Phases of the Business Cycle',
        diagramId: 'business-cycle',
        table: {
          headers: ['Phase', 'Output & Employment', 'Prices & Credit', 'Business Sentiment'],
          rows: [
            ['1. Expansion (Prosperity)', 'Rising GDP, jobs, and wages', 'Mild inflation, active bank credit', 'High optimism & new investments'],
            ['2. Peak (Boom)', 'Maximum capacity & full employment', 'High input costs, rising interest rates', 'Over-optimism before slowdown'],
            ['3. Recession (Contraction)', 'Falling demand, inventory pile-up, layoffs', 'Prices & profits begin falling', 'Caution, cancelled projects'],
            ['4. Depression (Trough)', 'Lowest output, high unemployment', 'Deflationary pressure, tight credit', 'Pessimism until bottom stabilizes'],
            ['5. Recovery (Revival)', 'Replacement demand & stimulus lift jobs', 'Low interest rates spark borrowing', 'Confidence gradually returns'],
          ],
        },
      },
    ],
    examTip:
      'Always sketch the sinusoidal Business Cycle curve showing the upward secular trend line and label Peak, Recession, Trough, and Recovery.',
  },

  'Inflation - meaning, types, effect on the economy': {
    summary:
      'Inflation is a sustained and appreciable rise in the general price level of goods and services over time, reducing the purchasing power of money. Mild inflation stimulates growth, while high inflation hurts fixed-income households and savings.',
    sections: [
      {
        heading: '1. Meaning of Inflation',
        paragraph:
          'Inflation means "too much money chasing too few goods." When the overall price index rises continuously—not just a one-day jump in one item—each rupee buys less than before.',
      },
      {
        heading: '2. Main Types of Inflation',
        table: {
          headers: ['Basis / Type', 'Explanation', 'Example'],
          rows: [
            ['Demand-Pull Inflation', 'Aggregate demand exceeds aggregate supply', 'Festive spending surge with scarce stock'],
            ['Cost-Push Inflation', 'Rising wages, fuel, or raw material costs push prices up', 'Crude oil spike raising transport & food prices'],
            ['Creeping Inflation', 'Slow rise of 2–3% per year (healthy for growth)', 'Stable developed-economy inflation'],
            ['Walking / Running', 'Moderate to rapid rise of 5–20% per year', 'Supply-chain shock years'],
            ['Galloping / Hyperinflation', 'Out-of-control triple-digit price explosion', 'Currency collapse episodes'],
          ],
        },
      },
      {
        heading: '3. Effects of Inflation on the Economy',
        points: [
          'On Consumers & Fixed-Income Earners: Real wages fall; pensioners and salaried workers lose purchasing power.',
          'On Producers & Debtors: Businesses see higher short-term revenues; borrowers repay loans in cheaper future money.',
          'On Creditors & Savers: Fixed-interest savings lose real value if interest rate is below inflation.',
          'On Investment & Exports: Uncertainty hurts long-term capital projects and makes domestic exports costlier abroad.',
          'Policy Response: Central banks (RBI) raise Repo Rate / CRR (monetary policy) and government trims deficits (fiscal policy).',
        ],
      },
    ],
    examTip:
      'Distinguish Demand-Pull vs Cost-Push cleanly and list winners (debtors, equity holders) vs losers (fixed-income earners, savers).',
  },

  'Sources of Capital / Finance for a business entity': {
    summary:
      'Business finance refers to funds required to establish, run, and expand an enterprise. Sources are broadly divided into Internal (generated within the firm) and External (raised from owners, public, or lenders).',
    sections: [
      {
        heading: '1. Need for Business Capital',
        points: [
          'Fixed Capital: Long-term investment in land, buildings, machinery, and software.',
          'Working Capital: Short-term funds for raw materials, wages, inventory, and day-to-day operations.',
        ],
      },
      {
        heading: '2. Internal vs External Sources of Finance',
        table: {
          headers: ['Category', 'Source', 'Time Horizon & Key Feature'],
          rows: [
            ['Internal', 'Retained Earnings (Ploughing back)', 'Long-term · No interest cost, no dilution of control'],
            ['Internal', 'Depreciation Funds & Reserves', 'Medium/Long · Accumulated cash set aside for asset replacement'],
            ['Internal', 'Sale of Idle Assets / Tight Working Capital', 'Short/Medium · Unlocks cash tied up in excess stock'],
            ['External (Owned)', 'Equity Shares', 'Permanent · Risk capital with voting rights; dividend not compulsory'],
            ['External (Owned)', 'Preference Shares', 'Long-term · Fixed dividend & priority over equity on winding up'],
            ['External (Borrowed)', 'Debentures / Bonds', 'Long-term · Fixed interest obligation, no voting rights'],
            ['External (Borrowed)', 'Term Loans & Commercial Banks', 'Short/Long · Overdraft, cash credit, bank loans against collateral'],
            ['External (Special)', 'Venture Capital, Angel & Lease Finance', 'Medium/Long · Startup equity or asset use without outright purchase'],
          ],
        },
      },
    ],
    examTip:
      'Split your answer clearly into two big headings: A. Internal Sources (Retained Earnings, Depreciation) and B. External Sources (Equity, Preference, Debentures, Bank Loans, Venture Capital).',
  },

  'Business Economics - nature and scope': {
    summary:
      'Business Economics (Managerial Economics) applies economic theory and quantitative tools to solve real business decision problems such as pricing, demand forecasting, production, and capital budgeting.',
    sections: [
      {
        heading: '1. Definition',
        paragraph:
          'According to Spencer and Siegelman, Business Economics is "the integration of economic theory with business practice for the purpose of facilitating decision-making and forward planning by management."',
      },
      {
        heading: '2. Nature of Business Economics',
        points: [
          'Microeconomic in Character: Focuses primarily on individual firms, consumers, and industry markets.',
          'Pragmatic & Applied: Bridges abstract theory and real-world constraints.',
          'Normative (Prescriptive): Tells managers what policy they should adopt, not just what happens.',
          'Uses Macroeconomics as Context: Studies inflation, taxes, GDP, and interest rates affecting the firm.',
          'Interdisciplinary: Blends economics with accounting, statistics, and operations research.',
        ],
      },
      {
        heading: '3. Scope of Business Economics',
        table: {
          headers: ['Area', 'Core Managerial Decisions'],
          rows: [
            ['Demand Analysis & Forecasting', 'Estimating sales, price/income elasticity, future demand'],
            ['Production & Cost Analysis', 'Optimal input mix, economies of scale, break-even volume'],
            ['Pricing & Market Structure', 'Setting prices under competition, monopoly, or oligopoly'],
            ['Profit Management', 'Profit planning, uncertainty control, margin tracking'],
            ['Capital Budgeting', 'Evaluating long-term investments (NPV, IRR, Payback)'],
          ],
        },
      },
    ],
    examTip:
      'Quote Spencer & Siegelman + clearly list both Nature (5 points) and Scope (5 core areas).',
  },

  'Economics - definition and types (Micro / Macro)': {
    verifiedLabel: 'Verified Model Paper Style (6M / 12M)',
    summary:
      'Economics is the social science studying how individuals and societies allocate scarce resources with alternative uses to satisfy unlimited wants. It is classified into Microeconomics vs Macroeconomics and Positive vs Normative Economics.',
    sections: [
      {
        heading: '1. Definition of Economics (Lionel Robbins Scarcity Definition)',
        highlightBox:
          '"Economics is the science which studies human behaviour as a relationship between ends and scarce means which have alternative uses." — Prof. Lionel Robbins (1932)',
        points: [
          'Unlimited Ends (Wants): Human desires are endless and vary in urgency.',
          'Scarce Means (Resources): Time, money, land, and labour are limited in supply.',
          'Alternative Uses: Every scarce resource can be allocated to multiple competing uses, forcing choice.',
        ],
      },
      {
        heading: '2. Microeconomics vs Macroeconomics',
        table: {
          headers: ['Dimension', 'Microeconomics', 'Macroeconomics'],
          rows: [
            ['Meaning', 'Studies individual units (one household, firm, or product price)', 'Studies the economy as a whole (aggregates)'],
            ['Key Variables', 'Product price, demand, supply, firm cost, individual wage', 'GDP / National Income, inflation, unemployment, RBI policy'],
            ['Central Focus', 'Price determination & resource allocation ("Price Theory")', 'Income & employment determination ("Income Theory")'],
            ['Scope Example', 'Why smartphone prices fell or a firm’s BEP', 'Why India’s GDP grew 7% or inflation rose'],
          ],
        },
      },
      {
        heading: '3. Positive vs Normative Economics',
        table: {
          headers: ['Feature', 'Positive Economics', 'Normative Economics'],
          rows: [
            ['Core Question', '"What is?" / Cause-and-effect facts', '"What ought to be?" / Value judgments'],
            ['Verification', 'Testable using real-world data and statistics', 'Debatable; depends on ethics and policy goals'],
            ['Example', '"A 10% rise in petrol price reduces consumption by 3%."', '"The government should subsidize public transport."'],
          ],
        },
      },
    ],
    examTip:
      'Mention Robbins’ exact definition first, then present both comparison tables (Micro vs Macro AND Positive vs Normative).',
  },
};

export const UNIT1_SAQ_ANSWERS: Record<string, AnswerSpec> = {
  'Business Entities / Business Structure - types': {
    summary:
      'Business entities are the legal structures under which businesses operate—ranging from one-person sole proprietorships to multi-shareholder companies.',
    sections: [
      {
        heading: '5 Main Types of Business Entities',
        points: [
          'Sole Proprietorship: Single owner, full control, unlimited liability.',
          'Partnership: 2–50 partners sharing profits and risk under a Partnership Deed.',
          'LLP: Partners enjoy limited liability with partnership flexibility.',
          'Joint Stock Company (Pvt/Public): Separate legal entity with share capital and limited liability.',
          'Cooperative Society / PSU: Member-owned welfare societies or Government enterprises.',
        ],
      },
    ],
    examTip: 'Write all 5 bullet types with 1 line on ownership/liability for full 2 marks.',
  },
  'Business Cycle - meaning, features and phases': {
    summary:
      'A business cycle is the recurring wave-like fluctuation in total output, employment, and prices across an economy over time.',
    sections: [
      {
        heading: 'Definition & 4 Phases',
        points: [
          'Meaning: Periodic upswings and downswings in aggregate economic activity around a long-term growth trend.',
          '4 Phases: (1) Expansion/Boom → (2) Peak → (3) Recession/Contraction → (4) Depression/Trough → Recovery.',
        ],
      },
    ],
    examTip: 'Include a tiny 2-wave mini sketch if time permits—instant 2/2.',
  },
  'Inflation - meaning, types, effect on the economy': {
    summary:
      'Inflation is a sustained increase in the general price level of goods and services over time, causing a fall in the purchasing power of money.',
    sections: [
      {
        heading: 'Key Points',
        points: [
          'Measured via Consumer Price Index (CPI) and Wholesale Price Index (WPI).',
          'Main Causes: Demand-Pull (excess demand) and Cost-Push (rising input/wage costs).',
          'Impact: Reduces real income of fixed earners while helping borrowers repay in cheaper money.',
        ],
      },
    ],
    examTip: 'Keep the definition sharp ("sustained rise in general price level") + name the 2 causes.',
  },
  'Sources of Capital / Finance for a business entity': {
    summary:
      'Capital sources are classified into Internal sources (generated inside the firm) and External sources (raised from outside investors or lenders).',
    sections: [
      {
        heading: 'Classification of Capital Sources',
        points: [
          'Internal Sources: Retained earnings (ploughed-back profits), depreciation reserves, sale of idle assets.',
          'External Owned Sources: Equity shares, Preference shares, Venture capital.',
          'External Borrowed Sources: Debentures, term loans, commercial bank overdraft/cash credit, trade credit.',
        ],
      },
    ],
    examTip: 'Present Internal vs External in two clean bullets for quick 2M grading.',
  },
  'Business Economics - nature and scope': {
    summary:
      'Business Economics integrates economic theory with business practice to help managers make rational pricing, production, and investment decisions.',
    sections: [
      {
        heading: 'Core Scope',
        points: [
          'Applies microeconomic tools (demand, cost, pricing) plus macro context (GDP, inflation, taxes).',
          'Core functions: Demand forecasting, cost/BEP control, pricing policy, and capital budgeting.',
        ],
      },
    ],
    examTip: 'Define it as "integration of economic theory with business decision-making."',
  },
  'Economics - definition and types (Micro / Macro)': {
    summary:
      'Microeconomics studies individual economic units (a firm or consumer), while Macroeconomics studies aggregate economy-wide variables.',
    sections: [
      {
        heading: 'Micro vs Macro (2M)',
        points: [
          'Microeconomics ("Price Theory"): Studies single consumer demand, firm output, and product prices.',
          'Macroeconomics ("Income Theory"): Studies National Income (GDP), general inflation, unemployment, and fiscal/monetary policy.',
        ],
      },
    ],
    examTip: 'Give 1 definition + 1 concrete example for both Micro and Macro.',
  },
  'Business Firm - what is a business firm': {
    summary:
      'A business firm is an economic organization that combines land, labour, capital, and entrepreneurship to produce and sell goods or services for profit.',
    sections: [
      {
        heading: 'Definition & Role',
        points: [
          'Transforms inputs (raw materials, labour, capital) into marketable outputs.',
          'Primary objectives: Profit maximization, sales growth, wealth creation, and customer satisfaction.',
          'Legal forms include sole proprietorship, partnership, LLP, and joint stock company.',
        ],
      },
    ],
    examTip: 'Write the input-to-output transformation role + profit objective in 3 crisp lines.',
  },
  'National Income': {
    summary:
      'National Income is the total monetary value of all final goods and services produced by a country’s normal residents during one financial year.',
    sections: [
      {
        heading: 'Meaning & Key Identities',
        formulaIds: ['u1-gdp-gnp'],
        points: [
          'Avoids double counting by counting only final goods and services.',
          'Measured via three methods: Output (Product) Method, Income Method, and Expenditure Method.',
          'Key measures: GDP, GNP = GDP + NFIA, and NNP at Factor Cost (= National Income).',
        ],
      },
    ],
    examTip: 'Write "total money value of final goods & services in one year" + list the 3 measurement methods.',
  },
  'Sole Trading Business and Partnership Deed': {
    summary:
      'Sole Trading is a single-owner enterprise, whereas a Partnership Deed is the written legal agreement governing terms among partners.',
    sections: [
      {
        heading: 'Sole Trading Business & Partnership Deed',
        points: [
          'Sole Trading Business: Owned, funded, and controlled by one individual who keeps all profits and bears unlimited liability.',
          'Partnership Deed: Written agreement signed by partners specifying firm name, capital contribution, profit-sharing ratio, interest on capital, and dispute/admission rules.',
        ],
      },
    ],
    examTip: 'Define both terms clearly in 2 separate bullet headings since both appear in the IMP/Model bank.',
  },
};
