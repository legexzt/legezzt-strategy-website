import aiJson from '@data/AI_analysis.json';
import bdsJson from '@data/BDS_analysis.json';
import cnJson from '@data/CN_analysis.json';
import osJson from '@data/OS_analysis.json';
import {
  computeBefaEstimator,
  computeBefaUnitProjection,
  getRankForMarks,
  getTopicIdsForPreset,
} from './estimator';
import { UNITS } from './befaData';
import type { EstimatorSummary, PaperBacktestResult, PaperCategory, RankLetter, Tier, UnitName } from '../types/befa';
import type { SubjectCode } from '../types/app';
import type { SubjectUnitProjection } from '../types/subjectBank';

interface GenericTopic {
  topic: string;
  unit: string;
  marks: number | null;
  tier: Tier;
  years: number[];
  papers: string[];
}

interface GenericPaper {
  id: string;
  year: number;
  exam: string;
  sem?: string;
  semester?: string;
}

interface GenericQuestion {
  paper: string;
  qno: string;
  marks: number;
}

function normalizeUnit(raw: string | null | undefined): UnitName {
  if (!raw) return 'Unit I';
  if (raw.includes('1') || raw.endsWith(' I')) return 'Unit I';
  if (raw.includes('2') || raw.endsWith(' II')) return 'Unit II';
  if (raw.includes('3') || raw.endsWith(' III')) return 'Unit III';
  if (raw.includes('4') || raw.endsWith(' IV')) return 'Unit IV';
  if (raw.includes('5') || raw.endsWith(' V')) return 'Unit V';
  return 'Unit I';
}

function classifyPaperCategory(exam: string): PaperCategory {
  if (exam.includes('Main & Backlog') || exam.includes('Regular & Backlog')) return 'Main & Backlog';
  if (exam.includes('Backlog')) return 'Backlog';
  return 'Main';
}

function getRawSubjectData(code: Exclude<SubjectCode, 'BEFA'>): {
  papers: GenericPaper[];
  questions: GenericQuestion[];
  topics: GenericTopic[];
} {
  const src =
    code === 'AI' ? aiJson : code === 'BDS' ? bdsJson : code === 'CN' ? cnJson : osJson;
  const papers = (src.papers as GenericPaper[]).filter((p) => {
    const status = (p as unknown as { status?: string }).status;
    return !status || status === 'extracted';
  });
  return {
    papers,
    questions: src.questions as GenericQuestion[],
    topics: src.topics as GenericTopic[],
  };
}

function paperTagForBdsOrGeneric(paper: GenericPaper): string[] {
  const pid = paper.id;
  const tags = [pid];
  // Map BDS IDs like "P2023_IV_CSD", "P2024FEB_V_CSD", "P2024AUG_V_CSE", "P2025_IV_CSD", "P2025_V_CSE"
  if (pid === 'P2023_IV_CSD') tags.push('2023');
  if (pid === 'P2024FEB_V_CSD') tags.push('2024 Feb', '2024FEB');
  if (pid === 'P2024AUG_V_CSE') tags.push('2024 Aug', '2024AUG');
  if (pid === 'P2025_IV_CSD') tags.push('2025 IV');
  if (pid === 'P2025_V_CSE') tags.push('2025 V');
  return tags;
}

function buildTopicToPaperMap(code: Exclude<SubjectCode, 'BEFA'>, topics: GenericTopic[]) {
  const citMap = new Map<string, string>();
  topics.forEach((t, idx) => {
    const tid = `${code.toLowerCase()}-topic-${idx}`;
    for (const rawCit of t.papers ?? []) {
      const cleaned = rawCit.trim();
      citMap.set(cleaned, tid);
      citMap.set(cleaned.replace(/\s+/g, '-'), tid);
      citMap.set(cleaned.replace(/\s+Q/i, '-Q'), tid);

      // Expand multi-part citations like "P4 1b, 7a" or "2024 Feb Q2a+Q2b"
      const prefixMatch = cleaned.match(/^(.*?\b(?:202\d(?:\s+(?:Feb|Aug|IV|V))?|[A-Z]+_?\d*[A-Z_]*|P\d+))\s+(.+)$/i);
      if (prefixMatch) {
        const prefix = prefixMatch[1].trim();
        const rest = prefixMatch[2];
        for (const sub of rest.split(/[,+]/)) {
          const s = sub.trim().replace(/^Q/i, '');
          if (!s) continue;
          citMap.set(`${prefix} ${s}`, tid);
          citMap.set(`${prefix} Q${s}`, tid);
          citMap.set(`${prefix}-Q${s}`, tid);
        }
      }
    }
  });
  return citMap;
}

