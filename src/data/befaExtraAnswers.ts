import { getBefaAnswer } from './answers';
import type { BefaFullQuestionItem } from './befaFullBank';
import type { AnswerSpec } from '../types/befa';

const EXTRA_BEFA_ANSWERS: Record<string, AnswerSpec> = {
  'journal-vs-ledger-advantages': {
    summary:
      'Journal records all daily transactions chronologically in one place, while Ledger groups each account separately on its own T-account page so closing balances are immediately ready for Trial Balance.',
    sections: [
      {
        heading: '1. Advantages of Journal (Book of Original Entry)',
        points: [
          'Chronological Record: Every business event is entered date-wise with narration so nothing is forgotten.',
          'Minimizes Errors: Debit and Credit sides are written together for each transaction, preventing one-sided omissions.',
          'Easy Reference: Narrations below each entry explain why the transaction happened during audit checks.',
        ],
      },
      {
        heading: '2. Advantages of Ledger (Book of Final Entry)',
        points: [
          'Account-Wise Totals: Shows total cash, debtors, creditors, sales, and expenses at a single glance.',
          'Base for Trial Balance & Final Accounts: Closing balances (c/d → b/d) feed directly into Trial Balance, Trading & P&L, and Balance Sheet.',
        ],
      },
      {
        heading: '3. Journal vs Ledger Comparison',
        table: {
          headers: ['Basis', 'Journal', 'Ledger'],
          rows: [
            ['Stage', 'Primary book (first recording)', 'Secondary book (final classification)'],
            ['Order', 'Chronological (date-wise)', 'Analytical (account-wise T-accounts)'],
            ['Process', 'Called Journalising', 'Called Posting & Balancing'],
            ['Narration', 'Written below every entry', 'Not required'],
          ],
        },
      },
    ],
    examTip:
      'For a 2M question, give 2 clear comparison points (Primary vs Secondary book; Date-wise vs Account-wise) or 3 crisp bullets.',
  },
  'working-capital': {
    summary:
      'Working Capital is the short-term capital required by a firm to fund day-to-day operations such as raw materials, wages, inventory, and receivables.',
    sections: [
      {
        heading: '1. Meaning & Formula',
        paragraph:
          'Gross Working Capital equals Total Current Assets, whereas Net Working Capital equals Current Assets minus Current Liabilities (NWC = CA − CL).',
        highlightBox: 'Net Working Capital = Current Assets − Current Liabilities',
      },
      {
        heading: '2. Why It Matters',
        points: [
          'Ensures smooth payment of daily wages, suppliers, and power bills without halting production.',
          'Positive working capital supports a healthy Current Ratio (benchmark 2:1) and protects creditworthiness.',
        ],
      },
    ],
    examTip: 'Always write the formula Net Working Capital = Current Assets − Current Liabilities for full 2M.',
  },
  'current-assets': {
    summary:
      'Current Assets are short-term business resources expected to be converted into cash, sold, or consumed within one operating cycle or 12 months.',
    sections: [
      {
        heading: '1. Definition & 4 Key Examples',
        paragraph:
          'Current assets provide day-to-day liquidity and appear on the Assets side of the Balance Sheet.',
        points: [
          'Cash in Hand & Cash at Bank (most liquid asset)',
          'Sundry Debtors / Accounts Receivable (money owed by customers)',
          'Closing Stock / Inventory (raw materials, work-in-progress, finished goods)',
          'Prepaid Expenses & Short-Term Marketable Securities',
        ],
      },
    ],
    examTip: 'Listing 4 textbook examples (Cash, Bank, Debtors, Stock) locks full 2M credit immediately.',
  },
};

export interface ExtraBankInput {
  question: string;
  topicName: string;
  kind: 'SAQ' | 'LAQ';
  matchedTopic: string | null;
  numericTable?: string[][];
}

export function resolveBefaFullAnswer(item: BefaFullQuestionItem): AnswerSpec {
  const low = item.question.toLowerCase();

  if (!item.matchedTopic) {
    if (low.includes('journal') && low.includes('ledger')) {
      return EXTRA_BEFA_ANSWERS['journal-vs-ledger-advantages'];
    }
    if (low.includes('working capital')) {
      return EXTRA_BEFA_ANSWERS['working-capital'];
    }
    if (low.includes('current asset')) {
      return EXTRA_BEFA_ANSWERS['current-assets'];
    }
  }

  const base = getBefaAnswer(item.topicName, item.kind);
  if (!item.numericTable || item.numericTable.length === 0) {
    return base;
  }

  // Prepend the exact problem transactions table from extracted.json so the student sees the exact given entries
  return {
    ...base,
    sections: [
      {
        heading: 'Given Problem Transactions (Question Bank)',
        table: {
          headers: ['S.No / Date', 'Transaction Particulars'],
          rows: item.numericTable.map((row, idx) =>
            row.length >= 2 ? [row[0], row.slice(1).join(' — ')] : [String(idx + 1), row[0] ?? '']
          ),
        },
      },
      ...base.sections,
    ],
  };
}
