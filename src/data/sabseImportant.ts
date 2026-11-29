import aiJson from '@data/AI_analysis.json';
import bdsJson from '@data/BDS_analysis.json';
import befaJson from '@data/BEFA_analysis.json';
import cnJson from '@data/CN_analysis.json';
import osJson from '@data/OS_analysis.json';
import type { Tier, UnitName } from '../types/befa';
import type { SubjectCode } from '../types/app';
import type { UnifiedQuestionItem } from '../types/subjectBank';
import { getQuestionsForSubject } from './subjectBankRegistry';

export interface SabseImportantItem {
  id: string;
  subject: SubjectCode;
  rank: number | null;
  isTop5: boolean;
  topic: string;
  question: string;
  unit: UnitName;
  marksLabel: string;
  marksValue: number | null;
  co: string;
  btl: string;
  tier: Tier;
  years: number[];
  yearsLabel: string;
  distinctPaperCount: number;
  archivedPaperTotal: number;
  supportingPaperCount: number;
  supportingYears: number[];
  evidenceLabel: string;
  sourceTags: string[];
  citations: string[];
  matchedQuestion: UnifiedQuestionItem;
}

export interface SabseImportantDeck {
  subject: SubjectCode;
  archivedPaperTotal: number;
  blockedPaperCount: number;
  isRelatedPapersSplit: boolean;
  yearSpanLabel: string;
  top5: SabseImportantItem[];
  allHighAndTop5: SabseImportantItem[];
}

interface RawTopicEntry {
  topic: string;
  unit: string;
  question: string;
  marks: number | null;
  co: string;
  btl: string;
  years?: number[];
  papers?: string[];
  supporting_papers?: string[];
  in_imp?: boolean;
  in_model_paper?: boolean;
  tier: string;
}

interface RawTop5Entry {
  topic: string;
  unit: string;
  question: string;
  marks: number | null;
  co: string;
  btl: string;
  tier: string;
}

interface RawPaperEntry {
  id: string;
  year: number;
  status?: string;
}

interface RawAnalysisJson {
  subject: string;
  papers: RawPaperEntry[];
  blocked?: unknown[];
  topics: RawTopicEntry[];
  top5_high: RawTop5Entry[];
}

function normalizeUnit(raw: string | null | undefined): UnitName {
  if (!raw) return 'Unit I';
  const t = raw.trim();
  if (t === 'Unit 1' || t === 'Unit I') return 'Unit I';
  if (t === 'Unit 2' || t === 'Unit II') return 'Unit II';
  if (t === 'Unit 3' || t === 'Unit III') return 'Unit III';
  if (t === 'Unit 4' || t === 'Unit IV') return 'Unit IV';
  if (t === 'Unit 5' || t === 'Unit V') return 'Unit V';
  return 'Unit I';
}

function matchPaperId(subject: SubjectCode, citation: string, paperId: string): boolean {
  if (subject === 'BDS') {
    const tag =
      paperId === 'P2023_IV_CSD'
        ? '2023'
        : paperId === 'P2024FEB_V_CSD'
          ? '2024 Feb'
          : paperId === 'P2024AUG_V_CSE'
            ? '2024 Aug'
            : paperId === 'P2025_IV_CSD'
              ? '2025 IV'
              : paperId === 'P2025_V_CSE'
                ? '2025 V'
                : paperId;
    return citation.startsWith(tag);
  }
  return citation === paperId || citation.startsWith(`${paperId} `) || citation.startsWith(`${paperId}-`);
}

function selectMatchedQuestion(
  bank: UnifiedQuestionItem[],
  topic: string,
  question: string,
  marks: number | null
): UnifiedQuestionItem {
  const candidates = bank.filter((q) => q.matchedTopic === topic);
  const pool = candidates.length > 0 ? candidates : bank;
  const words = `${topic} ${question}`
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 3);

  let best = pool[0];
  let bestScore = -1;

  for (const cand of pool) {
    let score = 0;
    if (cand.question === question) score += 1000;
    const qLow = cand.question.toLowerCase();
    for (const w of words) {
      if (qLow.includes(w)) score += 10;
    }
    if (marks != null && cand.marks === marks) score += 20;
    if (marks == null && cand.kind === 'LAQ') score += 15;
    if (cand.citations.length > 0) score += 5;
    if (score > bestScore) {
      bestScore = score;
      best = cand;
    }
  }

  return best;
}

function buildMarksLabel(
  rawMarks: number | null,
  topic: string,
  bank: UnifiedQuestionItem[]
): { label: string; value: number | null } {
  if (rawMarks != null) {
    return { label: `${rawMarks} marks`, value: rawMarks };
  }
  const topicRows = bank.filter((q) => q.matchedTopic === topic);
  const pastRows = topicRows.filter((q) => q.citations.length > 0);
  const sourceRows = pastRows.length > 0 ? pastRows : topicRows;
  const uniq = Array.from(new Set(sourceRows.map((r) => r.marks).filter((m) => m > 0))).sort(
    (a, b) => a - b
  );
  if (uniq.length > 0) {
    return { label: `${uniq.join(' / ')} marks`, value: uniq[uniq.length - 1] };
  }
  return { label: 'Marks vary by paper', value: null };
}

