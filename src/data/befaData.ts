import befaJson from '@data/BEFA_analysis.json';
import summaryJson from '@data/summary.json';
import type {
  BefaQuestionItem,
  PaperCategory,
  PaperHit,
  PaperMeta,
  RawQuestion,
  TopicEntry,
  TopicRecord,
  UnitName,
  YearBreakdown,
} from '../types/befa';

export const UNITS: UnitName[] = ['Unit I', 'Unit II', 'Unit III', 'Unit IV', 'Unit V'];

export const UNIT_META: Record<UnitName, { co: string; subtitle: string }> = {
  'Unit I': {
    co: 'CO1',
    subtitle: 'Business Entities, Business Cycle, Economics, Inflation & Capital Sources',
  },
  'Unit II': {
    co: 'CO2',
    subtitle: 'Demand, Law of Demand, Elasticity, Demand Forecasting & Supply',
  },
  'Unit III': {
    co: 'CO3',
    subtitle: 'Production, Factors, Costs, Break-Even Analysis, Markets & Pricing',
  },
  'Unit IV': {
    co: 'CO4',
    subtitle: 'Accounting Concepts, Double Entry, Journal, Ledger, Trial Balance & Final Accounts',
  },
  'Unit V': {
    co: 'CO5',
    subtitle: 'Financial Analysis, Liquidity, Profitability, Solvency, Turnover & Cash Flow',
  },
};

function classifyPaperCategory(exam: string): PaperCategory {
  if (exam.includes('Main & Backlog')) return 'Main & Backlog';
  if (exam.includes('Backlog')) return 'Backlog';
  return 'Main';
}

function slugifyTopic(unit: string, topic: string): string {
  const unitTag = unit.toLowerCase().replace(/\s+/g, '');
  const slug = topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 46);
  return `${unitTag}-${slug}`;
}

export const befaMeta = {
  subject: befaJson.subject,
  subjectFull: befaJson.subject_full,
  exam: befaJson.exam,
  method: befaJson.method,
  honestLimits: befaJson.honest_limits as string[],
  blocked: befaJson.blocked,
  impSources: befaJson.imp_sources as string[],
  notes: befaJson.notes,
  tierCounts: befaJson.tier_counts as Record<'HIGH' | 'MEDIUM' | 'LOW', number>,
  newCount: befaJson.new_count,
  questionsExtracted: summaryJson.subjects.BEFA.questions_extracted,
  papersUsed: summaryJson.subjects.BEFA.papers_used,
  top5High: summaryJson.subjects.BEFA.top5_high,
};

export const befaPapers: PaperMeta[] = (befaJson.papers as Array<Omit<PaperMeta, 'category'>>).map(
  (paper) => ({
    ...paper,
    year: paper.year as 2023 | 2024 | 2025,
    category: classifyPaperCategory(paper.exam),
  })
);

const paperMap = new Map<string, PaperMeta>(befaPapers.map((p) => [p.id, p]));

export const befaRawQuestions: RawQuestion[] = befaJson.questions as RawQuestion[];
const rawQuestionMap = new Map<string, RawQuestion>(
  befaRawQuestions.map((q) => [`${q.paper}-Q${q.qno}`, q])
);

export const befaTopics: TopicRecord[] = (befaJson.topics as TopicEntry[]).map((topic) => ({
  ...topic,
  topicId: slugifyTopic(topic.unit, topic.topic),
}));

// Extra raw 2M questions in BEFA_analysis.json not explicitly listed in topics[].papers
const EXTRA_SAQ_TOPIC_LINKS: Record<string, string> = {
  'P2-Q1d': 'Unit IV: Accounting Concepts and Conventions',
  'P4-Q1d': 'Unit IV: Double Entry System of Accounting',
};

export function getTopicIdForCitation(citation: string): string | null {
  for (const t of befaTopics) {
    if (t.papers.includes(citation)) {
      return t.topicId;
    }
  }
  const extra = EXTRA_SAQ_TOPIC_LINKS[citation];
  if (extra) {
    const [unitPart, ...rest] = extra.split(': ');
    const topicLabel = rest.join(': ');
    const found = befaTopics.find((t) => t.unit === unitPart && t.topic === topicLabel);
    if (found) return found.topicId;
  }
  return null;
}

