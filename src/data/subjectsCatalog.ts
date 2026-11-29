import aiJson from '@data/AI_analysis.json';
import bdsJson from '@data/BDS_analysis.json';
import befaJson from '@data/BEFA_analysis.json';
import cnJson from '@data/CN_analysis.json';
import osJson from '@data/OS_analysis.json';
import summaryJson from '@data/summary.json';
import type { Tier, UnitName } from '../types/befa';
import type {
  BlockedPaperNote,
  SubjectCatalogEntry,
  SubjectCode,
  SubjectTopPrediction,
  SubjectUnitSummary,
} from '../types/app';
import { UNIT_META, UNITS } from './befaData';
import { getQuestionsForSubject } from './subjectBankRegistry';

const SUBJECT_UNIT_TITLES: Record<SubjectCode, Record<UnitName, string>> = {
  BEFA: {
    'Unit I': UNIT_META['Unit I'].subtitle,
    'Unit II': UNIT_META['Unit II'].subtitle,
    'Unit III': UNIT_META['Unit III'].subtitle,
    'Unit IV': UNIT_META['Unit IV'].subtitle,
    'Unit V': UNIT_META['Unit V'].subtitle,
  },
  OS: {
    'Unit I': 'Operating System Overview, Structures & Process Concepts',
    'Unit II': 'CPU Scheduling, Process Synchronization & Deadlocks',
    'Unit III': 'Memory Management, Paging, Segmentation & Virtual Memory',
    'Unit IV': 'File Systems, Directory Structures & Disk Scheduling',
    'Unit V': 'I/O Systems, Protection, Security & Case Studies',
  },
  AI: {
    'Unit I': 'Intelligent Agents, Problem Solving & State-Space Search',
    'Unit II': 'Heuristic Search (A*), Adversarial Games & Alpha-Beta Pruning',
    'Unit III': 'Propositional & First-Order Logic, Inference & Resolution',
    'Unit IV': 'Knowledge Representation, Planning & Probabilistic Reasoning',
    'Unit V': 'Machine Learning Basics, Expert Systems & NLP',
  },
  BDS: {
    'Unit I': 'Data Science Foundations, Structured vs Unstructured Data',
    'Unit II': 'Data Frames, Pandas Manipulation & Exploratory Summary',
    'Unit III': 'Databases, Data Warehousing, OLTP vs OLAP & Preprocessing',
    'Unit IV': 'Similarity Measures, Clustering, Classification & Mining',
    'Unit V': 'Data Visualization, Model Evaluation & Big Data Applications',
  },
  CN: {
    'Unit I': 'Introduction to Computer Networks, OSI & TCP/IP Models',
    'Unit II': 'Data Link Layer, Error Detection, Framing & CSMA/CD',
    'Unit III': 'Network Layer, IP Addressing, Subnetting & Routing Algorithms',
    'Unit IV': 'Transport Layer Services, TCP, UDP & Congestion Control',
    'Unit V': 'Application Layer Protocols (DNS, HTTP, SMTP, FTP) & Security',
  },
};

function normalizeUnit(raw: string | null | undefined): UnitName {
  if (!raw) return 'Unit I';
  const trimmed = raw.trim();
  if (trimmed === 'Unit 1' || trimmed === 'Unit I') return 'Unit I';
  if (trimmed === 'Unit 2' || trimmed === 'Unit II') return 'Unit II';
  if (trimmed === 'Unit 3' || trimmed === 'Unit III') return 'Unit III';
  if (trimmed === 'Unit 4' || trimmed === 'Unit IV') return 'Unit IV';
  if (trimmed === 'Unit 5' || trimmed === 'Unit V') return 'Unit V';
  return 'Unit I';
}

interface RawTopicStub {
  unit?: string | null;
  tier?: string;
}

interface RawSubjectJson {
  subject: string;
  subject_full: string;
  exam: string;
  honest_limits?: string[];
  imp_sources?: string[] | Record<string, string>;
  blocked?: unknown[];
  topics: RawTopicStub[];
  tier_counts: Record<string, number>;
  new_count: number;
}

function normalizeImpSources(src: RawSubjectJson['imp_sources']): string[] {
  if (!src) return [];
  if (Array.isArray(src)) return src;
  return Object.values(src).filter((v): v is string => typeof v === 'string');
}

