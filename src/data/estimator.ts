import {
  UNITS,
  befaPapers,
  befaRawQuestions,
  befaTopics,
  getTopicIdForCitation,
} from './befaData';
import type {
  EstimatorSummary,
  PaperBacktestResult,
  RankLetter,
  Tier,
  UnitName,
} from '../types/befa';

export type StudyPreset = 'HIGH' | 'HIGH_MEDIUM' | 'ALL' | 'CUSTOM';

const RANK_BANDS: Array<{ min: number; rank: RankLetter; title: string; verdict: string }> = [
  {
    min: 54,
    rank: 'S',
    title: 'Paper-Mastery Lock',
    verdict:
      'Covers every high-yield repeat plus medium/wildcard buffers across all 5 units — ready to target 54–58/60.',
  },
  {
    min: 46,
    rank: 'A',
    title: 'Distinction Territory',
    verdict:
      'Locks down the 24 HIGH-tier core topics across all units; strong shot at 46–53/60 if pattern holds.',
  },
  {
    min: 38,
    rank: 'B',
    title: 'Safe First-Class Zone',
    verdict:
      'Solid grasp of multiple units; adding remaining HIGH SAQs/LAQs pushes this cleanly into Rank A/S.',
  },
  {
    min: 30,
    rank: 'C',
    title: 'Mid-Band Pass Zone',
    verdict:
      'Clears passing threshold comfortably, though unexpected unit splits in Part B could trim choice.',
  },
  {
    min: 24,
    rank: 'D',
    title: 'Borderline Pass Zone',
    verdict:
      'Near the 40% SEE pass mark (24/60). Prioritize Unit I–V HIGH LAQs to build safety margin.',
  },
  {
    min: 0,
    rank: 'E',
    title: 'High Risk / Incomplete',
    verdict:
      'Insufficient unit coverage for a 60-mark SEE paper. Select at least HIGH topics across 4–5 units.',
  },
];

export function getTopicIdsForPreset(preset: Exclude<StudyPreset, 'CUSTOM'>): Set<string> {
  const allowed: Set<Tier> =
    preset === 'HIGH'
      ? new Set(['HIGH'])
      : preset === 'HIGH_MEDIUM'
        ? new Set(['HIGH', 'MEDIUM'])
        : new Set(['HIGH', 'MEDIUM', 'LOW']);

  return new Set(befaTopics.filter((t) => allowed.has(t.tier)).map((t) => t.topicId));
}

export function getRankForMarks(marks: number): {
  rank: RankLetter;
  title: string;
  verdict: string;
} {
  for (const band of RANK_BANDS) {
    if (marks >= band.min) {
      return { rank: band.rank, title: band.title, verdict: band.verdict };
    }
  }
  const last = RANK_BANDS[RANK_BANDS.length - 1];
  return { rank: last.rank, title: last.title, verdict: last.verdict };
}

/**
 * Computes marks out of 60 directly from BEFA_analysis.json:
 * - Backtests the selected topics against all 6 real LR21 papers (P1..P6)
 *   using the official 60M Lords SEE rule: 6x2M SAQs (12M) + best 4 of 6 LAQs (48M).
 * - Derives a conservative LR24 confirmed estimate factoring in unstudied syllabus marks
 *   and the honest limit that Dec 2026 is the first LR24 V-sem SEE.
 */
