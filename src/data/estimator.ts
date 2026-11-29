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
  Tier,
  UnitName,
} from '../types/befa';
import type { SubjectUnitProjection } from '../types/subjectBank';

export type StudyPreset = 'HIGH' | 'HIGH_MEDIUM' | 'ALL' | 'CUSTOM';

export function getTopicIdsForPreset(preset: Exclude<StudyPreset, 'CUSTOM'>): Set<string> {
  const allowed: Set<Tier> =
    preset === 'HIGH'
      ? new Set(['HIGH'])
      : preset === 'HIGH_MEDIUM'
        ? new Set(['HIGH', 'MEDIUM'])
        : new Set(['HIGH', 'MEDIUM', 'LOW']);

  return new Set(befaTopics.filter((t) => allowed.has(t.tier)).map((t) => t.topicId));
}

export function getCoverageBand(
  selectedCount: number,
  totalCount: number,
  paperCount: number
): { label: string; note: string } {
  const ratio = totalCount > 0 ? selectedCount / totalCount : 0;
  if (selectedCount === 0) {
    return {
      label: 'No topics selected',
      note: `Select a topic preset above to inspect historical overlap across ${paperCount} archived papers.`,
    };
  }
  if (ratio >= 0.85) {
    return {
      label: 'Full archive selection',
      note: 'Covers all or nearly all cataloged syllabus topics. Past-paper overlap measures historical recurrence, not a future exam guarantee.',
    };
  }
  if (ratio >= 0.55) {
    return {
      label: 'High + core selection',
      note: 'Combines recurring multi-year topics with supporting medium-priority concepts from archived papers and faculty banks.',
    };
  }
  if (ratio >= 0.25) {
    return {
      label: 'Recurring core subset',
      note: 'Focuses on multi-year recurring topics (HIGH tier). Narrower coverage increases risk if Part B choices emphasize other topics.',
    };
  }
  return {
    label: 'Single-unit / narrow subset',
    note: 'A single unit or small subset covers only a portion of Part A and Part B options in archived papers.',
  };
}

/**
 * Computes transparent historical backtest ranges across the 6 archived LR21 BEFA papers
 * using the 60M SEE scoring ceiling: 6x2M SAQs (12M) + best 4 of 6 Part B unit blocks (48M).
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

  const band = getCoverageBand(selectedTopicCount, totalTopicCount, befaPapers.length);

  return {
    selectedTopicCount,
    totalTopicCount,
    selectedMarkWeight,
    totalMarkWeight,
    coverageBandLabel: band.label,
    coverageNote: band.note,
    minBacktest,
    avgBacktest,
    maxBacktest,
    saqAvgBacktest,
    laqAvgBacktest,
    paperCount: befaPapers.length,
    calculationNote:
      `Matches ${selectedTopicCount} selected syllabus topics against all ${befaPapers.length} archived LR21 BEFA papers (P1–P6). For each paper, Part A SAQs (up to 12M) and Part B essay blocks (capped at 48M per best-4-of-6 SEE rules) are summed, giving min–avg–max coverage.`,
    unitCoverage,
    paperResults,
  };
}

/**
 * Computes historical past-paper coverage summary for a single BEFA unit.
 */
export function computeBefaUnitProjection(unit: UnitName): SubjectUnitProjection {
  const unitTopics = befaTopics.filter((t) => t.unit === unit);
  const unitIds = new Set(unitTopics.map((t) => t.topicId));
  const unitSummary = computeBefaEstimator(unitIds);
  const highCount = unitTopics.filter((t) => t.tier === 'HIGH').length;

  return {
    unit,
    unitTopicsCount: unitTopics.length,
    highTopicsCount: highCount,
    avgUnitPaperMarks: unitSummary.avgBacktest,
    minUnitPaperMarks: unitSummary.minBacktest,
    maxUnitPaperMarks: unitSummary.maxBacktest,
    paperCount: unitSummary.paperCount,
    note: `${unit} includes ${unitTopics.length} syllabus topics (${highCount} HIGH priority). Across ${unitSummary.paperCount} archived LR21 BEFA papers, questions from this unit matched ${unitSummary.minBacktest}–${unitSummary.maxBacktest} marks per paper (avg ${unitSummary.avgBacktest}M).`,
  };
}
