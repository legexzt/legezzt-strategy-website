export type UnitName = 'Unit I' | 'Unit II' | 'Unit III' | 'Unit IV' | 'Unit V';

export type Tier = 'HIGH' | 'MEDIUM' | 'LOW';

export type PaperCategory = 'Main' | 'Backlog' | 'Main & Backlog';

export type QuestionKind = 'SAQ' | 'LAQ';

export type RankLetter = 'S' | 'A' | 'B' | 'C' | 'D' | 'E';

export interface PaperMeta {
  id: string;
  year: 2023 | 2024 | 2025;
  exam: string;
  date: string;
  sem: string;
  dept: string;
  course_code: string;
  max_marks: number | null;
  file: string;
  question_count: number;
  category: PaperCategory;
}

export interface RawQuestion {
  paper: string;
  qno: string;
  text: string;
  marks: number;
  co: string;
  btl: string;
  unit: string | null;
}

export interface TopicEntry {
  topic: string;
  unit: UnitName;
  question: string;
  marks: 2 | 6 | 12;
  co: string;
  btl: string;
  years: number[];
  papers: string[];
  supporting_papers: string[];
  in_imp: boolean;
  in_model_paper: boolean;
  tier: Tier;
  is_new: boolean;
  evidence: string;
}

export interface TopicRecord extends TopicEntry {
  topicId: string;
}

export interface PaperHit {
  paperId: string;
  qno: string;
  citation: string;
  year: 2023 | 2024 | 2025;
  exam: string;
  sem: string;
  date: string;
  marks: number;
  category: PaperCategory;
}

export interface YearBreakdown {
  year: 2023 | 2024 | 2025;
  mainCount: number;
  backlogCount: number;
  bothCount: number;
  totalCount: number;
  hits: PaperHit[];
}

export interface BefaQuestionItem {
  id: string;
  topicId: string;
  kind: QuestionKind;
  topicName: string;
  unit: UnitName;
  question: string;
  marks: 2 | 6 | 12;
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
  predictionPct: number;
}

export interface AnswerTable {
  headers: string[];
  rows: string[][];
}

export interface AnswerSection {
  heading: string;
  paragraph?: string;
  points?: string[];
  table?: AnswerTable;
  formulaIds?: string[];
  diagramId?: string;
  highlightBox?: string;
}

export interface AnswerSpec {
  summary: string;
  verifiedLabel?: string;
  sections: AnswerSection[];
  examTip: string;
}

export interface FormulaAsset {
  id: string;
  unit: UnitName;
  title: string;
  plainNote: string;
  src: string;
}

export interface DiagramAsset {
  id: string;
  unit: UnitName;
  title: string;
  caption: string;
}

export interface PaperBacktestResult {
  paperId: string;
  year: number;
  sem: string;
  exam: string;
  category: PaperCategory;
  saqMatched: number;
  laqMatched: number;
  totalMatched: number;
}

export interface EstimatorSummary {
  selectedTopicCount: number;
  totalTopicCount: number;
  selectedMarkWeight: number;
  totalMarkWeight: number;
  coverageBandLabel: string;
  coverageNote: string;
  minBacktest: number;
  avgBacktest: number;
  maxBacktest: number;
  saqAvgBacktest: number;
  laqAvgBacktest: number;
  paperCount: number;
  calculationNote: string;
  unitCoverage: Record<UnitName, { selected: number; total: number; pct: number }>;
  paperResults: PaperBacktestResult[];
}
