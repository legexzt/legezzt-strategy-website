import type { AnswerSpec } from '../../types/befa';

export const UNIT2_LAQ_ANSWERS: Record<string, AnswerSpec> = {
  'Elasticity of Demand - types': {
    summary:
      'Elasticity of demand measures how strongly quantity demanded responds to changes in price, consumer income, or prices of related goods. It helps managers set pricing and discount strategies.',
    sections: [
      {
        heading: '1. Law of Demand & Concept of Elasticity',
        paragraph:
          'While the Law of Demand states the direction of change (when price rises, demand falls, ceteris paribus), Elasticity of Demand measures the exact magnitude/degree of responsiveness.',
        formulaIds: ['u2-price-elasticity', 'u2-income-cross-elasticity'],
      },
      {
        heading: '2. Five Degrees of Price Elasticity of Demand',
        diagramId: 'elasticity-types',
        table: {
          headers: ['Type', 'Value', 'Meaning', 'Example'],
          rows: [
            ['1. Perfectly Elastic', 'Ed = ∞', 'Tiny price change causes infinite demand drop', 'Standardized commodity in perfect competition'],
            ['2. Perfectly Inelastic', 'Ed = 0', 'Quantity stays unchanged regardless of price', 'Life-saving insulin / table salt'],
            ['3. Relatively Elastic', 'Ed > 1', '% change in demand > % change in price', 'Luxury phones, cinema tickets, air travel'],
            ['4. Relatively Inelastic', 'Ed < 1', '% change in demand < % change in price', 'Daily milk, electricity, basic groceries'],
            ['5. Unitary Elastic', 'Ed = 1', '% change in demand equals % change in price', 'Rectangular hyperbola demand curve'],
          ],
        },
      },
      {
        heading: '3. Income Elasticity (Ey) & Cross Elasticity (Exy)',
        points: [
          'Income Elasticity (Ey): Positive (> 0) for Normal goods (luxuries Ey > 1, necessities 0 < Ey < 1); Negative (< 0) for Inferior goods.',
          'Cross Elasticity (Exy): Positive (> 0) for Substitutes (Tea & Coffee); Negative (< 0) for Complements (Petrol & Cars); Zero for unrelated goods.',
        ],
      },
    ],
    examTip:
      'Draw all 5 small Price Elasticity diagrams plus write both formula blocks (Price + Income/Cross) for 12/12.',
  },

  'Demand - definition and factors affecting demand': {
    summary:
      'Demand is the quantity of a commodity that consumers are willing and able to buy at a given price during a specific time period. Several price, income, taste, and expectation factors shift demand.',
    sections: [
      {
        heading: '1. Definition & 3 Essentials of Demand',
        points: [
          'Effective Demand = Desire for the good + Ability to pay (purchasing power) + Willingness to spend.',
          'Demand is always expressed per unit of time (e.g., 500 laptops/month) at a stated price.',
        ],
      },
      {
        heading: '2. Factors (Determinants) Affecting Demand',
        table: {
          headers: ['Factor', 'Direction / Impact on Demand'],
          rows: [
            ['1. Price of the Product (Px)', 'Inverse effect: lower price increases quantity demanded'],
            ['2. Consumer Income (Y)', 'Increases demand for normal goods; reduces demand for inferior goods'],
            ['3. Prices of Related Goods (Pr)', 'Substitute price ↑ ⇒ our demand ↑; Complement price ↑ ⇒ our demand ↓'],
            ['4. Tastes, Preferences & Trends', 'Favourable fashion/health trends shift demand curve rightward'],
            ['5. Future Price Expectations', 'Expected price hike triggers early buying today'],
            ['6. Population & Demographics', 'Larger target population expands market demand'],
            ['7. Advertising & Credit Availability', 'Effective marketing & easy EMIs boost demand'],
          ],
        },
      },
    ],
    examTip:
      'Mention the Demand Function Dx = f(Px, Y, Pr, T, E, N) right below the definition to make your 12M answer crisp.',
  },

  'Law of Demand': {
    summary:
      'The Law of Demand states that, other things remaining constant (ceteris paribus), quantity demanded increases when price falls and decreases when price rises.',
    sections: [
      {
        heading: '1. Statement & Demand Schedule Example',
        diagramId: 'demand-supply',
        table: {
          headers: ['Price of Coffee (₹/cup)', 'Quantity Demanded (cups/day)'],
          rows: [
            ['₹ 50', '100'],
            ['₹ 40', '160'],
            ['₹ 30', '240'],
            ['₹ 20', '350'],
          ],
        },
      },
      {
        heading: '2. Why Does the Demand Curve Slope Downward?',
        points: [
          'Law of Diminishing Marginal Utility: Extra units give less satisfaction, so consumers pay less.',
          'Income Effect: Lower price raises real purchasing power.',
          'Substitution Effect: Cheaper product replaces costlier substitutes.',
          'New Buyers Enter: Lower price brings budget-conscious customers into the market.',
        ],
      },
      {
        heading: '3. Exceptions to Law of Demand',
        points: [
          'Giffen Goods: Extremely inferior staple goods where falling prices free income to switch away to better foods.',
          'Veblen / Prestige Goods: Luxury diamonds or designer watches bought for status when prices are high.',
          'Ignorance / Fear of Shortage: Panic buying even as prices surge.',
        ],
      },
    ],
    examTip:
      'Include the 4-row Demand Schedule + downward-sloping D-curve + Giffen & Veblen exceptions.',
  },

  'Demand Forecasting - methods and good technique': {
    verifiedLabel: 'Verified Model Paper Style (6M / 12M)',
    summary:
      'Demand forecasting estimates future customer demand using market intelligence and statistical models so firms can plan production, inventory, staffing, and budgets accurately.',
    sections: [
      {
        heading: '1. Meaning & Characteristics of a Good Forecasting Technique',
        points: [
          'Accuracy & Reliability: Error margin should be within acceptable planning tolerances.',
          'Simplicity & Economy: Cost of gathering data must not exceed business benefit.',
          'Timeliness & Flexibility: Results delivered before decisions and adaptable to new shocks.',
          'Plausibility: Assumptions should make clear managerial sense.',
        ],
      },
      {
        heading: '2. Survey (Qualitative) Methods',
        table: {
          headers: ['Method', 'How It Works', 'Best Used When'],
          rows: [
            ['Consumer Survey (Complete / Sample)', 'Directly asks buyers about planned future purchases via questionnaires/interviews', 'New products or short-term B2B/industrial estimates'],
            ['Sales Force Opinion', 'Collects territory-level estimates from sales reps who deal with customers daily', 'Quick short-term regional forecasts'],
            ['Delphi Method', 'Multiple rounds of anonymous expert questionnaires until consensus converges', 'Long-term tech shifts or scarce historical data'],
          ],
        },
      },
      {
        heading: '3. Statistical (Quantitative) Methods',
        table: {
          headers: ['Method', 'How It Works', 'Best Used When'],
          rows: [
            ['Trend Projection (Time Series)', 'Fits historical sales trend (moving average / least squares) forward into future years', 'Stable established products with multi-year data'],
            ['Regression Analysis', 'Relates demand (Y) mathematically to drivers like price, income, ad spend (X₁, X₂)', 'Measuring exact impact of price or promotion changes'],
            ['Econometric Models', 'System of simultaneous structural equations linking demand, income, taxes & macro factors', 'Industry-wide or national demand planning'],
            ['Barometric Technique', 'Uses leading economic indicators (building permits, PMI, auto orders) to signal turning points', 'Predicting turning points in business cycles'],
          ],
        },
      },
    ],
    examTip:
      'Group strictly under TWO main headings: (A) Survey Methods — Consumer Survey, Sales Force Opinion, Delphi; (B) Statistical Methods — Trend Projection, Regression, Econometric, Barometric.',
  },

  'Law of Supply and determinants of Supply': {
    summary:
      'The Law of Supply states that, keeping all other factors constant, quantity supplied increases as price rises and decreases as price falls.',
    sections: [
      {
        heading: '1. Law of Supply & Diagram',
        diagramId: 'demand-supply',
        points: [
          'Direct Relationship: Higher prices raise profit margins, motivating firms to produce and offer more units.',
          'Supply Curve (S): Slopes upward from left to right.',
        ],
      },
      {
        heading: '2. Determinants of Supply',
        table: {
          headers: ['Determinant', 'Effect on Market Supply'],
          rows: [
            ['Price of the Product', 'Movement upward/downward along the supply curve'],
            ['Cost of Inputs (Wages, Raw Materials)', 'Higher input cost shifts supply curve leftward (lower supply)'],
            ['State of Technology', 'Automation & better processes lower cost and expand supply'],
            ['Taxes & Subsidies', 'Higher GST/excise lowers supply; government subsidies increase supply'],
            ['Number of Sellers & Weather', 'More competitors boost supply; poor monsoon shrinks agricultural supply'],
          ],
        },
      },
    ],
    examTip:
      'Contrast "Supply" (entire schedule) vs "Quantity Supplied" (at one price) and highlight upward slope.',
  },
};

