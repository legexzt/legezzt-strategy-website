import aiJson from '@data/AI_analysis.json';
import bdsJson from '@data/BDS_analysis.json';
import cnJson from '@data/CN_analysis.json';
import osJson from '@data/OS_analysis.json';
import aiRawBank from './aiFullBankData.json';
import bdsRawBank from './bdsFullBankData.json';
import cnRawBank from './cnFullBankData.json';
import osRawBank from './osFullBankData.json';
import { AI_ANSWERS } from './answers/aiAnswers';
import { resolveBdsAnswer } from './answers/bdsAnswers';
import { resolveCnAnswer } from './answers/cnAnswers';
import { resolveOsAnswer } from './answers/osAnswers';
import { resolveBefaFullAnswer } from './befaExtraAnswers';
import { allBefaFullQuestions } from './befaFullBank';
import { befaPapers, befaRawQuestions } from './befaData';
import type { AnswerSpec, PaperCategory, PaperHit, PaperMeta, QuestionKind, RawQuestion, Tier, UnitName, YearBreakdown } from '../types/befa';
import type { SubjectCode } from '../types/app';
import type { UnifiedQuestionItem } from '../types/subjectBank';

interface RawSubjectMergedRow {
  unit: UnitName;
  kind: QuestionKind;
  marks: number;
  question: string;
  co: string;
  btl: string;
  sources: string[];
  rawCitations: string[];
  matchedTopic: string | null;
  tier: Tier;
  isNew: boolean;
  years: number[];
  papers: string[];
  inImp: boolean;
  inModelPaper: boolean;
  evidence: string;
  predictionPct: number | null;
}

function classifyCat(exam: string): PaperCategory {
  if (exam.includes('Main & Backlog') || exam.includes('Regular & Backlog')) return 'Main & Backlog';
  if (exam.includes('Backlog')) return 'Backlog';
  return 'Main';
}

function buildGenericYearBreakdown(
  papers: Array<{ id: string; year: number; exam: string; date?: string | null; sem?: string | null; semester?: string | null }>,
  citations: string[]
): YearBreakdown[] {
  const years: Array<2023 | 2024 | 2025> = [2023, 2024, 2025];
  const map = new Map<2023 | 2024 | 2025, PaperHit[]>([
    [2023, []],
    [2024, []],
    [2025, []],
  ]);
  const pMap = new Map(papers.map((p) => [p.id, p]));
  const seen = new Set<string>();

  for (const cit of citations) {
    // Match citations like "P1 3a", "2023 Q1a", "2024 Feb Q1a", "P2023_IV Q1a"
    let matchedPaper = papers.find((p) => cit.startsWith(p.id + ' ') || cit === p.id);
    if (!matchedPaper) {
      const yrMatch = cit.match(/\b(2023|2024|2025)\b/);
      if (yrMatch) {
        const yr = Number(yrMatch[1]);
        matchedPaper = papers.find(
          (p) =>
            p.year === yr &&
            (!cit.toLowerCase().includes('feb') || p.exam.toLowerCase().includes('feb')) &&
            (!cit.toLowerCase().includes('aug') || p.exam.toLowerCase().includes('aug'))
        ) ?? papers.find((p) => p.year === yr);
      }
    }
    if (!matchedPaper) continue;
    const yr = (matchedPaper.year as 2023 | 2024 | 2025);
    const key = `${yr}-${cit}`;
    if (seen.has(key)) continue;
    seen.add(key);

    map.get(yr)?.push({
      paperId: matchedPaper.id,
      qno: cit.split(/\s+/).pop() ?? '',
      citation: cit,
      year: yr,
      exam: matchedPaper.exam,
      sem: matchedPaper.sem ?? matchedPaper.semester ?? 'V',
      date: matchedPaper.date ?? '',
      marks: 2,
      category: classifyCat(matchedPaper.exam),
    });
  }

  // Fallback for BDS paper ID strings when matchedPaper id wasn't matched directly
  void pMap;

  return years.map((year) => {
    const hits = map.get(year) ?? [];
    return {
      year,
      mainCount: hits.filter((h) => h.category === 'Main').length,
      backlogCount: hits.filter((h) => h.category === 'Backlog').length,
      bothCount: hits.filter((h) => h.category === 'Main & Backlog').length,
      totalCount: hits.length,
      hits,
    };
  });
}

