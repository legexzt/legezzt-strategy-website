import type { AnswerSpec } from '../../types/befa';

export const UNIT4_LAQ_ANSWERS: Record<string, AnswerSpec> = {
  'Accounting Concepts and Conventions': {
    summary:
      'Accounting Concepts are fundamental ground rules assumed while recording transactions, while Accounting Conventions are practical customs developed over time to ensure fair, conservative, and comparable financial statements.',
    sections: [
      {
        heading: '1. Essential Accounting Concepts (Foundational Principles)',
        table: {
          headers: ['Concept', 'Simple Rule & Meaning'],
          rows: [
            ['1. Business Entity Concept', 'Owner and business are separate entities; owner’s capital is treated as a liability to the firm'],
            ['2. Money Measurement Concept', 'Only transactions measurable in monetary terms (₹) are recorded (staff morale is excluded)'],
            ['3. Going Concern Concept', 'Business is assumed to continue operating indefinitely, justifying depreciation over asset life'],
            ['4. Accounting Period Concept', 'Infinite business life is sliced into yearly cycles (Apr 1–Mar 31) to measure profit'],
            ['5. Cost Concept', 'Fixed assets are recorded at historical purchase cost, not fluctuating market value'],
            ['6. Dual Aspect Concept', 'Every debit has an equal credit: Assets = Liabilities + Capital'],
            ['7. Accrual & Matching Concept', 'Revenues and related expenses of the same accounting period are matched whether cash settled or not'],
          ],
        },
      },
      {
        heading: '2. Four Accounting Conventions (Practical Traditions)',
        formulaIds: ['u4-accounting-equation'],
        table: {
          headers: ['Convention', 'Meaning & Exam Example'],
          rows: [
            ['1. Conservatism (Prudence)', '"Anticipate no profit, provide for all possible losses" (stock valued at Cost or Market price, whichever is lower)'],
            ['2. Consistency', 'Use the same depreciation/inventory method year after year for valid comparisons'],
            ['3. Full Disclosure', 'All material facts, lawsuits, and contingent liabilities must be disclosed in footnotes'],
            ['4. Materiality', 'Focus detail on significant amounts; small stationery items can be expensed immediately'],
          ],
        },
      },
    ],
    examTip:
      'Write 6–7 Concepts and all 4 Conventions clearly in two separate tables—plus the Assets = Liabilities + Capital formula image.',
  },

  'Double Entry System of Accounting': {
    summary:
      'The Double Entry System, formalized by Luca Pacioli, states that every business transaction has a twofold effect—an equal Debit in one account and Credit in another—keeping the books mathematically balanced.',
    sections: [
      {
        heading: '1. Core Principle & Equation',
        paragraph:
          'Every financial event gives a benefit and receives a benefit of identical monetary value. Therefore, Total Debits always equal Total Credits, and Assets = Liabilities + Capital.',
        formulaIds: ['u4-accounting-equation'],
      },
      {
        heading: '2. Classification of Accounts & Three Golden Rules',
        diagramId: 'double-entry-rules',
        table: {
          headers: ['Account Type', 'Covers', 'Debit Rule', 'Credit Rule'],
          rows: [
            ['Personal Account', 'Individuals, firms, banks, capital/drawings', 'Debit the Receiver', 'Credit the Giver'],
            ['Real Account', 'Tangible & intangible assets (Cash, Machinery, Patents)', 'Debit what Comes In', 'Credit what Goes Out'],
            ['Nominal Account', 'Expenses, losses, incomes & gains (Rent, Sales, Interest)', 'Debit all Expenses & Losses', 'Credit all Incomes & Gains'],
          ],
        },
      },
      {
        heading: '3. Advantages of Double Entry System',
        points: [
          'Complete Record: Captures both personal and impersonal accounts.',
          'Arithmetic Accuracy: Verified easily through a Trial Balance.',
          'Profit & Financial Position: Enables accurate Trading, P&L Account, and Balance Sheet.',
          'Fraud Prevention: Cross-checking dual entries minimizes tampering and errors.',
        ],
      },
    ],
    examTip:
      'Never skip the 3 Golden Rules box—it is the centerpiece examiners scan for in Double Entry questions.',
  },

  'Journal Entries (numerical)': {
    summary:
      'Journalizing is recording every daily business transaction chronologically in the Book of Original Entry (Journal) using Debit and Credit rules, followed by a brief narration.',
    sections: [
      {
        heading: '1. Specimen Format & Steps',
        points: [
          'Identify the two accounts involved in the transaction.',
          'Classify each as Personal, Real, or Nominal Account.',
          'Apply the Golden Rules to decide which account is Debited (Dr.) and which is Credited (Cr.).',
          'Record inside the 5-column format: Date | Particulars | L.F. | Debit (₹) | Credit (₹).',
        ],
      },
      {
        heading: '2. Worked Model Problem (Transactions for April)',
        paragraph:
          'Sample Transactions: (Apr 1) Started business with cash ₹2,00,000; (Apr 3) Purchased furniture for cash ₹25,000; (Apr 5) Bought goods from Rahul on credit ₹40,000; (Apr 9) Sold goods for cash ₹32,000; (Apr 15) Paid rent by cheque ₹8,000; (Apr 22) Paid Rahul ₹39,000 in full settlement (₹1,000 discount received).',
        table: {
          headers: ['Date', 'Particulars', 'L.F.', 'Debit (₹)', 'Credit (₹)'],
          rows: [
            ['Apr 1', 'Cash A/c ... Dr.  /  To Capital A/c  (Being business commenced with cash)', '—', '2,00,000', '2,00,000'],
            ['Apr 3', 'Furniture A/c ... Dr.  /  To Cash A/c  (Being furniture bought for cash)', '—', '25,000', '25,000'],
            ['Apr 5', 'Purchases A/c ... Dr.  /  To Rahul A/c  (Being credit purchases from Rahul)', '—', '40,000', '40,000'],
            ['Apr 9', 'Cash A/c ... Dr.  /  To Sales A/c  (Being cash sales made)', '—', '32,000', '32,000'],
            ['Apr 15', 'Rent A/c ... Dr.  /  To Bank A/c  (Being office rent paid via cheque)', '—', '8,000', '8,000'],
            ['Apr 22', 'Rahul A/c ... Dr.  /  To Cash A/c (39,000) & To Discount Received A/c (1,000)', '—', '40,000', '40,000'],
            ['Total', 'Grand Total (Debits = Credits)', '', '3,45,000', '3,45,000'],
          ],
        },
      },
    ],
    examTip:
      'Always write a short "(Being ...)" narration under every entry, draw proper ruled columns, and sum Total Debit = Total Credit at the bottom.',
  },

  'Trading and Profit & Loss Account from Trial Balance (numerical)': {
    summary:
      'The Trading Account calculates Gross Profit from direct trading/manufacturing operations, while the Profit & Loss Account calculates Net Profit after deducting indirect office, selling, and depreciation expenses.',
    sections: [
      {
        heading: '1. Core Profit Equations & Classification Rule',
        formulaIds: ['u4-gross-net-profit'],
        points: [
          'Trading A/c Items: Opening Stock, Purchases (less returns), Direct Wages, Carriage Inward, Fuel/Power on Dr.; Sales (less returns) and Closing Stock on Cr.',
          'Profit & Loss A/c Items: Gross Profit b/d + Indirect Incomes (Discount/Commission Received) on Cr.; Indirect Expenses (Salaries, Office Rent, Printing, Bad Debts, Depreciation) on Dr.',
        ],
      },
      {
        heading: '2. Worked Specimen Problem (ABC / Apex Ltd. for Year Ended 31st March)',
        paragraph:
          'Given Trial Balance items: Opening Stock ₹30,000; Purchases ₹1,20,000; Sales ₹2,40,000; Direct Wages ₹18,000; Carriage Inward ₹4,000; Office Salaries ₹22,000; Rent ₹12,000; Discount Allowed ₹2,000; Depreciation on Machinery ₹6,000; Interest Received ₹3,000. Adjustment: Closing Stock = ₹40,000.',
        table: {
          headers: ['Dr. Particulars', 'Amount (₹)', 'Cr. Particulars', 'Amount (₹)'],
          rows: [
            ['— TRADING ACCOUNT —', '', '— TRADING ACCOUNT —', ''],
            ['To Opening Stock', '30,000', 'By Sales', '2,40,000'],
            ['To Purchases', '1,20,000', 'By Closing Stock', '40,000'],
            ['To Direct Wages', '18,000', '', ''],
            ['To Carriage Inward', '4,000', '', ''],
            ['To Gross Profit c/d (Balancing Fig.)', '1,08,000', '', ''],
            ['Total Trading A/c', '2,80,000', 'Total Trading A/c', '2,80,000'],
            ['— PROFIT & LOSS ACCOUNT —', '', '— PROFIT & LOSS ACCOUNT —', ''],
            ['To Office Salaries', '22,000', 'By Gross Profit b/d', '1,08,000'],
            ['To Rent', '12,000', 'By Interest Received', '3,000'],
            ['To Discount Allowed', '2,000', '', ''],
            ['To Depreciation on Machinery', '6,000', '', ''],
            ['To Net Profit (transferred to Capital)', '69,000', '', ''],
            ['Total P&L A/c', '1,11,000', 'Total P&L A/c', '1,11,000'],
          ],
        },
      },
    ],
    examTip:
      'Watch out for Trial Balance traps: Carriage Inward goes to Trading A/c, while Carriage Outward goes to P&L A/c. Any Adjustment outside Trial Balance (like Closing Stock) appears twice (Trading Cr. and Balance Sheet Asset).',
  },

  'Financial Statements - elements / Balance Sheet': {
    summary:
      'Financial statements present the financial performance and position of a business through five core elements: Assets, Liabilities, Equity, Income, and Expenses, culminating in the Balance Sheet.',
    sections: [
      {
        heading: '1. Five Core Elements of Financial Statements',
        formulaIds: ['u4-accounting-equation'],
        table: {
          headers: ['Element', 'Meaning', 'Examples'],
          rows: [
            ['1. Assets', 'Economic resources owned/controlled yielding future benefits', 'Cash, Debtors, Inventory, Machinery, Land'],
            ['2. Liabilities', 'Present financial obligations payable to outsiders', 'Creditors, Bank Loans, Debentures, Outstanding Rent'],
            ['3. Owner’s Equity (Capital)', 'Residual interest in assets after deducting liabilities', 'Share Capital + Retained Earnings / Reserves'],
            ['4. Income / Revenue', 'Inflows increasing equity from sales or other gains', 'Sales Revenue, Commission Received, Interest Earned'],
            ['5. Expenses', 'Costs incurred to earn revenue during the period', 'COGS, Salaries, Rent, Electricity, Depreciation'],
          ],
        },
      },
      {
        heading: '2. What is a Balance Sheet?',
        points: [
          'A statement of financial position prepared on a specific date (e.g., "As on 31st March 2026")—not for a period.',
          'Lists Capital & Liabilities on one side and Fixed + Current Assets on the other; both sides must always tally.',
        ],
      },
    ],
    examTip:
      'Remember the golden distinction: Trading & P&L covers a PERIOD ("For the year ended..."), whereas a Balance Sheet is a SNAPSHOT ("As at 31st March...").',
  },

  'Accounting Cycle - steps': {
    summary:
      'The Accounting Cycle is the complete chronological sequence of bookkeeping and reporting steps performed during every financial period from transaction capture to closing entries.',
    sections: [
      {
        heading: 'Eight Sequential Steps of the Accounting Cycle',
        diagramId: 'accounting-cycle',
        points: [
          '1. Identifying & Analyzing Transactions: Collect source documents (invoices, receipts, bank slips).',
          '2. Recording in Journal (Journalizing): Enter chronological Debit/Credit entries in primary books.',
          '3. Posting to Ledger: Transfer journal lines into individual T-accounts (Cash, Sales, Rent, etc.).',
          '4. Preparing Unadjusted Trial Balance: List all debit and credit ledger balances to verify arithmetic equality.',
          '5. Recording Adjusting Entries: Account for closing stock, depreciation, prepaid & accrued items.',
          '6. Preparing Adjusted Trial Balance: Update ledger totals after adjustments.',
          '7. Preparing Final Accounts: Draft Trading A/c, Profit & Loss A/c, and Balance Sheet.',
          '8. Closing Entries & Carry-Forward: Reset nominal revenue/expense accounts to zero and carry asset/liability balances into next year.',
        ],
      },
    ],
    examTip:
      'Sketch the 8-box circular Accounting Cycle diagram—examiners immediately reward clear visual flow.',
  },

  'Classification of Accounts / Rules of Debit and Credit': {
    summary:
      'Every ledger account falls under Traditional Classification (Personal, Real, Nominal) or Modern Classification (Assets, Liabilities, Capital, Revenue, Expenses), each governed by strict Debit/Credit rules.',
    sections: [
      {
        heading: '1. Traditional Classification & 3 Golden Rules',
        diagramId: 'double-entry-rules',
        table: {
          headers: ['Class', 'Sub-Types & Examples', 'Golden Rule'],
          rows: [
            ['Personal Accounts', 'Natural (Ram), Artificial (SBI, Infosys Ltd), Representative (Outstanding Rent)', 'Dr. the Receiver · Cr. the Giver'],
            ['Real Accounts', 'Tangible (Cash, Building, Stock) & Intangible (Goodwill, Patents)', 'Dr. What Comes In · Cr. What Goes Out'],
            ['Nominal Accounts', 'Expenses/Losses (Wages, Bad Debts) & Incomes/Gains (Sales, Interest)', 'Dr. All Expenses & Losses · Cr. All Incomes & Gains'],
          ],
        },
      },
      {
        heading: '2. Modern (American) Classification',
        table: {
          headers: ['Category', 'To Increase', 'To Decrease'],
          rows: [
            ['Assets & Expenses / Drawings', 'Debit (Dr.)', 'Credit (Cr.)'],
            ['Liabilities, Capital & Revenue', 'Credit (Cr.)', 'Debit (Dr.)'],
          ],
        },
      },
    ],
    examTip:
      'Presenting BOTH the Traditional 3 Golden Rules AND Modern Rules table guarantees complete coverage for 12 marks.',
  },
};

