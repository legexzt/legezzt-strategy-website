import type { YearBreakdown } from '../types/befa';

/**
 * Counts unique archived past papers matched in a topic's breakdown.
 */
export function countDistinctPapers(yearBreakdown: YearBreakdown[]): number {
  const ids = new Set<string>();
  for (const row of yearBreakdown) {
    for (const hit of row.hits) {
      ids.add(hit.paperId);
    }
  }
  return ids.size;
}

/**
 * Builds an honest, strictly sourced appearance label without speculative guarantees.
 */
export function formatAppearanceSummary(
  yearBreakdown: YearBreakdown[],
  archivedPaperTotal: number,
  fallbackCitationsCount = 0
): string {
  const distinct = countDistinctPapers(yearBreakdown);
  if (distinct > 0) {
    const plural = distinct === 1 ? 'paper' : 'papers';
    if (archivedPaperTotal > 0) {
      return `Appeared in ${distinct} of ${archivedPaperTotal} archived papers`;
    }
    return `Appeared in ${distinct} archived ${plural}`;
  }
  if (fallbackCitationsCount > 0) {
    return `${fallbackCitationsCount} past-paper reference${fallbackCitationsCount === 1 ? '' : 's'}`;
  }
  return 'Bank / practice item · no archived paper match';
}