function buildUnifiedBank(
  subject: Exclude<SubjectCode, 'BEFA'>,
  rows: RawSubjectMergedRow[],
  papers: Array<{ id: string; year: number; exam: string; date?: string | null; sem?: string | null; semester?: string | null }>
): UnifiedQuestionItem[] {
  const archivedTotal = papers.length;
  const list: UnifiedQuestionItem[] = rows.map((entry, idx) => {
    const hasRepeatEvidence = (entry.years?.length ?? 0) > 0 || (entry.papers?.length ?? 0) > 0;
    const pct = entry.predictionPct;
    const bucket = entry.tier === 'HIGH' && !entry.isNew ? 'HIGH' : 'RANDOM';

    const citations = entry.rawCitations.length > 0 ? entry.rawCitations : entry.papers;
    const yearBreakdown = buildGenericYearBreakdown(papers, citations);
    const distinctIds = new Set<string>();
    for (const row of yearBreakdown) {
      for (const hit of row.hits) distinctIds.add(hit.paperId);
    }

    const verdictLabel =
      hasRepeatEvidence && distinctIds.size > 0
        ? `Appeared in ${distinctIds.size} of ${archivedTotal} archived papers`
        : hasRepeatEvidence
          ? `${citations.length} archived paper reference${citations.length === 1 ? '' : 's'}`
          : 'Question bank / model paper · no archived paper match';

    const uTag = entry.unit.toLowerCase().replace(/\s+/g, '');

    return {
      id: `${subject.toLowerCase()}-${uTag}-${entry.kind.toLowerCase()}-${idx}`,
      subject,
      topicId: entry.matchedTopic
        ? `${subject.toLowerCase()}-${uTag}-${entry.matchedTopic.slice(0, 32).toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
        : `${subject.toLowerCase()}-extra-${uTag}-${idx}`,
      kind: entry.kind,
      topicName: entry.matchedTopic ?? entry.question,
      unit: entry.unit,
      question: entry.question,
      marks: entry.marks || (entry.kind === 'SAQ' ? 2 : 6),
      co: entry.co || 'CO1',
      btl: entry.btl || 'BTL2',
      tier: entry.tier,
      isNew: entry.isNew,
      inImp: entry.inImp,
      inModelPaper: entry.inModelPaper,
      evidence: entry.evidence,
      years: entry.years,
      citations,
      yearBreakdown,
      repeatCount: citations.length,
      predictionPct: pct,
      hasRepeatEvidence,
      verdictLabel,
      bucket,
      sources: entry.sources,
      matchedTopic: entry.matchedTopic,
    };
  });

  // Sort HIGH first by predictionPct desc, then RANDOM
  list.sort((a, b) => {
    if (a.bucket !== b.bucket) return a.bucket === 'HIGH' ? -1 : 1;
    const pa = a.predictionPct ?? -1;
    const pb = b.predictionPct ?? -1;
    if (pa !== pb) return pb - pa;
    return b.repeatCount - a.repeatCount;
  });

  return list;
}

const befaUnified: UnifiedQuestionItem[] = allBefaFullQuestions.map((b) => ({
  ...b,
  subject: 'BEFA',
}));

const aiUnified = buildUnifiedBank(
  'AI',
  aiRawBank as RawSubjectMergedRow[],
  aiJson.papers as unknown as Array<{ id: string; year: number; exam: string; date?: string | null; semester?: string | null }>
);

const bdsUnified = buildUnifiedBank(
  'BDS',
  bdsRawBank as RawSubjectMergedRow[],
  bdsJson.papers as unknown as Array<{ id: string; year: number; exam: string; date?: string | null; semester?: string | null }>
);

const cnUnified = buildUnifiedBank(
  'CN',
  cnRawBank as RawSubjectMergedRow[],
  cnJson.papers as unknown as Array<{ id: string; year: number; exam: string; date?: string | null; semester?: string | null }>
);

const osUnified = buildUnifiedBank(
  'OS',
  osRawBank as RawSubjectMergedRow[],
  (osJson.papers as Array<{ id: string; year: number; exam: string; date?: string | null; semester?: string | null; status?: string }>).filter(
    (p) => !p.status || p.status === 'extracted'
  )
);

/**
 * Exhaustive subject-isolated question bank getter.
 * NEVER falls back to another subject's questions.
 */
export function getQuestionsForSubject(subject: SubjectCode): UnifiedQuestionItem[] {
  switch (subject) {
    case 'BEFA':
      return befaUnified;
    case 'AI':
      return aiUnified;
    case 'BDS':
      return bdsUnified;
    case 'CN':
      return cnUnified;
    case 'OS':
      return osUnified;
  }
}

export function getPapersAndRawQuestions(subject: SubjectCode): {
  papers: PaperMeta[];
  rawQuestions: RawQuestion[];
} {
  if (subject === 'BEFA') {
    return { papers: befaPapers, rawQuestions: befaRawQuestions };
  }
  const src =
    subject === 'AI'
      ? aiJson
      : subject === 'BDS'
        ? bdsJson
        : subject === 'CN'
          ? cnJson
          : osJson;
  const rawPapers = (src.papers as Array<Record<string, unknown>>).filter(
    (p) => !p.status || p.status === 'extracted'
  );
  const papers: PaperMeta[] = rawPapers.map((p) => {
    const exam = String(p.exam ?? '');
    return {
      id: String(p.id),
      year: Number(p.year) as 2023 | 2024 | 2025,
      exam,
      date: String(p.date ?? ''),
      sem: String(p.sem ?? p.semester ?? 'V'),
      dept: String(p.dept ?? p.department ?? 'CSE'),
      course_code: String(p.course_code ?? ''),
      max_marks: p.max_marks != null ? Number(p.max_marks) : null,
      file: String(p.file ?? ''),
      question_count: Number(p.question_count ?? 0),
      category: classifyCat(exam),
    };
  });
  return { papers, rawQuestions: src.questions as RawQuestion[] };
}

export function resolveUnifiedAnswer(item: UnifiedQuestionItem): AnswerSpec {
  switch (item.subject) {
    case 'BEFA':
      return resolveBefaFullAnswer({
        ...item,
        marks: (item.marks <= 2 ? 2 : item.marks >= 10 ? 12 : 6) as 2 | 6 | 12,
      });

    case 'BDS':
      return resolveBdsAnswer(item.question, item.matchedTopic, item.marks, item.unit);

    case 'CN':
      return resolveCnAnswer(item.question, item.matchedTopic, item.unit, item.marks);

    case 'AI': {
      if (item.matchedTopic && AI_ANSWERS[item.matchedTopic]) {
        return AI_ANSWERS[item.matchedTopic];
      }
      const qLow = item.question.toLowerCase();
      for (const [k, spec] of Object.entries(AI_ANSWERS)) {
        const head = k.split('—')[0].split('/')[0].trim().toLowerCase();
        if (head.length > 4 && qLow.includes(head)) {
          return spec;
        }
      }
      // Smart keyword routing to canonical curated AI_ANSWERS
      const aiRouting: Array<[string[], string]> = [
        [['reflex agent', 'peas', 'self-driving car', 'utility-based', 'goal-based', 'learning agent'], 'Intelligent Agents — types, structure, architecture, PEAS, environments'],
        [['a*'], 'A* Search algorithm — explain with an example / apply to a graph problem'],
        [['bfs', 'dfs', 'breadth-first', 'depth-first'], 'BFS vs DFS — compare / differentiate; Uninformed vs Informed Search'],
        [['ids', 'iterative deepening', 'depth limit', 'uniform cost', 'beam search'], 'Uniform Cost Search; Iterative Deepening Search; Beam Search; Greedy Best-First Search'],
        [['alpha-beta', 'pruning'], 'Alpha-Beta Pruning — explain with an example / game tree'],
        [['minimax'], 'Minimax Search algorithm — explain with a game-tree example'],
        [['hill climbing', 'local maxima', 'plateau'], 'Hill Climbing algorithm — explain with example, limitations / drawbacks'],
        [['bayes', 'bayesian', 'belief network', 'inference in ai', 'probability'], "Bayesian Network / Bayes' Theorem — belief network, inference, solve a problem"],
        [['forward chaining', 'backward chaining', 'resolve', 'resolvent', 'modus ponens', 'modus tollens', 'cnf', 'clause', 'valid argument', 'natural', 'deduced', 'prove that'], 'Resolution and Inference Rules — Modus Ponens, Modus Tollens, resolution refutation'],
        [['fol', 'predicate', 'quantifier'], 'First-Order Logic / Predicate Logic — convert sentences to FOL, quantifiers'],
        [['expert system', 'inference engine'], 'Expert Systems — architecture, phases of building, applications, characteristics'],
        [['question answering', 'nlp', 'natural language', 'parsing'], 'Natural Language Processing — language models, text classification, information extraction, speech recognition'],
        [['coordination', 'multi-agent', 'negotiation', 'bargaining'], 'Multi-Agent Systems — negotiation vs bargaining, argumentation among agents'],
        [['partial observation', 'reinforcement', 'mdp', 'q-learning'], 'Reinforcement Learning — explain with examples; passive reinforcement learning'],
        [['wumpus'], "Wumpus World problem — agent's five sensors"],
        [['semantic net', 'frame', 'events and processes'], 'Frames and Semantic Networks — representation with an example'],
        [['knowledge-based', 'knowledge base'], 'Knowledge-based agent / architecture of Knowledge-Based Systems'],
        [['water jug', 'production system'], 'Production System and Water Jug Problem — state and describe its solution'],
        [['state space', 'puzzle', 'tic-tac-toe'], 'State-space representation / State Space Search — explain with an example'],
        [['strips', 'pddl', 'planning'], 'STRIPS and PDDL planning languages; Forward and Backward State Space Planning'],
      ];
      for (const [kws, targetKey] of aiRouting) {
        if (kws.some((kw) => qLow.includes(kw)) && AI_ANSWERS[targetKey]) {
          return AI_ANSWERS[targetKey];
        }
      }
      return {
        summary: `Structured exam answer for "${item.question}" (${item.unit}, ${item.marks} Marks) aligned with LR24 Artificial Intelligence syllabus.`,
        sections: [
          {
            heading: '1. Core Concept & Definition',
            paragraph: `This ${item.unit} question examines ${item.topicName}. Frame your exam response with a crisp 2-line definition first, then trace the reasoning steps clearly.`,
          },
          {
            heading: '2. Key Exam Points',
            points: [
              `Principle: State how ${item.topicName} operates on states, predicates, or inputs to produce decisions.`,
              'Example: Walk through a clean 3-step graph, truth table, or agent trace.',
              'Trade-offs: State key advantages and where memory/time or edge cases constrain it.',
            ],
          },
        ],
        examTip: `Pair the definition with a clean 3-step trace or labelled diagram (${item.co}, ${item.btl}).`,
      };
    }

    case 'OS':
      return resolveOsAnswer(item.question, item.matchedTopic, item.unit, item.marks);
  }
}