function buildYearBreakdown(citations: string[]): YearBreakdown[] {
  const years: Array<2023 | 2024 | 2025> = [2023, 2024, 2025];
  const hitsByYear = new Map<2023 | 2024 | 2025, PaperHit[]>([
    [2023, []],
    [2024, []],
    [2025, []],
  ]);

  const seenPaperPerYear = new Set<string>();
  for (const citation of citations) {
    const dashIdx = citation.indexOf('-Q');
    if (dashIdx === -1) continue;
    const paperId = citation.slice(0, dashIdx);
    const qno = citation.slice(dashIdx + 2);
    const paper = paperMap.get(paperId);
    const rawQ = rawQuestionMap.get(citation);
    if (!paper) continue;

    // Keep exact citation in hits (if same paper appeared twice in a topic, keep both)
    const hitKey = `${paper.year}-${citation}`;
    if (seenPaperPerYear.has(hitKey)) continue;
    seenPaperPerYear.add(hitKey);

    hitsByYear.get(paper.year)?.push({
      paperId,
      qno,
      citation,
      year: paper.year,
      exam: paper.exam,
      sem: paper.sem,
      date: paper.date,
      marks: rawQ?.marks ?? 2,
      category: paper.category,
    });
  }

  return years.map((year) => {
    const hits = hitsByYear.get(year) ?? [];
    let mainCount = 0;
    let backlogCount = 0;
    let bothCount = 0;
    for (const hit of hits) {
      if (hit.category === 'Main') mainCount += 1;
      else if (hit.category === 'Backlog') backlogCount += 1;
      else bothCount += 1;
    }
    return {
      year,
      mainCount,
      backlogCount,
      bothCount,
      totalCount: hits.length,
      hits,
    };
  });
}

/**
 * Deterministic prediction score strictly computed from BEFA_analysis.json attributes.
 * Never claims 100% because honest_limits states pattern-based prediction is not a guarantee.
 */
export function computePredictionPct(topic: TopicEntry): number {
  const yearBase =
    topic.years.length >= 3
      ? 52
      : topic.years.length === 2
        ? 38
        : topic.years.length === 1
          ? 22
          : 12;
  const repeatBonus = Math.min(topic.papers.length, 5) * 5;
  const impBonus = topic.in_imp ? 10 : 0;
  const modelBonus = topic.in_model_paper ? 10 : 0;
  return Math.min(95, yearBase + repeatBonus + impBonus + modelBonus);
}

function buildSaqPromptFromRaw(topic: TopicRecord, saqCitations: string[]): string {
  if (topic.marks === 2) {
    return topic.question;
  }
  const texts = saqCitations
    .map((c) => rawQuestionMap.get(c)?.text?.trim())
    .filter((txt): txt is string => Boolean(txt));
  const unique = Array.from(new Set(texts));
  if (unique.length === 0) return topic.question;
  if (unique.length === 1) return unique[0];
  return unique.join(' / ');
}

function buildQuestionItems(): { saqs: BefaQuestionItem[]; laqs: BefaQuestionItem[] } {
  const saqs: BefaQuestionItem[] = [];
  const laqs: BefaQuestionItem[] = [];

  for (const topic of befaTopics) {
    // Collect any raw 2M citations belonging to this topic
    const topicCitations = [...topic.papers];
    for (const [extraCitation, mappedLabel] of Object.entries(EXTRA_SAQ_TOPIC_LINKS)) {
      if (
        mappedLabel === `${topic.unit}: ${topic.topic}` &&
        !topicCitations.includes(extraCitation)
      ) {
        topicCitations.push(extraCitation);
      }
    }

    const saqCitations = topicCitations.filter((c) => rawQuestionMap.get(c)?.marks === 2);
    const yearBreakdown = buildYearBreakdown(topicCitations);
    const predictionPct = computePredictionPct(topic);

    // 1) LAQ item if topic primary marks > 2
    if (topic.marks > 2) {
      laqs.push({
        id: `laq-${topic.topicId}`,
        topicId: topic.topicId,
        kind: 'LAQ',
        topicName: topic.topic,
        unit: topic.unit,
        question: topic.question,
        marks: topic.marks,
        co: topic.co,
        btl: topic.btl,
        tier: topic.tier,
        isNew: topic.is_new,
        inImp: topic.in_imp,
        inModelPaper: topic.in_model_paper,
        evidence: topic.evidence,
        years: topic.years,
        citations: topicCitations,
        yearBreakdown,
        repeatCount: topicCitations.length,
        predictionPct,
      });
    }

    // 2) SAQ item if topic primary marks === 2 OR topic has extracted 2M paper question(s)
    if (topic.marks === 2 || saqCitations.length > 0) {
      saqs.push({
        id: `saq-${topic.topicId}`,
        topicId: topic.topicId,
        kind: 'SAQ',
        topicName: topic.topic,
        unit: topic.unit,
        question: buildSaqPromptFromRaw(topic, saqCitations),
        marks: 2,
        co: topic.co,
        btl: topic.btl === '—' ? 'BTL1' : topic.btl,
        tier: topic.tier,
        isNew: topic.is_new,
        inImp: topic.in_imp,
        inModelPaper: topic.in_model_paper,
        evidence: topic.evidence,
        years: topic.years,
        citations: saqCitations.length > 0 ? saqCitations : topicCitations,
        yearBreakdown,
        repeatCount: topicCitations.length,
        predictionPct,
      });
    }
  }

  return { saqs, laqs };
}

const built = buildQuestionItems();
export const befaSaqs: BefaQuestionItem[] = built.saqs;
export const befaLaqs: BefaQuestionItem[] = built.laqs;
export const allBefaQuestions: BefaQuestionItem[] = [...built.saqs, ...built.laqs];