function buildUnitSummaries(code: SubjectCode, topics: RawTopicStub[]): SubjectUnitSummary[] {
  const counts = new Map<UnitName, { total: number; high: number }>();
  for (const u of UNITS) counts.set(u, { total: 0, high: 0 });
  for (const t of topics) {
    const u = normalizeUnit(t.unit);
    const cur = counts.get(u)!;
    cur.total += 1;
    if (t.tier === 'HIGH') cur.high += 1;
  }
  return UNITS.map((u) => ({
    unit: u,
    title: SUBJECT_UNIT_TITLES[code][u],
    topicCount: counts.get(u)?.total ?? 0,
    highCount: counts.get(u)?.high ?? 0,
  }));
}

function buildCatalogEntry(
  code: SubjectCode,
  raw: RawSubjectJson,
  summaryEntry: {
    papers_used: number;
    questions_extracted: number;
    topics: number;
    tier_counts: Record<string, number>;
    new_count: number;
    top5_high: Array<{
      topic: string;
      unit: string;
      question: string;
      marks: number | null;
      co: string;
      btl: string;
      tier: string;
      evidence: string;
    }>;
  },
  isFullyBuilt: boolean
): SubjectCatalogEntry {
  const [examDate, examTime] = raw.exam.split(',').map((s) => s.trim());
  const unitSummaries = buildUnitSummaries(code, raw.topics);
  const activeUnitCount = unitSummaries.filter((u) => u.topicCount > 0).length;
  const bankQuestions = getQuestionsForSubject(code);
  const revisionGroupCount =
    new Set(bankQuestions.map((q) => q.topicId)).size || summaryEntry.topics;
  const saqCount = bankQuestions.filter((q) => q.kind === 'SAQ').length;
  const laqCount = bankQuestions.length - saqCount;
  const blockedPapers: BlockedPaperNote[] = Array.isArray(raw.blocked)
    ? raw.blocked.map((b) => {
        const obj = b as Record<string, unknown>;
        return {
          file: String(obj.file ?? 'Archived PDF'),
          reason: String(obj.reason ?? 'Scanned image-only PDF without extractable text.'),
          exam: obj.exam ? String(obj.exam) : undefined,
        };
      })
    : [];

  return {
    code,
    name: raw.subject_full,
    shortTag: code,
    examDate: examDate || raw.exam,
    examTime: examTime || '10:00 AM–1:00 PM',
    isFullyBuilt,
    papersUsed: summaryEntry.papers_used,
    questionsExtracted: summaryEntry.questions_extracted,
    topicCount: summaryEntry.topics,
    revisionGroupCount,
    bankQuestionCount: bankQuestions.length,
    saqCount,
    laqCount,
    unitCount: activeUnitCount || 5,
    tierCounts: {
      HIGH: (summaryEntry.tier_counts.HIGH ?? 0) as number,
      MEDIUM: (summaryEntry.tier_counts.MEDIUM ?? 0) as number,
      LOW: (summaryEntry.tier_counts.LOW ?? 0) as number,
    },
    newCount: summaryEntry.new_count,
    honestLimits: raw.honest_limits ?? [],
    impSources: normalizeImpSources(raw.imp_sources),
    blockedCount: blockedPapers.length,
    blockedPapers,
    units: unitSummaries,
    top5High: (summaryEntry.top5_high ?? []).map(
      (item): SubjectTopPrediction => ({
        topic: item.topic,
        unit: normalizeUnit(item.unit),
        question: item.question,
        marks: item.marks,
        co: item.co,
        btl: item.btl,
        tier: (item.tier as Tier) || 'HIGH',
        evidence: item.evidence,
      })
    ),
  };
}

export const SUBJECTS_CATALOG: SubjectCatalogEntry[] = [
  buildCatalogEntry('BEFA', befaJson as RawSubjectJson, summaryJson.subjects.BEFA, true),
  buildCatalogEntry('OS', osJson as RawSubjectJson, summaryJson.subjects.OS, true),
  buildCatalogEntry('AI', aiJson as RawSubjectJson, summaryJson.subjects.AI, true),
  buildCatalogEntry('BDS', bdsJson as RawSubjectJson, summaryJson.subjects.BDS, true),
  buildCatalogEntry('CN', cnJson as RawSubjectJson, summaryJson.subjects.CN, true),
];

export const SUBJECT_BY_CODE = new Map<SubjectCode, SubjectCatalogEntry>(
  SUBJECTS_CATALOG.map((s) => [s.code, s])
);