export const UNIT2_SAQ_ANSWERS: Record<string, AnswerSpec> = {
  'Elasticity of Demand - types': {
    summary:
      'Price elasticity of demand measures the responsiveness of quantity demanded to price changes, classified into five degrees.',
    sections: [
      {
        heading: '5 Classifications of Price Elasticity',
        formulaIds: ['u2-price-elasticity'],
        points: [
          'Perfectly Elastic (Ed = ∞) and Perfectly Inelastic (Ed = 0).',
          'Relatively Elastic (Ed > 1), Relatively Inelastic (Ed < 1), and Unitary Elastic (Ed = 1).',
          'Also categorized by driver into Price, Income (Ey), and Cross Elasticity (Exy).',
        ],
      },
    ],
    examTip: 'State the 5 Ed inequalities cleanly for instant 2/2.',
  },
  'Demand - definition and factors affecting demand': {
    summary:
      'Demand is the quantity of a good that consumers are willing and able to purchase at a specific price during a given period.',
    sections: [
      {
        heading: '3 Essentials of Demand',
        points: [
          'Desire to possess the commodity.',
          'Ability to pay (sufficient money/purchasing power).',
          'Willingness to spend at the stated price and time.',
        ],
      },
    ],
    examTip: 'Formula line to remember: Demand = Desire + Ability to Pay + Willingness to Spend.',
  },
  'Law of Demand': {
    summary:
      'Other things remaining constant (ceteris paribus), quantity demanded rises when price falls and falls when price rises.',
    sections: [
      {
        heading: 'Inverse Price–Demand Rule',
        points: [
          'Shows an inverse relationship between price (P) and quantity demanded (Qd).',
          'Demand curve slopes downward left-to-right.',
          'Common exceptions: Giffen goods and Veblen status/luxury goods.',
        ],
      },
    ],
    examTip: 'Always include the phrase "other things remaining equal (ceteris paribus)".',
  },
  'Law of Supply and determinants of Supply': {
    summary:
      'Other things remaining constant, quantity supplied increases as market price rises and decreases when price falls.',
    sections: [
      {
        heading: 'Direct Relationship & Key Determinants',
        points: [
          'Supply curve slopes upward left-to-right because higher prices increase profit incentive.',
          'Key Determinants: Input/raw material prices, technology, taxes & subsidies, prices of related goods, and weather/capacity.',
        ],
      },
    ],
    examTip: 'State both the direct P–Qs relation AND list at least 4 supply determinants.',
  },
};
