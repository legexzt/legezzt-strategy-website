export interface MemoryTrickEntry {
  hasStandardTrick: boolean;
  hookTitle: string;
  trickText: string;
  keywordHook: string[];
}

export const BEFA_MEMORY_TRICKS: Record<string, MemoryTrickEntry> = {
  'Business Entities / Business Structure - types': {
    hasStandardTrick: true,
    hookTitle: 'SPJ-CP Ladder (Chhote se Bade Tak)',
    trickText:
      'Yaad rakho "Soch Partners Join Co-op Public": Sole → Partnership (LLP) → Joint Stock Co. (Pvt/Pub) → Co-operative → Public Sector (PSU). Har step par capital badhta hai aur liability limited hoti jaati hai.',
    keywordHook: ['Sole (1)', 'Partnership (2–50)', 'Joint Stock (Limited)', 'Co-op (Service)', 'PSU (Govt)'],
  },
  'Business Cycle - meaning, features and phases': {
    hasStandardTrick: true,
    hookTitle: 'E-P-R-D-R Wave (Upar se Neeche aur Wapas)',
    trickText:
      'Roller-coaster yaad rakho: Expansion (chadhav) → Peak/Boom (top) → Recession (giravat) → Depression/Trough (bottom) → Recovery (wapas uthna). Graph mein hamesha ek upar jaati dotted trend line zaroor dikhana.',
    keywordHook: ['Expansion', 'Peak (Boom)', 'Recession', 'Depression (Trough)', 'Recovery'],
  },
  'Inflation - meaning, types, effect on the economy': {
    hasStandardTrick: true,
    hookTitle: 'Speed Scale + 2 Causes (D-C)',
    trickText:
      'Causes ke liye "Demand Pulls, Cost Pushes" (DP = excess demand, CP = raw material/wage hike). Types ko walking speed se yaad rakho: Creeping (2–3%) → Walking/Running (5–20%) → Galloping/Hyper (100%+).',
    keywordHook: ['Demand-Pull', 'Cost-Push', 'Creeping/Walking/Hyper', 'Debtors Win / Savers Lose'],
  },
  'Sources of Capital / Finance for a business entity': {
    hasStandardTrick: true,
    hookTitle: 'IE-DO Split (Apna Paisa vs Bahar ka Paisa)',
    trickText:
      'Internal = "Retain & Depreciate" (Retained Earnings, Depreciation funds). External = "E-P-D-L-V" (Equity, Preference, Debentures, Loans, Venture Capital). Equity = Malik (Dividend), Debt = Karz (Fixed Interest).',
    keywordHook: ['Retained Earnings', 'Equity & Preference', 'Debentures (Debt)', 'Term Loans', 'Venture Capital'],
  },
  'Business Economics - nature and scope': {
    hasStandardTrick: true,
    hookTitle: 'Micro Core + Macro Surround',
    trickText:
      'Business Economics ko "Bridge" samjho: Theory (Economics) + Practice (Business Decision). Scope mein 4 questions yaad rakho: Kya banana (Production/Cost), Kitna bechna (Demand), Kitne mein (Pricing), Profit kaise (Capital/Profit).',
    keywordHook: ['Applied Micro', 'Normative + Pragmatic', 'Demand & Pricing', 'Cost & Profit', 'Capital Budgeting'],
  },
  'Economics - definition and types (Micro / Macro)': {
    hasStandardTrick: true,
    hookTitle: 'Robbins "S-U-A" + Micro(I) vs Macro(A)',
    trickText:
      'Robbins definition = "Scarcity + Unlimited wants + Alternative uses". Micro mein "I" hai = Individual firm/consumer; Macro mein "A" hai = Aggregate/All economy (GDP, Inflation). Positive = "What IS", Normative = "What OUGHT to be".',
    keywordHook: ['Robbins Scarcity', 'Micro (Individual)', 'Macro (Aggregate)', 'Positive vs Normative'],
  },
  'Business Firm - what is a business firm': {
    hasStandardTrick: false,
    hookTitle: 'Input → Transform → Output Hook',
    trickText:
      'No standard acronym trick — learn it by the 3-step keyword hook: A firm converts Inputs (Land, Labour, Capital) into Goods/Services to earn Profit while bearing Risk.',
    keywordHook: ['Legal Unit', 'Resource Combination', 'Profit & Risk'],
  },
  'National Income': {
    hasStandardTrick: true,
    hookTitle: 'D se N: Add NFIA; G se N: Minus Depreciation',
    trickText:
      'Sirf 2 magical switches yaad rakho: Domestic → National jaane ke liye "+ NFIA" (Net Factor Income from Abroad) karo; aur Gross → Net jaane ke liye "− Depreciation" karo. GDP = C + I + G + (X − M).',
    keywordHook: ['GDP = C+I+G+(X−M)', 'GNP = GDP + NFIA', 'NNP = GNP − Dep'],
  },
  'Sole Trading Business and Partnership Deed': {
    hasStandardTrick: true,
    hookTitle: '1 Malik vs Written Dosti Contract',
    trickText:
      'Sole Trading = "One-Man Show, Unlimited Risk". Partnership Deed = "Written Rules Book" (Name, Capital, Profit Ratio, Interest, Dissolution) under Indian Partnership Act, 1932.',
    keywordHook: ['One Owner', 'Unlimited Liability', 'Written Deed (1932 Act)', 'Profit-Sharing Ratio'],
  },
  'Elasticity of Demand - types': {
    hasStandardTrick: true,
    hookTitle: '3 Main Drivers (P-I-C) + 5 Degrees Visual',
    trickText:
      '3 types: Price (Ed), Income (Ey), Cross (Exy). Price ke 5 curves haath se yaad rakho: Flat line = ∞ (Perfectly Elastic), Standing line = 0 (Perfectly Inelastic), Gentle slope >1, Steep slope <1, Hyperbola = 1.',
    keywordHook: ['Ed (Price)', 'Ey (Income)', 'Exy (Cross)', '5 Degrees (∞, 0, >1, <1, 1)'],
  },
  'Demand - definition and factors affecting demand': {
    hasStandardTrick: true,
    hookTitle: 'D-A-W Triangle + P-I-R-T-E Determinants',
    trickText:
      'Demand tabhi maani jaati hai jab "DAW" teeno hon: Desire + Ability to pay + Willingness to spend. Determinants yaad rakho "PIRTE": Price, Income, Related goods (Substitutes/Complements), Tastes, Expectations.',
    keywordHook: ['Desire + Ability + Willingness', 'Price (Own)', 'Income (Normal/Inferior)', 'Substitutes vs Complements'],
  },
  'Law of Demand': {
    hasStandardTrick: true,
    hookTitle: 'Ulta Rishta + G-V-E Exceptions',
    trickText:
      'Price aur Demand mein hamesha ulta (inverse) rishta hai — "Price Up, Demand Down" (Ceteris Paribus). Exceptions yaad rakho "GVE": Giffen goods (cheap staple), Veblen/Prestige goods (diamonds), Emergencies/Speculation.',
    keywordHook: ['Inverse Relation', 'Ceteris Paribus', 'Giffen Goods', 'Veblen Status Goods'],
  },
  'Demand Forecasting - methods and good technique': {
    hasStandardTrick: true,
    hookTitle: 'Survey (3 Logon se Poocho) + Stat (4 Data Tricks)',
    trickText:
      'Do clean buckets banao: Survey = "CSD" (Consumer survey, Sales force opinion, Delphi experts). Statistical = "TREB" (Trend projection, Regression, Econometric, Barometric). Good criteria: Accuracy, Simplicity, Economy, Timeliness.',
    keywordHook: ['Consumer / Sales / Delphi', 'Trend / Regression / Econometric / Barometric', 'Accuracy + Economy'],
  },
  'Law of Supply and determinants of Supply': {
    hasStandardTrick: true,
    hookTitle: 'Seedha Rishta + C-T-I-T Determinants',
    trickText:
      'Supply producer ke angle se socho — daam zyada toh munafa zyada, isliye "Price Up, Supply Up" (Direct relation). Determinants: Cost of inputs, Technology, Input prices, Taxes/Subsidies ("CTIT").',
    keywordHook: ['Direct Relation', 'Upward Curve', 'Cost & Tech', 'Taxes / Subsidies'],
  },
  'Production Function - definition and types': {
    hasStandardTrick: true,
    hookTitle: 'Short-Run = 1 Fixed + 1 Variable | Long-Run = All Variable',
    trickText:
      'Q = f(L, K). Short-Run mein machine (K) fixed hoti hai sirf labour (L) badalta hai → Law of Variable Proportions. Long-Run mein sab kuch badal sakte ho → Returns to Scale & Cobb-Douglas (Q = A·L^α·K^β).',
    keywordHook: ['Q = f(L, K)', 'Short-Run (Variable Proportions)', 'Long-Run (Returns to Scale)', 'Cobb-Douglas'],
  },
  'Factors of Production - types and factors affecting production': {
    hasStandardTrick: true,
    hookTitle: 'LLCO → R-W-I-P (4 Factors, 4 Rewards)',
    trickText:
      'Har factor apni kamai leta hai: Land → Rent, Labour → Wages, Capital → Interest, Organisation (Entrepreneur) → Profit. "LLCO gets RWIP" likhte hi table poori ban jaati hai.',
    keywordHook: ['Land → Rent', 'Labour → Wages', 'Capital → Interest', 'Entrepreneur → Profit'],
  },
  'Break Even Point / Break Even Analysis': {
    hasStandardTrick: true,
    hookTitle: 'FC ÷ Contribution (No Profit, No Loss Point)',
    trickText:
      'Pehle "Contribution = SP − VC" nikalo, phir Fixed Cost ko Contribution se divide karo = BEP Units. Chart mein TR aur TC jahan cross karein woh BEP hai — left mein Loss, right mein Profit + Margin of Safety.',
    keywordHook: ['Contribution = SP − VC', 'BEP = FC / Contribution', 'TR = TC', 'Margin of Safety'],
  },
  'Markets - types of markets / market structure': {
    hasStandardTrick: true,
    hookTitle: 'A-T-C-N 4-Pillar Tree',
    trickText:
      'Markets ko 4 pillars mein baanto "ATCN": Area (Local→International), Time (Very Short→Secular), Competition (Perfect, Monopoly, Monopolistic, Oligopoly), Nature of goods (Commodity, Factor, Capital/Money).',
    keywordHook: ['Area', 'Time', 'Competition (4 Types)', 'Nature of Goods'],
  },
  'Competition - types of competition': {
    hasStandardTrick: true,
    hookTitle: 'Many → Few → One Ladder',
    trickText:
      'Sellers count se yaad rakho: Perfect Competition (Infinite identical sellers, price taker) → Monopolistic (Many differentiated brands) → Oligopoly (Few giants, kinked curve) → Monopoly (Single seller, price maker).',
    keywordHook: ['Perfect (Price Taker)', 'Monopolistic (Brands)', 'Oligopoly (Few Giants)', 'Monopoly (1 Seller)'],
  },
  'Pricing - types and methods of pricing': {
    hasStandardTrick: true,
    hookTitle: 'Cost-Side 4 + Market-Side 4 = 8 Methods',
    trickText:
      '4 Cost/Target methods: Cost-Plus, Marginal Cost, Target Return, Going-Rate. 4 Strategy/Buyer methods: Sealed-Bid, Penetration (low entry price), Price Skimming (high launch price), Psychological (₹999).',
    keywordHook: ['Cost-Plus & Marginal', 'Target Return & Going-Rate', 'Skimming vs Penetration', 'Sealed-Bid & Psychological'],
  },
  'Costs in production analysis - types of costs': {
    hasStandardTrick: true,
    hookTitle: 'Fixed + Variable + Opportunity + Sunk',
    trickText:
      'Exam pairs mein likho: Fixed vs Variable (FC + VC = TC), Explicit (cash bill) vs Implicit (owner salary), Opportunity (next best sacrificed) vs Sunk (already spent, ignore in future decisions).',
    keywordHook: ['FC + VC = TC', 'Explicit vs Implicit', 'Marginal Cost (MC)', 'Opportunity vs Sunk'],
  },
  'Perfect Competition - meaning and features': {
    hasStandardTrick: true,
    hookTitle: 'H-P-F-K-T (5 Gold Features)',
    trickText:
      'Yaad rakho "HP FKT": Homogeneous identical product, Price taker (AR = MR = Price flat curve), Free entry & exit, Knowledge (perfect info), Transport cost zero + Large buyers/sellers.',
    keywordHook: ['Large Buyers/Sellers', 'Homogeneous Product', 'Free Entry/Exit', 'Price Taker (AR=MR)'],
  },
  'Returns to Scale, Iso-Quants, Cobb-Douglas, Opportunity Cost': {
    hasStandardTrick: true,
    hookTitle: '3 Speeds of Scale + α+β Test',
    trickText:
      'Inputs double karne par output: >2x (Increasing Returns), =2x (Constant), <2x (Decreasing). Cobb-Douglas mein bas α + β check karo: >1 Increasing, =1 Constant, <1 Decreasing. Iso-Quant = equal output curve (like indifference curve).',
    keywordHook: ['IRS / CRS / DRS', 'Iso-Quant (Equal Output)', 'Cobb-Douglas (α + β)', 'Opportunity Cost'],
  },
  'Accounting Concepts and Conventions': {
    hasStandardTrick: true,
    hookTitle: 'Concepts = Rules of Road | Conventions = Driving Habits',
    trickText:
      'Concepts (7): Entity, Money Measurement, Going Concern, Cost, Dual Aspect, Accrual, Matching. Conventions (4) yaad rakho "C-C-F-M": Conservatism (anticipate losses not gains), Consistency, Full Disclosure, Materiality.',
    keywordHook: ['Entity & Going Concern', 'Dual Aspect & Matching', 'Conservatism', 'Consistency / Materiality'],
  },
  'Double Entry System of Accounting': {
    hasStandardTrick: true,
    hookTitle: 'Har Coin ke 2 Sides: Debit = Credit',
    trickText:
      'Luca Pacioli ka rule: Har transaction ke kam se kam 2 accounts affect hote hain — ek Debit, ek Credit, equal amount se. Advantage: Trial Balance se math error turant pakad mein aati hai.',
    keywordHook: ['Dual Aspect', 'Dr = Cr', 'Scientific & Complete', 'Arithmetic Check'],
  },
  'Journal Entries (numerical)': {
    hasStandardTrick: false,
    hookTitle: '3-Step Numerical Hook (No Acronym Needed)',
    trickText:
      'No standard acronym trick — learn it by the 3-step numerical hook: (1) Pehchano 2 accounts (Personal/Real/Nominal), (2) Golden Rule lagao, (3) "Dr." upar aur "To ..." neeche likh kar narration zaroor daalo.',
    keywordHook: ['Identify 2 Accounts', 'Apply Golden Rule', 'Write Narration', 'Dr Total = Cr Total'],
  },
  'Ledger Accounts': {
    hasStandardTrick: true,
    hookTitle: 'Journal = Daily Diary | Ledger = Subject Notebook (T-Shape)',
    trickText:
      'Journal mein har roz ki entries mix hoti hain; Ledger mein har account ka apna T-shaped page hota hai (Left = Debit "To", Right = Credit "By") taaki closing balance (c/d → b/d) nikal sake.',
    keywordHook: ['Book of Final Entry', 'T-Account (Dr Left / Cr Right)', 'Posting & Balancing'],
  },
  'Trading and Profit & Loss Account from Trial Balance (numerical)': {
    hasStandardTrick: false,
    hookTitle: 'Factory (Trading) vs Office (P&L) + 1-vs-2 Rule',
    trickText:
      'No standard acronym trick — learn it by the placement hook: Trial Balance items go ONCE (Direct/Factory in Trading → Gross Profit; Indirect/Office in P&L → Net Profit; Assets/Liabilities in Balance Sheet). Adjustments (like Closing Stock, Outstanding, Depreciation) ALWAYS go TWICE.',
    keywordHook: ['Factory = Trading (GP)', 'Office = P&L (NP)', 'TB Items = 1 Place', 'Adjustments = 2 Places'],
  },
  'Financial Statements - elements / Balance Sheet': {
    hasStandardTrick: true,
    hookTitle: 'Income Statement (Movie) vs Balance Sheet (Photo)',
    trickText:
      'Trading & P&L poore saal ki movie hai (Flow: Revenues − Expenses = Profit). Balance Sheet 31 March ki ek snapshot photo hai jahan hamesha "Assets = Liabilities + Owner Equity" match hota hai.',
    keywordHook: ['Trading + P&L (Performance)', 'Balance Sheet (Position)', 'Assets = Liabilities + Equity'],
  },
  'Trial Balance - meaning': {
    hasStandardTrick: true,
    hookTitle: 'Debit Column == Credit Column Check-List',
    trickText:
      'Ledger balances ki ek summary list hai jo check karti hai ki posting mein arithmetic galti toh nahi hui. Tip: Assets & Expenses = Debit; Liabilities, Capital & Incomes = Credit.',
    keywordHook: ['Statement of Balances', 'Dr = Cr Check', 'Base for Final Accounts'],
  },
  'Accounting Cycle - steps': {
    hasStandardTrick: true,
    hookTitle: 'V-J-L-T → A-A-F-C (8-Step Loop)',
    trickText:
      'Sequence yaad rakho "Voucher → Journal → Ledger → Trial Balance" (recording half), phir "Adjustments → Adjusted TB → Final Accounts → Closing" (reporting half). Diagram mein 8 boxes ka loop banao.',
    keywordHook: ['1. Voucher', '2. Journal', '3. Ledger', '4. Trial Balance', '7. Final Accounts'],
  },
  'Financial Accounting - definition': {
    hasStandardTrick: true,
    hookTitle: 'I-M-R-C-S-C (AICPA Action Chain)',
    trickText:
      '6 verbs yaad rakho: Identifying → Measuring (in ₹) → Recording (Journal) → Classifying (Ledger) → Summarising (Final Accounts) → Communicating to users.',
    keywordHook: ['Money Terms', 'Record & Classify', 'Summarise & Communicate'],
  },
  'Final Accounts - meaning': {
    hasStandardTrick: true,
    hookTitle: '3 Reports at Year-End: T + P&L + BS',
    trickText:
      'Saal ke end mein banne wale 3 statements: Trading A/c (Gross Profit), P&L A/c (Net Profit), aur Balance Sheet (Financial Position).',
    keywordHook: ['Trading A/c', 'P&L A/c', 'Balance Sheet'],
  },
  'Classification of Accounts / Rules of Debit and Credit': {
    hasStandardTrick: true,
    hookTitle: 'P-R-N Golden Trio (Dil Se Yaad Rakho)',
    trickText:
      'Personal (Persons/Banks): "Dr the Receiver, Cr the Giver". Real (Cash/Assets): "Dr What Comes In, Cr What Goes Out". Nominal (Expenses/Incomes): "Dr All Expenses & Losses, Cr All Incomes & Gains".',
    keywordHook: ['Personal (Rec/Giver)', 'Real (In/Out)', 'Nominal (Exp/Inc)'],
  },
  'Liquidity Ratios - utility and objectives': {
    hasStandardTrick: true,
    hookTitle: '2:1 Current | 1:1 Quick (Stock & Prepaid Hatao)',
    trickText:
      'Short-term bill chukane ki taqat = Liquidity. Current Ratio = CA / CL (ideal 2:1). Quick/Acid-Test mein bas "Inventory aur Prepaid" ko CA se minus kar do kyunki woh turant cash nahi bante (ideal 1:1).',
    keywordHook: ['Current Ratio (2:1)', 'Quick Ratio (1:1)', 'Exclude Stock & Prepaid'],
  },
  'Profitability Ratios - use and importance': {
    hasStandardTrick: true,
    hookTitle: 'GP% (Trading) → NP% (Overall) → ROCE (Capital Return)',
    trickText:
      'Upar se neeche waterfall: Gross Profit % = (GP / Net Sales)×100; Net Profit % = (NP / Net Sales)×100; ROCE = (EBIT / Capital Employed)×100. Sales par margins aur capital par return dono check hote hain.',
    keywordHook: ['GP Margin %', 'NP Margin %', 'ROI / ROCE %'],
  },
  'Ratio Analysis - concept, importance and types': {
    hasStandardTrick: true,
    hookTitle: 'L-P-S-T (4 Ratio Families)',
    trickText:
      'Ratios ke 4 buckets "LPST": Liquidity (short-term safety), Profitability (earning power), Solvency (long-term debt load), Turnover/Activity (speed of selling stock & collecting debtors).',
    keywordHook: ['Liquidity', 'Profitability', 'Solvency', 'Turnover'],
  },
  'Financial Analysis - meaning and tools': {
    hasStandardTrick: true,
    hookTitle: '5 Analysis Tools (C-C-T-R-F)',
    trickText:
      'Tools yaad rakho "CCT-RF": Comparative statements (2 saal side-by-side), Common-size (% of sales/assets), Trend percentages (base year 100), Ratio analysis, Cash/Fund Flow statement.',
    keywordHook: ['Comparative', 'Common-Size', 'Trend %', 'Ratios', 'Cash & Fund Flow'],
  },
  'Accounting Ratios - classification by purpose': {
    hasStandardTrick: true,
    hookTitle: 'LPST Mind-Map (Same 4 Pillars)',
    trickText:
      'Purpose ke hisaab se 4 classes: Liquidity (2:1, 1:1), Profitability (GP%, NP%, ROCE), Solvency (Debt-Equity, Interest Coverage), aur Turnover/Activity (Inventory & Debtors Turnover).',
    keywordHook: ['Liquidity', 'Profitability', 'Solvency', 'Turnover'],
  },
  'Cash Flow Analysis - importance': {
    hasStandardTrick: true,
    hookTitle: 'O-I-F Three Buckets (AS-3 Cash Track)',
    trickText:
      'Profit paper par hota hai, Cash haath mein! Cash Flow AS-3 teeno activities alag dikhata hai "OIF": Operating (roz ka dhandha), Investing (machinery kharid/bech), Financing (shares/loans).',
    keywordHook: ['Operating Cash', 'Investing Cash', 'Financing Cash', 'AS-3 Standard'],
  },
  'Solvency Ratios and Turnover Ratios': {
    hasStandardTrick: true,
    hookTitle: 'Solvency = Long-Term Safety | Turnover = Speed (Times)',
    trickText:
      'Solvency check karta hai kya company lambi race mein loan chuka payegi (Debt-Equity = Debt/Equity; Interest Coverage = EBIT/Interest). Turnover check karta hai saal mein kitni baar stock bika (COGS / Avg Inventory).',
    keywordHook: ['Debt-Equity', 'Interest Coverage', 'Inventory Turnover (COGS)', 'Debtors Turnover'],
  },
};

export function getMemoryTrick(topicName: string): MemoryTrickEntry {
  const found = BEFA_MEMORY_TRICKS[topicName];
  if (found) return found;
  return {
    hasStandardTrick: false,
    hookTitle: 'Keyword Hook Recall',
    trickText:
      'No standard trick — learn it by the core keyword hook and draw a labelled table or diagram in the exam.',
    keywordHook: ['Definition', 'Core Points', 'Table / Diagram'],
  };
}
