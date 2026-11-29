import type { QuestionKind, RankLetter, Tier, UnitName, YearBreakdown } from '../types/befa';
import { countDistinctPapers } from './citationFormat';
import type {
  AnswerDifficulty,
  AnswerLength,
  MlEvent,
  MlStudentState,
  OwnerConfig,
  SubjectCode,
  ThemeName,
  TopicStrategicAnalysis,
} from '../types/app';

export interface AnalyzableQuestionItem {
  subject?: SubjectCode;
  topicId: string;
  kind: QuestionKind;
  unit: UnitName;
  marks: number;
  co: string;
  btl: string;
  tier: Tier;
  inImp: boolean;
  inModelPaper: boolean;
  citations: string[];
  yearBreakdown: YearBreakdown[];
  repeatCount: number;
  predictionPct: number | null;
}

const STUDENT_KEY = 'legezt.ml.student.v1';
const THEME_KEY = 'legezt.ui.theme.v1';
const REDUCED_MOTION_KEY = 'legezt.ui.reducedMotion.v1';
const OWNER_PUBLISHED_KEY = 'legezt.owner.published.v1';

export const DEFAULT_OWNER_CONFIG: OwnerConfig = {
  defaultTheme: 'graphite',
  accentColor: '#1f5e42',
  rearLightStrength: 42,
  motionIntensity: 85,
  customHeroZUrl: null,
  customBefaCoverUrl: null,
  effects: {
    tiltEnabled: true,
    reflectionEnabled: true,
    tickerEnabled: true,
    paperLinesEnabled: true,
  },
};

export const INITIAL_ML_STUDENT: MlStudentState = {
  studentName: '',
  targetGrade: 'A',
  preferredDifficulty: 'medium',
  preferredLength: 'medium',
  revisedTopicIds: [],
  bookmarkedTopicIds: [],
  topicOpenCounts: {},
  answerViewCounts: {},
  completedSessions: 0,
  visitCount: 0,
  lastActiveUnit: 'Unit II',
  events: [],
};

export function loadOwnerPublishedConfig(): OwnerConfig {
  try {
    const raw = localStorage.getItem(OWNER_PUBLISHED_KEY);
    if (!raw) return DEFAULT_OWNER_CONFIG;
    const parsed = JSON.parse(raw) as Partial<OwnerConfig>;
    return {
      ...DEFAULT_OWNER_CONFIG,
      ...parsed,
      effects: {
        ...DEFAULT_OWNER_CONFIG.effects,
        ...(parsed.effects ?? {}),
      },
    };
  } catch {
    return DEFAULT_OWNER_CONFIG;
  }
}

export function saveOwnerPublishedConfig(cfg: OwnerConfig): void {
  try {
    localStorage.setItem(OWNER_PUBLISHED_KEY, JSON.stringify(cfg));
  } catch {
    // Ignore storage quota issues cleanly
  }
}

export function loadStudentTheme(ownerDefault: ThemeName): ThemeName {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    if (raw === 'graphite' || raw === 'paper' || raw === 'midnight') {
      return raw;
    }
    return ownerDefault;
  } catch {
    return ownerDefault;
  }
}

export function saveStudentTheme(theme: ThemeName): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}

export function hasExplicitReducedMotionPreference(): boolean {
  try {
    const raw = localStorage.getItem(REDUCED_MOTION_KEY);
    return raw === 'true' || raw === 'false';
  } catch {
    return false;
  }
}

