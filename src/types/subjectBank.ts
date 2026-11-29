import type { AnswerSpec, QuestionKind, Tier, UnitName, YearBreakdown } from './befa';
import type { SubjectCode } from './app';

export type QuestionBucket = 'HIGH' | 'RANDOM';

export interface UnifiedQuestionItem {
  id: string;
  subject: SubjectCode;
  topicId: string;
  kind: QuestionKind;
  topicName: string;
  unit: UnitName;
  question: string;
  marks: number;
  co: string;
  btl: string;
  tier: Tier;
  isNew: boolean;
  inImp: boolean;
  inModelPaper: boolean;
  evidence: string;
  years: number[];
  citations: string[];
  yearBreakdown: YearBreakdown[];
  repeatCount: number;
  predictionPct: number | null;
  hasRepeatEvidence: boolean;
  verdictLabel: string;
  bucket: QuestionBucket;
  sources: string[];
  matchedTopic: string | null;
  numericTable?: string[][];
}

export interface SubjectUnitProjection {
  unit: UnitName;
  unitTopicsCount: number;
  highTopicsCount: number;
  avgUnitPaperMarks: number;
  minUnitPaperMarks: number;
  maxUnitPaperMarks: number;
  paperCount: number;
  note: string;
}

export interface SubjectAnswerProvider {
  resolveAnswer: (item: UnifiedQuestionItem) => AnswerSpec;
}