export function computeBefaEstimator(selectedTopicIds: Set<string>): EstimatorSummary {
  const totalTopicCount = befaTopics.length;
  const totalMarkWeight = befaTopics.reduce((acc, t) => acc + t.marks, 0);

  let selectedTopicCount = 0;
  let selectedMarkWeight = 0;

  const unitCoverage = {} as Record<UnitName, { selected: number; total: number; pct: number }>;
  for (const unit of UNITS) {
    unitCoverage[unit] = { selected: 0, total: 0, pct: 0 };
  }

  for (const topic of befaTopics) {
    unitCoverage[topic.unit].total += 1;
    if (selectedTopicIds.has(topic.topicId)) {
      selectedTopicCount += 1;
      selectedMarkWeight += topic.marks;
      unitCoverage[topic.unit].selected += 1;
    }
  }

  for (const unit of UNITS) {
    const u = unitCoverage[unit];
    u.pct = u.total > 0 ? Math.round((u.selected / u.total) * 100) : 0;
  }

  // Backtest against each of the 6 real LR21 papers
  const paperResults: PaperBacktestResult[] = befaPapers.map((paper) => {
    const paperQs = befaRawQuestions.filter((q) => q.paper === paper.id);
    let saqMatched = 0;
    const laqByBase = new Map<string, number>();

    for (const q of paperQs) {
      const citation = `${paper.id}-Q${q.qno}`;
      const mappedTopicId = getTopicIdForCitation(citation);
      const isCovered = mappedTopicId ? selectedTopicIds.has(mappedTopicId) : false;

      if (q.marks === 2) {
        if (isCovered) saqMatched += 2;
      } else {
        const baseNo = q.qno.charAt(0);
        const prev = laqByBase.get(baseNo) ?? 0;
        laqByBase.set(baseNo, prev + (isCovered ? q.marks : 0));
      }
    }

    // Lords SEE Part B: best 4 out of 6 LAQs (4 x 12 = 48M)
    const best4Laq = Array.from(laqByBase.values())
      .sort((a, b) => b - a)
      .slice(0, 4)
      .reduce((acc, val) => acc + val, 0);

    return {
      paperId: paper.id,
      year: paper.year,
      sem: paper.sem,
      exam: paper.exam,
      category: paper.category,
      saqMatched,
      laqMatched: best4Laq,
      totalMatched: saqMatched + best4Laq,
    };
  });

  const totals = paperResults.map((r) => r.totalMatched);
  const minBacktest = totals.length ? Math.min(...totals) : 0;
  const maxBacktest = totals.length ? Math.max(...totals) : 0;
  const avgBacktest = totals.length
    ? Math.round((totals.reduce((a, b) => a + b, 0) / totals.length) * 10) / 10
    : 0;
  const saqAvgBacktest = paperResults.length
    ? Math.round(
        (paperResults.reduce((a, b) => a + b.saqMatched, 0) / paperResults.length) * 10
      ) / 10
    : 0;
  const laqAvgBacktest = paperResults.length
    ? Math.round(
        (paperResults.reduce((a, b) => a + b.laqMatched, 0) / paperResults.length) * 10
      ) / 10
    : 0;

  // Conservative LR24 Confirmed Estimate (never guarantees 60/60 due to honest_limits)
  const markShare = totalMarkWeight > 0 ? selectedMarkWeight / totalMarkWeight : 0;
  const rawConfirmed = Math.round(avgBacktest * (0.72 + 0.25 * markShare));
  const confirmedMarks = selectedTopicCount === 0 ? 0 : Math.min(58, rawConfirmed);

  const rankInfo = getRankForMarks(confirmedMarks);

  return {
    selectedTopicCount,
    totalTopicCount,
    selectedMarkWeight,
    totalMarkWeight,
    confirmedMarks,
    rank: rankInfo.rank,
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

export interface UnitRankProjection {
  unit: UnitName;
  unitTopicsCount: number;
  highTopicsCount: number;
  unitStandaloneMarks: number;
  unitStandaloneRank: RankLetter;
  unitWithCoreHighMarks: number;
  unitWithCoreHighRank: RankLetter;
  avgUnitPaperContribution: number;
  note: string;
}

/**
 * Computes honest mark + Rank (S..E) projection when a student opens a specific Unit,
 * derived strictly from BEFA_analysis.json backtesting across all 6 LR21 papers.
 */
export function computeBefaUnitProjection(unit: UnitName): UnitRankProjection {
  const unitTopics = befaTopics.filter((t) => t.unit === unit);
  const unitIds = new Set(unitTopics.map((t) => t.topicId));
  const unitSummary = computeBefaEstimator(unitIds);

  const highPlusUnitIds = new Set(unitIds);
  for (const t of befaTopics) {
    if (t.tier === 'HIGH') highPlusUnitIds.add(t.topicId);
  }
  const combinedSummary = computeBefaEstimator(highPlusUnitIds);

  return {
    unit,
    unitTopicsCount: unitTopics.length,
    highTopicsCount: unitTopics.filter((t) => t.tier === 'HIGH').length,
    unitStandaloneMarks: unitSummary.confirmedMarks,
    unitStandaloneRank: unitSummary.rank,
    unitWithCoreHighMarks: combinedSummary.confirmedMarks,
    unitWithCoreHighRank: combinedSummary.rank,
    avgUnitPaperContribution: unitSummary.avgBacktest,
    note: `Studying ${unit} alone covers ~${unitSummary.avgBacktest}/60 avg across LR21 papers (${unitSummary.confirmedMarks}/60 conservative → Rank ${unitSummary.rank}). Pairing ${unit} with all HIGH anchors across Units I–V projects ${combinedSummary.confirmedMarks}/60 → Rank ${combinedSummary.rank}.`,
  };
}