export const UNIT4_SAQ_ANSWERS: Record<string, AnswerSpec> = {
  'Accounting Concepts and Conventions': {
    summary:
      'Accounting concepts are core underlying assumptions (like Entity & Going Concern), while conventions are practical rules like Conservatism and Consistency.',
    sections: [
      {
        heading: 'Key Concepts & Conventions (2M)',
        points: [
          'Core Concepts: Business Entity (owner ≠ firm), Going Concern, Money Measurement, Dual Aspect, Matching Concept.',
          '4 Conventions: Conservatism (provide for losses, ignore unrealized gains), Consistency, Full Disclosure, Materiality.',
        ],
      },
    ],
    examTip: 'Give 3 named concepts + 2 named conventions with 4–5 words each.',
  },
  'Double Entry System of Accounting': {
    summary:
      'Accounting is the art of recording, classifying, summarizing, and interpreting financial transactions; Double Entry records both Debit and Credit effects equally.',
    sections: [
      {
        heading: 'Definition & Twofold Effect',
        formulaIds: ['u4-accounting-equation'],
        points: [
          'AICPA Definition: Accounting is the art of recording, classifying, and summarizing financial transactions in monetary terms and interpreting results.',
          'Every transaction affects at least two accounts with equal Debit and Credit amounts.',
        ],
      },
    ],
    examTip: 'State the AICPA definition + "Assets = Liabilities + Capital" for crisp 2/2.',
  },
  'Ledger Accounts': {
    summary:
      'A Ledger is the principal book of secondary entry containing separate T-shaped accounts where all transactions relating to one person, asset, or expense are grouped together.',
    sections: [
      {
        heading: 'Features & Purpose',
        points: [
          'Called the "King of Books" because it reveals the net balance of every individual account (Cash, Debtors, Sales, Rent).',
          'Divided into Debit (Dr.) on the left and Credit (Cr.) on the right; balances feed directly into the Trial Balance.',
        ],
      },
    ],
    examTip: 'Include keywords: "Book of Secondary Entry", "T-format", and "Feeds Trial Balance".',
  },
  'Financial Statements - elements / Balance Sheet': {
    summary:
      'A Balance Sheet is a financial statement showing a business’s Assets, Liabilities, and Owner’s Capital on a specific date.',
    sections: [
      {
        heading: 'Balance Sheet Essentials',
        formulaIds: ['u4-accounting-equation'],
        points: [
          'Prepared "As on 31st March" to show financial position (solvency & liquidity).',
          'Left/Top shows Capital & Liabilities; Right/Bottom shows Fixed & Current Assets; both sides always equal.',
        ],
      },
    ],
    examTip: 'Always contrast "Financial Position on a specific date" against P&L (profit over a period).',
  },
  'Trial Balance - meaning': {
    summary:
      'A Trial Balance is a statement listing all ledger account debit and credit balances on a specific date to verify arithmetic accuracy of posting.',
    sections: [
      {
        heading: 'Key Points',
        points: [
          'Prepared after ledger balancing and before drafting Final Accounts.',
          'If Total Debits = Total Credits, ledger posting is arithmetically accurate (though compensating errors can still exist).',
        ],
      },
    ],
    examTip: 'Clarify that it is a "statement" (not an account) checking debit = credit equality.',
  },
  'Financial Accounting - definition': {
    summary:
      'Financial Accounting is the branch of accounting concerned with recording historical business transactions and preparing Trading, P&L, and Balance Sheet reports for external users.',
    sections: [
      {
        heading: 'Definition & Users',
        points: [
          'Follows GAAP / Ind AS standards to ensure objectivity and comparability.',
          'Serves external stakeholders: investors, banks, tax authorities, and creditors.',
        ],
      },
    ],
    examTip: 'Highlight "external stakeholders" and "Trading, P&L & Balance Sheet".',
  },
  'Final Accounts - meaning': {
    summary:
      'Final Accounts are year-end financial statements—comprising Trading Account, Profit & Loss Account, and Balance Sheet—prepared to find net profit/loss and financial position.',
    sections: [
      {
        heading: '3 Components of Final Accounts',
        points: [
          'Trading Account → Reveals Gross Profit or Gross Loss.',
          'Profit & Loss Account → Reveals Net Profit or Net Loss.',
          'Balance Sheet → Shows financial position (Assets = Liabilities + Capital) at year end.',
        ],
      },
    ],
    examTip: 'Name all three components with what each reveals in 3 clean bullets.',
  },
};
