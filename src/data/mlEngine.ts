import type { BefaQuestionItem, RankLetter, UnitName } from '../types/befa';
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
 * Generates an honest, strictly evidence-grounded analysis for a BEFA question.
 * Never fabricates years, repeat counts, or paper statistics outside BEFA_analysis.json.
 */
export function buildTopicAnalysis(
  item: BefaQuestionItem,
  mlState: MlStudentState
): TopicStrategicAnalysis {
  const activeYears = item.yearBreakdown.filter((y) => y.totalCount > 0);
  const yearList = activeYears.map((y) => String(y.year)).join(', ');
  const mainHits = item.yearBreakdown.reduce((acc, y) => acc + y.mainCount, 0);
  const backlogHits = item.yearBreakdown.reduce((acc, y) => acc + y.backlogCount, 0);
  const combinedHits = item.yearBreakdown.reduce((acc, y) => acc + y.bothCount, 0);

  const signalParts: string[] = [];
  if (activeYears.length > 0) {
    signalParts.push(`appeared in ${activeYears.length} exam year(s) (${yearList})`);
  } else {
    signalParts.push('appears in recent IMP / Model Paper banks without a 2023–2025 paper repeat');
  }
  if (item.inImp) signalParts.push('flagged in Question Banks');
  if (item.inModelPaper) signalParts.push('included in Model Papers 1–7');

  const whyItMatters =
    `${item.tier} priority (${item.predictionPct}% radar score): ${signalParts.join(', ')}. ` +
    `Note that Dec 2026 is the first LR24 V-sem SEE, so this priority reflects cross-semester LR21 patterns rather than a guarantee.`;

  let repeatPattern = '';
  if (item.citations.length === 0) {
    repeatPattern = 'No extracted 2023–2025 paper hit — surfaced from BEFA Question Banks & Model Papers (new/bank topic).';
  } else {
    const splitParts: string[] = [];
    if (mainHits > 0) splitParts.push(`${mainHits} Main/Regular`);
    if (backlogHits > 0) splitParts.push(`${backlogHits} Backlog`);
    if (combinedHits > 0) splitParts.push(`${combinedHits} Main & Backlog`);
    repeatPattern = `${item.repeatCount} total hit(s) across ${activeYears.length} year(s) [${splitParts.join(' · ')}]: ${item.citations.join(', ')}.`;
  }

  const paperWeightInsight =
    item.kind === 'SAQ'
      ? `2-mark Part A item (${item.co}, ${item.btl}). Part A contains 6 compulsory 2M questions (12/60 marks total).`
      : `${item.marks}-mark Part B essay (${item.co}, ${item.btl}). Part B lets you pick 4 out of 6 LAQs (48/60 marks total), making ${item.unit} ${item.marks}M mastery high-leverage.`;

  const opens = mlState.topicOpenCounts[item.topicId] ?? 0;
  const views = mlState.answerViewCounts[item.topicId] ?? 0;
  const isRevised = mlState.revisedTopicIds.includes(item.topicId);
  const studyConfidenceNote = isRevised
    ? `Marked revised in your profile (${views} answer view(s), ${opens} inspection(s)). Revisit once before 1 Dec.`
    : views > 0
      ? `You opened this answer ${views} time(s). Mark it Revised once you can recall the core points without peeking.`
      : 'Not opened yet in this browser session. Inspect repeat history and read in your preferred difficulty mode.';

  return {
    whyItMatters,
    repeatPattern,
    paperWeightInsight,
    studyConfidenceNote,
  };
}
