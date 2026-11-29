import rawFullBank from './befaFullBankData.json';
import { befaPapers, befaTopics, computePredictionPct } from './befaData';
import type { BefaQuestionItem, PaperCategory, PaperHit, QuestionKind, Tier, UnitName, YearBreakdown } from '../types/befa';

export type QuestionBucket = 'HIGH' | 'RANDOM';

export interface BefaFullQuestionItem extends Omit<BefaQuestionItem, 'predictionPct'> {
  bucket: QuestionBucket;
  sources: string[];
  hasRepeatEvidence: boolean;
  predictionPct: number | null;
  verdictLabel: string;
  matchedTopic: string | null;
  numericTable?: string[][];
}

interface RawMergedEntry {
  unit: UnitName;
  kind: QuestionKind;
  marks: number;
  question: string;
  sources: string[];
  co: string;
  btl: string;
  table: string[][] | null;
  rawCitations: string[];
  matchedTopic: string | null;
  tier: Tier;
  isNew: boolean;
  years: number[];
  papers: string[];
  inImp: boolean;
  inModelPaper: boolean;
  evidence: string;
}

const paperMap = new Map(befaPapers.map((p) => [p.id, p]));
const topicByName = new Map(befaTopics.map((t) => [t.topic, t]));

function slugifyId(unit: string, kind: string, idx: number, q: string): string {
  const u = unit.toLowerCase().replace(/\s+/g, '');
  const slug = q
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 36);
  return `fb-${u}-${kind.toLowerCase()}-${idx}-${slug}`;
}

function buildBreakdown(citations: string[]): YearBreakdown[] {
  const years: Array<2023 | 2024 | 2025> = [2023, 2024, 2025];
  const map = new Map<2023 | 2024 | 2025, PaperHit[]>([
    [2023, []],
    [2024, []],
    [2025, []],
  ]);

  const seen = new Set<string>();
  for (const cit of citations) {
    const dash = cit.indexOf('-Q');
    if (dash === -1) continue;
    const paperId = cit.slice(0, dash);
    const qno = cit.slice(dash + 2);
    const paper = paperMap.get(paperId);
    if (!paper) continue;
    const key = `${paper.year}-${cit}`;
    if (seen.has(key)) continue;
    seen.add(key);

    map.get(paper.year)?.push({
      paperId,
      qno,
      citation: cit,
      year: paper.year,
      exam: paper.exam,
      sem: paper.sem,
      date: paper.date,
      marks: 2,
      category: paper.category as PaperCategory,
    });
  }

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

function normalizeMarks(m: number, kind: QuestionKind): 2 | 6 | 12 {
  if (kind === 'SAQ' || m <= 2) return 2;
  if (m >= 10) return 12;
  return 6;
}

const mergedEntries = rawFullBank as RawMergedEntry[];

export const allBefaFullQuestions: BefaFullQuestionItem[] = mergedEntries.map((entry, idx) => {
  const matched = entry.matchedTopic ? topicByName.get(entry.matchedTopic) : undefined;
  const hasRepeatEvidence = (entry.years?.length ?? 0) > 0 || (entry.papers?.length ?? 0) > 0;
  const predictionPct = matched && hasRepeatEvidence ? computePredictionPct(matched) : null;
  const citationsNormalized = entry.rawCitations.length > 0 ? entry.rawCitations : entry.papers;
  const yearBreakdown = buildBreakdown(citationsNormalized);
  const distinctPaperSet = new Set<string>();
  for (const row of yearBreakdown) {
    for (const hit of row.hits) distinctPaperSet.add(hit.paperId);
  }
  const distinctPaperCount = distinctPaperSet.size;
  const bucket: QuestionBucket = entry.tier === 'HIGH' && !entry.isNew ? 'HIGH' : 'RANDOM';

  const verdictLabel =
    hasRepeatEvidence && distinctPaperCount > 0
      ? `Appeared in ${distinctPaperCount} of 6 archived papers`
      : hasRepeatEvidence
        ? `${citationsNormalized.length} archived paper reference${citationsNormalized.length === 1 ? '' : 's'}`
        : 'Question bank / model paper · no archived paper match';

  const normalizedMarks = normalizeMarks(entry.marks, entry.kind);

  return {
    id: slugifyId(entry.unit, entry.kind, idx, entry.question),
    topicId: matched?.topicId ?? `extra-${entry.unit.toLowerCase().replace(/\s+/g, '')}-${idx}`,
    kind: entry.kind,
    topicName: matched?.topic ?? entry.question,
    unit: entry.unit,
    question: entry.question,
    marks: normalizedMarks,
    co: entry.co || matched?.co || 'CO1',
    btl: entry.btl || matched?.btl || 'BTL2',
    tier: entry.tier,
    isNew: entry.isNew,
    inImp: entry.inImp,
    inModelPaper: entry.inModelPaper,
    evidence: entry.evidence,
    years: entry.years,
    citations: citationsNormalized,
    yearBreakdown,
    repeatCount: citationsNormalized.length,
    predictionPct,
    hasRepeatEvidence,
    verdictLabel,
    bucket,
    sources: entry.sources,
    matchedTopic: entry.matchedTopic,
    numericTable: entry.table ?? undefined,
  };
});

// Sort HIGH first by predictionPct desc, then RANDOM
allBefaFullQuestions.sort((a, b) => {
  if (a.bucket !== b.bucket) return a.bucket === 'HIGH' ? -1 : 1;
  const pa = a.predictionPct ?? -1;
  const pb = b.predictionPct ?? -1;
  if (pa !== pb) return pb - pa;
  return b.repeatCount - a.repeatCount;
});

export const befaFullSaqs = allBefaFullQuestions.filter((q) => q.kind === 'SAQ');
export const befaFullLaqs = allBefaFullQuestions.filter((q) => q.kind === 'LAQ');