export function loadReducedMotionPreference(): boolean {
  try {
    const raw = localStorage.getItem(REDUCED_MOTION_KEY);
    if (raw === 'true') return true;
    if (raw === 'false') return false;
    return typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export function saveReducedMotionPreference(val: boolean): void {
  try {
    localStorage.setItem(REDUCED_MOTION_KEY, String(val));
  } catch {
    // ignore
  }
}

export function clearReducedMotionPreference(): boolean {
  try {
    localStorage.removeItem(REDUCED_MOTION_KEY);
  } catch {
    // ignore
  }
  return typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function loadMlStudentState(): MlStudentState {
  try {
    const raw = localStorage.getItem(STUDENT_KEY);
    if (!raw) return INITIAL_ML_STUDENT;
    const parsed = JSON.parse(raw) as Partial<MlStudentState>;
    return {
      ...INITIAL_ML_STUDENT,
      ...parsed,
      revisedTopicIds: Array.isArray(parsed.revisedTopicIds) ? parsed.revisedTopicIds : [],
      bookmarkedTopicIds: Array.isArray(parsed.bookmarkedTopicIds) ? parsed.bookmarkedTopicIds : [],
      topicOpenCounts: parsed.topicOpenCounts ?? {},
      answerViewCounts: parsed.answerViewCounts ?? {},
      events: Array.isArray(parsed.events) ? parsed.events.slice(-120) : [],
    };
  } catch {
    return INITIAL_ML_STUDENT;
  }
}

export function saveMlStudentState(state: MlStudentState): void {
  try {
    localStorage.setItem(
      STUDENT_KEY,
      JSON.stringify({
        ...state,
        events: state.events.slice(-120),
      })
    );
  } catch {
    // ignore
  }
}

export function appendMlEvent(
  state: MlStudentState,
  event: Omit<MlEvent, 'ts'>
): MlStudentState {
  const fullEvent: MlEvent = { ...event, ts: Date.now() };
  return {
    ...state,
    events: [...state.events.slice(-119), fullEvent],
  };
}

export function updatePreferredModes(
  state: MlStudentState,
  difficulty: AnswerDifficulty,
  length: AnswerLength,
  subject: SubjectCode
): MlStudentState {
  return appendMlEvent(
    {
      ...state,
      preferredDifficulty: difficulty,
      preferredLength: length,
    },
    {
      type: 'mode_change',
      subject,
      detail: `${difficulty}/${length}`,
    }
  );
}

export function updateTargetGrade(state: MlStudentState, grade: RankLetter): MlStudentState {
  return { ...state, targetGrade: grade };
}

export function updateLastUnit(state: MlStudentState, unit: UnitName): MlStudentState {
  return { ...state, lastActiveUnit: unit };
}

/**
 * Generates an honest, strictly evidence-grounded analysis for any subject question.
 * Never fabricates years, repeat counts, or paper statistics outside extracted sources.
 */
export function buildTopicAnalysis(
  item: AnalyzableQuestionItem,
  mlState: MlStudentState
): TopicStrategicAnalysis {
  const subjectLabel = item.subject;
  const activeYears = item.yearBreakdown.filter((y) => y.totalCount > 0);
  const yearList = activeYears.map((y) => String(y.year)).join(', ');
  const mainHits = item.yearBreakdown.reduce((acc, y) => acc + y.mainCount, 0);
  const backlogHits = item.yearBreakdown.reduce((acc, y) => acc + y.backlogCount, 0);
  const combinedHits = item.yearBreakdown.reduce((acc, y) => acc + y.bothCount, 0);
  const distinctPapers = countDistinctPapers(item.yearBreakdown);

  const signalParts: string[] = [];
  if (activeYears.length > 0) {
    signalParts.push(`appeared across ${activeYears.length} exam year(s) (${yearList})`);
  } else {
    signalParts.push('listed in Question Banks / Model Papers with no archived paper match');
  }
  if (item.inImp) signalParts.push('flagged in faculty Question Banks');
  if (item.inModelPaper) signalParts.push('included in Model Papers');

  const priorityNote =
    item.predictionPct !== null
      ? `historical frequency score ${item.predictionPct}/100 (${distinctPapers} archived paper${distinctPapers === 1 ? '' : 's'})`
      : 'no archived paper match recorded';

  const whyItMatters =
    `${item.tier} priority (${priorityNote}): ${signalParts.join(', ')}. ` +
    `Based strictly on extracted past papers and question banks; not an exam guarantee.`;

  let repeatPattern = '';
  if (item.citations.length === 0) {
    repeatPattern = `No match in archived past papers — sourced from ${subjectLabel} Question Banks or Model Papers.`;
  } else {
    const splitParts: string[] = [];
    if (mainHits > 0) splitParts.push(`${mainHits} Main/Regular`);
    if (backlogHits > 0) splitParts.push(`${backlogHits} Backlog`);
    if (combinedHits > 0) splitParts.push(`${combinedHits} Main & Backlog`);
    const breakdown = splitParts.length > 0 ? ` [${splitParts.join(' · ')}]` : '';
    repeatPattern = `${distinctPapers} archived paper(s) (${item.repeatCount} total hit${item.repeatCount === 1 ? '' : 's'} across ${activeYears.length} year(s))${breakdown}: ${item.citations.join(', ')}.`;
  }

  const paperWeightInsight =
    item.kind === 'SAQ'
      ? `2-mark Part A item (${item.co}, ${item.btl}). Part A contains compulsory short-answer questions — concise, exact definitions help cover full 2 marks.`
      : `${item.marks}-mark Part B essay (${item.co}, ${item.btl}). Part B offers unit-level choices, so solid mastery of one core topic in ${item.unit} prepares an essay option.`;

  const opens = mlState.topicOpenCounts[item.topicId] ?? 0;
  const views = mlState.answerViewCounts[item.topicId] ?? 0;
  const isRevised = mlState.revisedTopicIds.includes(item.topicId);
  const studyConfidenceNote = isRevised
    ? `Marked revised in your browser profile (${views} answer view(s), ${opens} detail inspection(s)). Revisit once before exam day.`
    : views > 0
      ? `Opened ${views} time(s). Mark as revised once you can recall the key points cleanly without notes.`
      : 'Not opened yet in this session. Inspect past-paper appearances and review in your chosen format.';

  return {
    whyItMatters,
    repeatPattern,
    paperWeightInsight,
    studyConfidenceNote,
  };
}
