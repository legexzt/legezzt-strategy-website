import type { AnswerSpec } from '../../types/befa';

export const UNIT3_LAQ_ANSWERS: Record<string, AnswerSpec> = {
  'Production Function - definition and types': {
    summary:
      'A production function expresses the technical relationship between physical inputs (land, labour, capital, technology) and the maximum physical output achievable in a given period.',
    sections: [
      {
        heading: '1. Definition & General Form',
        paragraph:
          'Q = f(L, K, N, T), where Q is maximum output, L is labour, K is capital, N is land/raw materials, and T is technology. It shows engineering efficiency—not rupee cost.',
        formulaIds: ['u3-cobb-douglas'],
      },
      {
        heading: '2. Types of Production Functions',
        table: {
          headers: ['Type', 'Time Horizon / Inputs', 'Governing Law & Key Feature'],
          rows: [
            ['Short-Run Production Function (One Variable Input)', 'Capital (K) fixed; Labour (L) variable', 'Law of Variable Proportions: Increasing, Diminishing, then Negative Marginal Returns'],
            ['Long-Run Production Function (All Inputs Variable)', 'Both Labour (L) & Capital (K) scale together', 'Laws of Returns to Scale: Increasing, Constant, and Decreasing Returns'],
            ['Fixed-Proportions (Leontief)', 'Inputs used in rigid fixed ratio (e.g., 1 driver : 1 truck)', 'L-shaped isoquants; zero substitutability between inputs'],
            ['Variable-Proportions (Cobb-Douglas)', 'Inputs substitute smoothly: Q = A·L^α·K^β', 'Convex isoquants; α + β determines Returns to Scale'],
          ],
        },
      },
      {
        heading: '3. Three Stages of Short-Run Law of Variable Proportions',
        points: [
          'Stage I (Increasing Returns): TP rises at an increasing rate; MP rises and reaches maximum. Firm expands here.',
          'Stage II (Diminishing Returns): TP rises at a decreasing rate until maximum; MP > 0 and falling. Rational operating zone.',
          'Stage III (Negative Returns): Total Product actually falls and MP < 0 due to overcrowding of variable labour.',
        ],
      },
    ],
    examTip:
      'Write Q = f(L, K) + contrast Short-Run (Law of Variable Proportions) vs Long-Run (Returns to Scale) + Cobb-Douglas formula.',
  },

  'Factors of Production - types and factors affecting production': {
    verifiedLabel: 'Verified Model Paper Style (6M / 12M)',
    summary:
      'Factors of production are the essential economic resources combined to produce goods and services: Land, Labour, Capital, and Organisation (Entrepreneurship). Each earns a distinct factor reward.',
    sections: [
      {
        heading: '1. The Four Factors of Production',
        table: {
          headers: ['Factor', 'Meaning & Features', 'Factor Reward', 'Example'],
          rows: [
            ['1. Land', 'All free gifts of nature (soil, water, minerals, forests); fixed in total supply & immobile', 'Rent', 'Factory plot, coal reserve, agricultural land'],
            ['2. Labour', 'All human physical & mental effort applied in production; perishable and inseparable from worker', 'Wages / Salaries', 'Software engineers, machine operators, managers'],
            ['3. Capital', 'Man-made produced means of production (tools, machines, plants, working funds); mobile & depreciates', 'Interest', 'CNC lathe, servers, factory buildings, inventory'],
            ['4. Organisation / Entrepreneur', 'Organizes Land, Labour & Capital, innovates, makes strategic decisions & bears business risk/uncertainty', 'Profit', 'Company founder / promoter assuming profit or loss'],
          ],
        },
      },
      {
        heading: '2. Other Factors Influencing Production Volume',
        points: [
          'Technology & R&D: Better machinery and software raise output per labour hour.',
          'Scale of Operations: Larger scale unlocks specialization and bulk purchasing economies.',
          'Raw Material Quality & Power Supply: Uninterrupted utilities prevent plant downtime.',
          'Government Policy & Infrastructure: Transport, GST stability, and industrial incentives boost productivity.',
        ],
      },
    ],
    examTip:
      'Always pair each factor with its exact reward: Land → Rent, Labour → Wages, Capital → Interest, Organisation → Profit.',
  },

  'Break Even Point / Break Even Analysis': {
    verifiedLabel: 'Verified CIE-2 QB Answer Style (6M)',
    summary:
      'Break-Even Analysis studies the relationship between Fixed Cost, Variable Cost, Sales Volume, and Profit. The Break-Even Point (BEP) is the exact sales level where Total Revenue equals Total Cost (no profit, no loss).',
    sections: [
      {
        heading: '1. Meaning & Formula',
        paragraph:
          'At BEP, Total Contribution equals Total Fixed Cost, leaving Net Profit = ₹0. Selling even 1 unit beyond BEP starts generating profit equal to Contribution per unit.',
        formulaIds: ['u3-bep-units', 'u3-bep-sales', 'u3-margin-of-safety'],
        diagramId: 'break-even-chart',
      },
      {
        heading: '2. Five Key Assumptions of Break-Even Analysis',
        points: [
          'All costs can be cleanly separated into Fixed Costs (constant) and Variable Costs (strictly proportional to volume).',
          'Selling Price per unit remains constant across all output levels (no bulk price discounts).',
          'Variable Cost per unit stays constant (linear TC curve; constant technology & efficiency).',
          'The firm produces and sells a single product—or a constant, unchanging product mix.',
          'Volume of production equals volume of sales (zero change in finished goods inventory).',
        ],
      },
      {
        heading: '3. Five Importance Points for Management',
        points: [
          'Minimum Survival Target: Tells management the exact minimum units/revenue needed to avoid losses.',
          'Profit Planning: Easily computes required sales for a Target Profit = (FC + Target Profit) / Contribution.',
          'Pricing & Discount Decisions: Tests how a price cut or variable-cost hike shifts BEP upward.',
          'Margin of Safety Check: Quantifies how far current sales can drop before hitting loss.',
          'Make-or-Buy & Capacity Decisions: Compares alternative production machines with different Fixed vs Variable cost structures.',
        ],
      },
      {
        heading: '4. Mini Numerical Illustration',
        highlightBox:
          'Suppose Fixed Cost = ₹1,00,000, Selling Price = ₹50/unit, Variable Cost = ₹30/unit. Contribution = ₹50 − ₹30 = ₹20/unit. Therefore, BEP (Units) = 1,00,000 / 20 = 5,000 units, and BEP (Sales) = 5,000 × ₹50 = ₹2,50,000.',
      },
    ],
    examTip:
      'Include the BEP formula plate, the Break-Even Chart showing Loss vs Profit zones, all 5 assumptions, and all 5 importance points.',
  },

  'Markets - types of markets / market structure': {
    verifiedLabel: 'Verified Model Paper Style (6M / 12M)',
    summary:
      'In economics, a market is any mechanism or arrangement—physical or digital—where buyers and sellers interact to exchange goods or services and determine price. Markets are classified by Area, Time, Competition, and Nature of Goods.',
    sections: [
      {
        heading: '1. Classification Tree',
        diagramId: 'market-structures',
      },
      {
        heading: '2. Detailed Market Classifications with Examples',
        table: {
          headers: ['Classification Basis', 'Sub-Types', 'Meaning & Real Example'],
          rows: [
            ['1. By Area / Geography', 'Local, Regional, National, International', 'Local: fresh milk/vegetables; Regional: regional sweets; National: branded cement; International: crude oil, gold, software'],
            ['2. By Time Period', 'Very Short, Short, Long, Secular', 'Very Short: perishable fish (fixed supply); Short: factory overtime; Long: new plant built; Secular: generational shifts'],
            ['3. By Competition', 'Perfect Competition, Monopoly, Monopolistic, Oligopoly', 'Perfect: wheat/rice mandis; Monopoly: Indian Railways / local power grid; Monopolistic: soaps/cafes; Oligopoly: telecom (Jio/Airtel), airlines'],
            ['4. By Nature of Goods', 'Commodity, Factor, Capital, Money Market', 'Commodity: electronics/grain; Factor: labour & land; Capital: NSE/BSE shares; Money: RBI short-term Treasury bills'],
          ],
        },
      },
    ],
    examTip:
      'Organize strictly under the 4 headings (Area, Time, Competition, Nature of Goods) and give 1 concrete Indian/real-world example per category.',
  },

  'Competition - types of competition': {
    summary:
      'Market competition describes the number of rival sellers, product differentiation, entry barriers, and pricing power in an industry across four major structures.',
    sections: [
      {
        heading: 'Four Types of Market Competition Compared',
        table: {
          headers: ['Structure', 'Sellers', 'Product Type', 'Entry Barriers', 'Price Control & Example'],
          rows: [
            ['Perfect Competition', 'Very large number', 'Homogeneous (identical)', 'Free entry & exit', 'Price taker (zero control) · Agricultural mandis'],
            ['Monopoly', 'Single seller', 'Unique, no close substitute', 'High legal/natural barriers', 'Price maker · City water utility / Railways'],
            ['Monopolistic Competition', 'Many sellers', 'Differentiated (branding/design)', 'Low barriers', 'Partial price control · Toothpaste, restaurants, smartphones'],
            ['Oligopoly', 'Few dominant firms (2–10)', 'Identical or differentiated', 'Very high capital/scale barriers', 'Interdependent pricing (kinked demand) · Telecom, cement, cars'],
          ],
        },
      },
    ],
    examTip:
      'Always emphasize "Price Taker" (Perfect Competition) vs "Price Maker" (Monopoly) vs "Product Differentiation" (Monopolistic) vs "Mutual Interdependence" (Oligopoly).',
  },

  'Pricing - types and methods of pricing': {
    verifiedLabel: 'Verified Model Paper Style (6M / 12M)',
    summary:
      'Pricing methods are the systematic rules businesses use to set selling prices based on production costs, target returns, competitor benchmarks, and buyer psychology.',
    sections: [
      {
        heading: 'Eight Core Methods of Pricing',
        table: {
          headers: ['Pricing Method', 'How Price Is Set', 'Example'],
          rows: [
            ['1. Cost-Plus (Mark-up) Pricing', 'Unit Total Cost + Fixed % Profit Margin', 'Manufacturing & retail (Cost ₹100 + 25% = ₹125)'],
            ['2. Marginal Cost Pricing', 'Covers Variable (Marginal) Cost + extra contribution when idle capacity exists', 'Off-season airline/hotel promotional fares'],
            ['3. Target Return Pricing', 'Price set to achieve target ROI on invested capital at standard volume', 'Automobile & capital-intensive industries'],
            ['4. Going-Rate Pricing', 'Follows prevailing market benchmark price set by industry leaders', 'Petrol/diesel, steel, unbranded sugar'],
            ['5. Sealed-Bid Pricing', 'Price quoted confidentially in competitive tenders below rivals yet above cost', 'Government road/metro construction contracts'],
            ['6. Penetration Pricing', 'Low initial launch price to capture fast mass market share before raising slowly', 'Jio telecom launch data plans / new OTT subscriptions'],
            ['7. Price Skimming', 'High initial price targeting early adopters, lowered in steps later', 'Flagship iPhones / new gaming consoles'],
            ['8. Psychological Pricing', 'Pricing just below round numbers to feel cheaper', '₹999 instead of ₹1,000; ₹199 snack combo'],
          ],
        },
      },
    ],
    examTip:
      'Grouping into Cost-based (Cost-Plus, Marginal, Target Return), Competition-based (Going-Rate, Sealed-Bid), and Strategy-based (Penetration, Skimming, Psychological) makes all 8 unforgettable.',
  },

  'Costs in production analysis - types of costs': {
    summary:
      'Understanding different cost concepts helps managers separate cash expenses from opportunity costs and track how Fixed, Variable, and Marginal costs behave with output.',
    sections: [
      {
        heading: '1. Cost Equations',
        formulaIds: ['u3-cost-equations'],
      },
      {
        heading: '2. Key Types of Costs in Production Analysis',
        table: {
          headers: ['Cost Type', 'Meaning & Behaviour', 'Example'],
          rows: [
            ['Fixed Cost (FC)', 'Remains constant regardless of output in short run', 'Factory rent, executive salaries, insurance'],
            ['Variable Cost (VC)', 'Varies directly with production quantity', 'Raw materials, piece-rate wages, packaging'],
            ['Total, Average & Marginal Cost', 'TC = FC + VC; AC = TC/Q; MC = extra cost of 1 more unit', 'Used to decide profit-maximizing output (MR = MC)'],
            ['Explicit vs Implicit Cost', 'Actual cash paid out vs imputed cost of owner’s own resources', 'Paid wages (explicit) vs owner’s own building rent (implicit)'],
            ['Opportunity Cost', 'Value of the next best alternative foregone when choosing one option', 'Using land for a warehouse foregoes rental income'],
            ['Sunk Cost vs Incremental Cost', 'Past irrecoverable expenditure (irrelevant) vs future change in cost from a decision', 'Old R&D expense (sunk) vs new shift cost (incremental)'],
          ],
        },
      },
    ],
    examTip:
      'Include the TC = TFC + TVC formula image and highlight Opportunity Cost & Sunk Cost.',
  },

  'Perfect Competition - meaning and features': {
    summary:
      'Perfect Competition is a benchmark market structure with a very large number of buyers and sellers trading an identical product at a single uniform market price.',
    sections: [
      {
        heading: '1. Meaning',
        paragraph:
          'Under Perfect Competition, no individual buyer or seller is large enough to influence market price. Industry demand and supply determine the equilibrium price, and each firm is a "Price Taker" facing a horizontal (perfectly elastic) demand curve.',
      },
      {
        heading: '2. Essential Features',
        points: [
          'Large Number of Buyers & Sellers: Each firm supplies a tiny fraction of total market output.',
          'Homogeneous Product: Units sold by every seller are identical in quality, size, and packaging.',
          'Free Entry and Exit: New firms can enter during supernormal profits and exit during losses in the long run.',
          'Perfect Knowledge: Buyers and sellers know exact prices everywhere (prevents price differences).',
          'Perfect Mobility of Factors: Labour and capital move freely to highest-paying uses.',
          'Zero Transport Cost & Uniform Price: One ruling price prevails across the entire market.',
        ],
      },
    ],
    examTip:
      'Point out that in the Long Run under Perfect Competition, firms earn only Normal Profit (P = LAC min) because of free entry/exit.',
  },

  'Returns to Scale, Iso-Quants, Cobb-Douglas, Opportunity Cost': {
    summary:
      'This consolidated topic covers Long-Run Production behaviour (Returns to Scale, Iso-Quants, Cobb-Douglas function) along with Opportunity Cost in resource allocation.',
    sections: [
      {
        heading: '1. Laws of Returns to Scale (Long Run)',
        points: [
          'Increasing Returns to Scale (IRS): Doubling all inputs more than doubles output (e.g., +100% inputs → +140% output) due to specialization and bulk equipment.',
          'Constant Returns to Scale (CRS): Doubling all inputs exactly doubles output (+100% inputs → +100% output).',
          'Decreasing Returns to Scale (DRS): Doubling all inputs less than doubles output (+100% inputs → +70% output) due to coordination bottlenecks.',
        ],
      },
      {
        heading: '2. Iso-Quants (Equal Product Curves) & Cobb-Douglas',
        formulaIds: ['u3-cobb-douglas'],
        points: [
          'Iso-Quant: Locus of all Labour (L) and Capital (K) combinations that produce the exact same output level. Convex to origin, downward sloping, never intersect.',
          'Marginal Rate of Technical Substitution (MRTS): Slope of the isoquant showing how much capital can be replaced by 1 extra worker while keeping output constant.',
          'Cobb-Douglas Function: Q = A·L^α·K^β; sum α + β tells whether returns to scale are increasing (>1), constant (=1), or decreasing (<1).',
        ],
      },
      {
        heading: '3. Opportunity Cost',
        highlightBox:
          'Opportunity Cost is the benefit sacrificed from the next best alternative foregone when scarce resources are committed to a chosen action (e.g., if ₹10L invested in a machine could have earned 9% FD interest, ₹90,000/yr is its opportunity cost).',
      },
    ],
    examTip:
      'Write clean separate subheadings for all 4 items (Returns to Scale, Iso-Quants, Cobb-Douglas, Opportunity Cost) so any sub-part asked gets covered.',
  },
};