function buildDeck(subject: SubjectCode, raw: RawAnalysisJson): SabseImportantDeck {
  const bank = getQuestionsForSubject(subject);
  const extractedPapers = raw.papers.filter((p) => !p.status || p.status === 'extracted');
  const blockedPaperCount = Array.isArray(raw.blocked) ? raw.blocked.length : 0;

  // CN keeps 2 proper CN papers separate from 2 related supporting DCN papers
  const isRelatedPapersSplit = subject === 'CN';
  const primaryPapers = isRelatedPapersSplit
    ? extractedPapers.filter((p) => !p.id.startsWith('DCN_'))
    : extractedPapers;
  const archivedPaperTotal = primaryPapers.length;

  const allYears = Array.from(new Set(extractedPapers.map((p) => p.year))).sort((a, b) => a - b);
  const yearSpanLabel =
    allYears.length > 1
      ? `${allYears[0]}–${allYears[allYears.length - 1]}`
      : allYears.length === 1
        ? String(allYears[0])
        : '2023–2025';

  const topicByName = new Map(raw.topics.map((t) => [t.topic, t]));
  const top5RankMap = new Map(raw.top5_high.map((t, idx) => [t.topic, idx + 1]));

  const orderedRaw: Array<{ top5?: RawTop5Entry; full?: RawTopicEntry; rank: number | null }> = [];
  for (let i = 0; i < raw.top5_high.length; i++) {
    const top5Entry = raw.top5_high[i];
    orderedRaw.push({
      top5: top5Entry,
      full: topicByName.get(top5Entry.topic),
      rank: i + 1,
    });
  }
  for (const topicEntry of raw.topics) {
    if (topicEntry.tier === 'HIGH' && !top5RankMap.has(topicEntry.topic)) {
      orderedRaw.push({ full: topicEntry, rank: null });
    }
  }

  const allHighAndTop5: SabseImportantItem[] = orderedRaw.map((entry, idx) => {
    const topicName = entry.top5?.topic ?? entry.full!.topic;
    const questionText = entry.top5?.question ?? entry.full!.question;
    const unit = normalizeUnit(entry.top5?.unit ?? entry.full?.unit);
    const rawMarks = entry.top5?.marks ?? entry.full?.marks ?? null;
    const co = entry.top5?.co ?? entry.full?.co ?? 'CO1';
    const btl = entry.top5?.btl ?? entry.full?.btl ?? 'BTL2';
    const tier = ((entry.top5?.tier ?? entry.full?.tier) as Tier) || 'HIGH';

    const years = [...(entry.full?.years ?? [])].sort((a, b) => a - b);
    const yearsLabel = years.length > 0 ? years.join(', ') : 'Faculty / model bank only';
    const citations = entry.full?.papers ?? [];
    const supportingCitations = entry.full?.supporting_papers ?? [];

    const distinctSet = new Set<string>();
    for (const cit of citations) {
      for (const p of primaryPapers) {
        if (matchPaperId(subject, cit, p.id)) {
          distinctSet.add(p.id);
        }
      }
    }
    const distinctPaperCount = distinctSet.size;

    const supportingPaperIds = new Set<string>();
    const supportingYearSet = new Set<number>();
    for (const sc of supportingCitations) {
      const yrMatch = sc.match(/(?:^|[^0-9])(2023|2024|2025)(?:[^0-9]|$)/);
      if (yrMatch) supportingYearSet.add(Number(yrMatch[1]));
      const pidMatch = sc.match(/^[A-Za-z0-9_]+/);
      if (pidMatch) supportingPaperIds.add(pidMatch[0]);
    }
    const supportingYears = Array.from(supportingYearSet).sort((a, b) => a - b);
    const supportingPaperCount = supportingPaperIds.size;

    const papernoun = subject === 'CN' ? 'archived CN papers' : 'archived papers';
    const baseEvidence =
      distinctPaperCount > 0
        ? `Appeared in ${distinctPaperCount} of ${archivedPaperTotal} ${papernoun}`
        : citations.length > 0
          ? `${citations.length} archived paper reference${citations.length === 1 ? '' : 's'}`
          : 'Faculty question bank / model paper topic';
    const yearPart = years.length > 0 ? ` (${yearsLabel})` : '';
    const suppPart =
      supportingPaperCount > 0 && supportingYears.length > 0
        ? ` + related DCN (${supportingYears.join(', ')})`
        : '';

    const sourceTags: string[] = [];
    if (entry.full?.in_imp) sourceTags.push('Faculty IMP / QB');
    if (entry.full?.in_model_paper) sourceTags.push('Model Paper');

    const marksInfo = buildMarksLabel(rawMarks, topicName, bank);
    const matchedQuestion = selectMatchedQuestion(bank, topicName, questionText, rawMarks);

    return {
      id: `si-${subject.toLowerCase()}-${idx}-${topicName.slice(0, 24).toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      subject,
      rank: entry.rank,
      isTop5: entry.rank !== null,
      topic: topicName,
      question: questionText,
      unit,
      marksLabel: marksInfo.label,
      marksValue: marksInfo.value,
      co,
      btl,
      tier,
      years,
      yearsLabel,
      distinctPaperCount,
      archivedPaperTotal,
      supportingPaperCount,
      supportingYears,
      evidenceLabel: `${baseEvidence}${yearPart}${suppPart}`,
      sourceTags,
      citations,
      matchedQuestion,
    };
  });

  return {
    subject,
    archivedPaperTotal,
    blockedPaperCount,
    isRelatedPapersSplit,
    yearSpanLabel,
    top5: allHighAndTop5.filter((i) => i.isTop5),
    allHighAndTop5,
  };
}

const DECKS: Record<SubjectCode, SabseImportantDeck> = {
  BEFA: buildDeck('BEFA', befaJson as unknown as RawAnalysisJson),
  OS: buildDeck('OS', osJson as unknown as RawAnalysisJson),
  AI: buildDeck('AI', aiJson as unknown as RawAnalysisJson),
  BDS: buildDeck('BDS', bdsJson as unknown as RawAnalysisJson),
  CN: buildDeck('CN', cnJson as unknown as RawAnalysisJson),
};

export function getSabseImportantDeck(subject: SubjectCode): SabseImportantDeck {
  return DECKS[subject];
}