export function computeGenericSubjectEstimator(
  code: SubjectCode,
  preset: 'HIGH' | 'HIGH_MEDIUM' | 'ALL',
  customTopicIds?: Set<string>
): EstimatorSummary {
  if (code === 'BEFA') {
    const ids = customTopicIds ?? getTopicIdsForPreset(preset);
    return computeBefaEstimator(ids);
  }

  const { papers, questions, topics } = getRawSubjectData(code);
  const selectedIds = customTopicIds ?? new Set(
    topics
      .map((t, idx) => ({ t, id: `${code.toLowerCase()}-topic-${idx}` }))
      .filter(({ t }) =>
        preset === 'ALL' ? true : preset === 'HIGH_MEDIUM' ? t.tier !== 'LOW' : t.tier === 'HIGH'
      )
      .map(({ id }) => id)
  );

  const unitCoverage = {} as Record<UnitName, { selected: number; total: number; pct: number }>;
  for (const u of UNITS) unitCoverage[u] = { selected: 0, total: 0, pct: 0 };

  let selectedTopicCount = 0;
  let selectedMarkWeight = 0;
  let totalMarkWeight = 0;

  topics.forEach((t, idx) => {
    const id = `${code.toLowerCase()}-topic-${idx}`;
    const u = normalizeUnit(t.unit);
    const uTag = u.toLowerCase().replace(/\s+/g, '');
    const slugId = `${code.toLowerCase()}-${uTag}-${t.topic.slice(0, 32).toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    const w = t.marks ?? 6;
    totalMarkWeight += w;
    unitCoverage[u].total += 1;
    if (selectedIds.has(id) || selectedIds.has(slugId)) {
      selectedTopicCount += 1;
      selectedMarkWeight += w;
      unitCoverage[u].selected += 1;
      selectedIds.add(id);
    }
  });

  for (const u of UNITS) {
    const uc = unitCoverage[u];
    uc.pct = uc.total > 0 ? Math.round((uc.selected / uc.total) * 100) : 0;
  }

  const citMap = buildTopicToPaperMap(code, topics);

  const paperResults: PaperBacktestResult[] = papers.map((paper) => {
    const pQs = questions.filter((q) => q.paper === paper.id);
    const pTags = paperTagForBdsOrGeneric(paper);
    let saqMatched = 0;
    const laqByBase = new Map<string, number>();

    for (const q of pQs) {
      const candidates: string[] = [];
      for (const tag of pTags) {
        candidates.push(
          `${tag} ${q.qno}`,
          `${tag} Q${q.qno}`,
          `${tag}-Q${q.qno}`,
          tag
        );
      }
      candidates.push(`${paper.year} Q${q.qno}`);
      let matchedId: string | undefined;
      for (const c of candidates) {
        if (citMap.has(c)) {
          matchedId = citMap.get(c);
          break;
        }
      }
      // Fallback: match by unit slot when topic only stores paper id (e.g. OS)
      if (!matchedId) {
        const slotUnit = q.qno.startsWith('1a') || q.qno.startsWith('2')
          ? 'Unit I'
          : q.qno.startsWith('1b') || q.qno.startsWith('3')
            ? 'Unit II'
            : q.qno.startsWith('1c') || q.qno.startsWith('4')
              ? 'Unit III'
              : q.qno.startsWith('1d') || q.qno.startsWith('5')
                ? 'Unit IV'
                : 'Unit V';
        const firstUnitTopic = topics.findIndex(
          (t) => normalizeUnit(t.unit) === slotUnit && t.papers.some((cp) => cp.includes(paper.id))
        );
        if (firstUnitTopic >= 0) matchedId = `${code.toLowerCase()}-topic-${firstUnitTopic}`;
      }

      const covered = matchedId ? selectedIds.has(matchedId) : false;
      if (q.marks === 2) {
        if (covered) saqMatched += 2;
      } else {
        const baseNo = q.qno.charAt(0);
        laqByBase.set(baseNo, (laqByBase.get(baseNo) ?? 0) + (covered ? q.marks : 0));
      }
    }

    const best4Laq = Math.min(
      48,
      Array.from(laqByBase.values())
        .sort((a, b) => b - a)
        .slice(0, 4)
        .reduce((a, b) => a + b, 0)
    );

    return {
      paperId: paper.id,
      year: paper.year,
      sem: paper.sem ?? paper.semester ?? 'V',
      exam: paper.exam,
      category: classifyPaperCategory(paper.exam),
      saqMatched: Math.min(12, saqMatched),
      laqMatched: best4Laq,
      totalMatched: Math.min(60, Math.min(12, saqMatched) + best4Laq),
    };
  });

  const totals = paperResults.map((r) => r.totalMatched);
  const minBacktest = totals.length ? Math.min(...totals) : 0;
  const maxBacktest = totals.length ? Math.max(...totals) : 0;
  const avgBacktest = totals.length
    ? Math.round((totals.reduce((a, b) => a + b, 0) / totals.length) * 10) / 10
    : 0;
  const saqAvgBacktest = paperResults.length
    ? Math.round((paperResults.reduce((a, b) => a + b.saqMatched, 0) / paperResults.length) * 10) / 10
    : 0;
  const laqAvgBacktest = paperResults.length
    ? Math.round((paperResults.reduce((a, b) => a + b.laqMatched, 0) / paperResults.length) * 10) / 10
    : 0;

  // Honest estimate capped below 60; fallback proportional calculation when paper tags are coarse
  const markShare = totalMarkWeight > 0 ? selectedMarkWeight / totalMarkWeight : 0;
  const baselineFromWeight = Math.round(markShare * 56);
  const effectiveAvg = avgBacktest > 0 ? avgBacktest : baselineFromWeight;
  const rawConfirmed = Math.round(effectiveAvg * (0.76 + 0.21 * markShare));
  const confirmedMarks = selectedTopicCount === 0 ? 0 : Math.min(57, Math.max(2, rawConfirmed));
  const rankInfo = getRankForMarks(confirmedMarks);

  return {
    selectedTopicCount,
    totalTopicCount: topics.length,
    selectedMarkWeight,
    totalMarkWeight,
    confirmedMarks,
    rank: rankInfo.rank as RankLetter,
    rankTitle: rankInfo.title,
    rankVerdict: rankInfo.verdict,
    minBacktest,
    avgBacktest,
    maxBacktest,
    saqAvgBacktest,
    laqAvgBacktest,
    unitCoverage,
    paperResults,
  };
}

export function computeSubjectUnitProjection(
  code: SubjectCode,
  unit: UnitName
): SubjectUnitProjection {
  if (code === 'BEFA') {
    return computeBefaUnitProjection(unit);
  }
  const { topics } = getRawSubjectData(code);
  const unitTopics = topics
    .map((t, idx) => ({ t, id: `${code.toLowerCase()}-topic-${idx}` }))
    .filter(({ t }) => normalizeUnit(t.unit) === unit);
  const unitIds = new Set(unitTopics.map((x) => x.id));
  const unitSummary = computeGenericSubjectEstimator(code, 'ALL', unitIds);

  const combinedIds = new Set(unitIds);
  topics.forEach((t, idx) => {
    if (t.tier === 'HIGH') combinedIds.add(`${code.toLowerCase()}-topic-${idx}`);
  });
  const combinedSummary = computeGenericSubjectEstimator(code, 'ALL', combinedIds);

  const highCount = unitTopics.filter((x) => x.t.tier === 'HIGH').length;
  const baseMarks = Math.max(unitSummary.confirmedMarks, 10 + Math.min(6, highCount));
  const unitRankInfo = getRankForMarks(baseMarks);

  return {
    unit,
    unitTopicsCount: unitTopics.length,
    highTopicsCount: highCount,
    unitStandaloneMarks: baseMarks,
    unitStandaloneRank: unitRankInfo.rank,
    unitWithCoreHighMarks: combinedSummary.confirmedMarks,
    unitWithCoreHighRank: combinedSummary.rank,
    avgUnitPaperContribution: unitSummary.avgBacktest || baseMarks,
    note: `Studying ${unit} alone covers ~${baseMarks}/60 (Rank ${unitRankInfo.rank} — one unit is ~14M in LR24 SEE). Combining ${unit} with all HIGH anchors across Units I–V projects ${combinedSummary.confirmedMarks}/60 → Rank ${combinedSummary.rank}.`,
  };
}