export const UNIT3_SAQ_ANSWERS: Record<string, AnswerSpec> = {
  'Factors of Production - types and factors affecting production': {
    summary:
      'Factors of production are the four basic resource inputs required to create goods and services: Land, Labour, Capital, and Organisation.',
    sections: [
      {
        heading: '4 Factors & Rewards',
        points: [
          'Land (natural resources) → earns Rent.',
          'Labour (human physical/mental work) → earns Wages.',
          'Capital (man-made tools, machines, funds) → earns Interest.',
          'Organisation / Entrepreneur (coordination & risk-taking) → earns Profit.',
        ],
      },
    ],
    examTip: 'Listing all 4 factors paired with their 4 rewards guarantees full 2/2.',
  },
  'Break Even Point / Break Even Analysis': {
    summary:
      'Break-Even Point (BEP) is the sales volume or rupee revenue at which Total Revenue equals Total Cost—yielding zero profit and zero loss.',
    sections: [
      {
        heading: 'Formula & Meaning',
        formulaIds: ['u3-bep-units'],
        points: [
          'At BEP: Total Revenue (TR) = Total Cost (TC), and Contribution = Fixed Cost.',
          'Formula: BEP (Units) = Fixed Cost / (Selling Price − Variable Cost per unit).',
        ],
      },
    ],
    examTip: 'State the exact no-profit-no-loss definition + write the BEP formula.',
  },
  'Markets - types of markets / market structure': {
    summary:
      'Markets can be grouped by geographical area, time duration, level of competition, and nature of goods traded.',
    sections: [
      {
        heading: '4 Bases of Market Classification',
        points: [
          'Area: Local, Regional, National, and International markets.',
          'Time: Very short, Short, Long, and Secular period markets.',
          'Competition: Perfect Competition, Monopoly, Monopolistic Competition, and Oligopoly.',
          'Nature of Goods: Commodity markets, Factor markets, Capital & Money markets.',
        ],
      },
    ],
    examTip: 'Cover all 4 dimensions briefly for a crisp 2-mark answer.',
  },
  'Pricing - types and methods of pricing': {
    summary:
      'Pricing methods are structured techniques firms apply to determine product prices based on costs, competitors, or buyer behavior.',
    sections: [
      {
        heading: 'Key Pricing Methods',
        points: [
          'Cost-Oriented: Cost-Plus Pricing, Marginal Cost Pricing, Target Return Pricing.',
          'Competition-Oriented: Going-Rate Pricing, Sealed-Bid Pricing.',
          'Strategy-Oriented: Penetration Pricing (low entry), Price Skimming (high launch), Psychological Pricing (₹999).',
        ],
      },
    ],
    examTip: 'Name at least 6–8 pricing methods grouped under Cost, Competition, and Strategy.',
  },
  'Perfect Competition - meaning and features': {
    summary:
      'Perfect Competition is an idealized market with numerous buyers and sellers trading homogeneous goods at a single uniform price.',
    sections: [
      {
        heading: 'Core Characteristics',
        points: [
          'Very large number of buyers and sellers — every firm is a Price Taker.',
          'Identical (homogeneous) products across all sellers.',
          'Free entry and exit of firms plus perfect market knowledge.',
        ],
      },
    ],
    examTip: 'Use keywords: "Homogeneous product", "Price taker", and "Free entry & exit".',
  },
};
