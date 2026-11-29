import type { RankLetter, Tier, UnitName } from './befa';

export type SubjectCode = 'BEFA' | 'OS' | 'AI' | 'BDS' | 'CN';

export type ThemeName = 'graphite' | 'paper' | 'midnight';

export type AnswerDifficulty = 'easy' | 'medium' | 'hard';
export type AnswerLength = 'short' | 'medium' | 'long';

export type ScreenId =
  | 'entrance'
  | 'subjects'
  | 'dashboard'
  | 'question-bank'
  | 'model-papers'
  | 'answer'
  | 'revision-desk'
  | 'reference-card'
  | 'study-planner'
  | 'my-preparation'
  | 'settings'
  | 'proof-library'
  | 'paper-reader';

export interface SubjectUnitSummary {
  unit: UnitName;
  title: string;
  topicCount: number;
  highCount: number;
}

export interface SubjectTopPrediction {
  topic: string;
  unit: UnitName;
  question: string;
  marks: number | null;
  co: string;
  btl: string;
  tier: Tier;
  evidence: string;
}

export interface BlockedPaperNote {
  file: string;
  reason: string;
  exam?: string;
}

export interface SubjectCatalogEntry {
  code: SubjectCode;
  name: string;
  shortTag: string;
  examDate: string;
  examTime: string;
  isFullyBuilt: boolean;
  papersUsed: number;
  questionsExtracted: number;
  topicCount: number;
  revisionGroupCount: number;
  bankQuestionCount: number;
  saqCount: number;
  laqCount: number;
  unitCount: number;
  tierCounts: Record<Tier, number>;
  newCount: number;
  honestLimits: string[];
  impSources: string[];
  blockedCount: number;
  blockedPapers: BlockedPaperNote[];
  units: SubjectUnitSummary[];
  top5High: SubjectTopPrediction[];
}

export interface OwnerEffectsConfig {
  tiltEnabled: boolean;
  reflectionEnabled: boolean;
  tickerEnabled: boolean;
  paperLinesEnabled: boolean;
}

export interface OwnerConfig {
  defaultTheme: ThemeName;
  accentColor: string;
  rearLightStrength: number; // 0..100
  motionIntensity: number; // 0..100
  customHeroZUrl: string | null;
  customBefaCoverUrl: string | null;
  effects: OwnerEffectsConfig;
}

export interface MlEvent {
  ts: number;
  type: 'visit' | 'topic_open' | 'answer_view' | 'mode_change' | 'mark_revised' | 'session_start';
  subject: SubjectCode;
  topicId?: string;
  detail?: string;
}

export interface MlStudentState {
  studentName: string;
  targetGrade: RankLetter;
  preferredDifficulty: AnswerDifficulty;
  preferredLength: AnswerLength;
  revisedTopicIds: string[];
  bookmarkedTopicIds: string[];
  topicOpenCounts: Record<string, number>;
  answerViewCounts: Record<string, number>;
  completedSessions: number;
  visitCount: number;
  lastActiveUnit: UnitName;
  events: MlEvent[];
}

export interface TopicStrategicAnalysis {
  whyItMatters: string;
  repeatPattern: string;
  paperWeightInsight: string;
  studyConfidenceNote: string;
}
