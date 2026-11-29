import type { QuestionKind, UnitName } from '../types/befa';
import type { ScreenId, SubjectCode } from '../types/app';

const VALID_SUBJECTS: SubjectCode[] = ['BEFA', 'OS', 'AI', 'BDS', 'CN'];
const VALID_UNITS: UnitName[] = ['Unit I', 'Unit II', 'Unit III', 'Unit IV', 'Unit V'];

export type RouteKindFilter = 'ALL' | QuestionKind;

export interface AppRouteState {
  screen: ScreenId;
  activeSubject: SubjectCode;
  selectedUnit: UnitName;
  selectedKind: RouteKindFilter;
  activeQuestionId: string | null;
  proofPaperId: string;
  refIndex: number;
}

const SCREEN_TITLES: Record<ScreenId, string> = {
  entrance: 'Legezt Strategy · Semester V Exam Prep',
  subjects: 'Subjects',
  dashboard: 'Overview',
  'question-bank': 'Question bank',
  'model-papers': 'Past papers',
  answer: 'Answer',
  'revision-desk': 'Revision notes',
  'reference-card': 'Reference card',
  'study-planner': 'Study plan',
  'my-preparation': 'Study progress',
  settings: 'Settings',
  'proof-library': 'Sources',
  'paper-reader': 'Document viewer',
};

export function isSubjectCode(val: string | undefined): val is SubjectCode {
  return VALID_SUBJECTS.includes((val ?? '').toUpperCase() as SubjectCode);
}

export function normalizeSubjectCode(val: string | undefined, fallback: SubjectCode = 'BEFA'): SubjectCode {
  const upper = (val ?? '').toUpperCase() as SubjectCode;
  return VALID_SUBJECTS.includes(upper) ? upper : fallback;
}

export function serializeHashRoute(state: AppRouteState): string {
  switch (state.screen) {
    case 'entrance':
      return '#/';
    case 'subjects':
      return '#/subjects';
    case 'settings':
      return '#/settings';
    case 'proof-library':
      return `#/${state.activeSubject}/sources`;
    case 'paper-reader':
      return `#/sources/${encodeURIComponent(state.proofPaperId)}`;
    case 'dashboard':
      return `#/${state.activeSubject}/overview`;
    case 'question-bank': {
      const params = new URLSearchParams({
        unit: state.selectedUnit,
        kind: state.selectedKind,
      });
      return `#/${state.activeSubject}/question-bank?${params.toString()}`;
    }
    case 'answer':
      return state.activeQuestionId
        ? `#/${state.activeSubject}/answer/${encodeURIComponent(state.activeQuestionId)}`
        : `#/${state.activeSubject}/question-bank`;
    case 'model-papers':
      return `#/${state.activeSubject}/past-papers`;
    case 'revision-desk':
      return `#/${state.activeSubject}/revision-notes`;
    case 'reference-card':
      return `#/${state.activeSubject}/revision-notes/${state.refIndex}`;
    case 'study-planner':
      return `#/${state.activeSubject}/study-plan`;
    case 'my-preparation':
      return `#/${state.activeSubject}/study-progress`;
  }
}

export function parseHashRoute(
  hash: string,
  defaults: Pick<AppRouteState, 'activeSubject' | 'selectedUnit' | 'selectedKind' | 'proofPaperId'>
): Partial<AppRouteState> & { screen: ScreenId } {
  const clean = hash.replace(/^#/, '').trim();
  if (!clean || clean === '/') {
    return { screen: 'entrance' };
  }

  const [pathPart, queryPart] = clean.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  const query = new URLSearchParams(queryPart ?? '');

  if (segments.length === 0) {
    return { screen: 'entrance' };
  }

  const first = segments[0].toLowerCase();
  if (first === 'subjects') return { screen: 'subjects' };
  if (first === 'settings') return { screen: 'settings' };
  if (first === 'sources') {
    if (segments[1]) {
      return { screen: 'paper-reader', proofPaperId: decodeURIComponent(segments[1]) };
    }
    return { screen: 'proof-library' };
  }

  if (isSubjectCode(segments[0])) {
    const subject = normalizeSubjectCode(segments[0], defaults.activeSubject);
    const sub = (segments[1] ?? 'overview').toLowerCase();
    const rawUnit = query.get('unit');
    const unit = VALID_UNITS.includes(rawUnit as UnitName) ? (rawUnit as UnitName) : undefined;
    const rawKind = query.get('kind');
    const kind: RouteKindFilter | undefined =
      rawKind === 'ALL' || rawKind === 'SAQ' || rawKind === 'LAQ' ? rawKind : undefined;

    switch (sub) {
      case 'overview':
        return { screen: 'dashboard', activeSubject: subject };
      case 'question-bank':
        return {
          screen: 'question-bank',
          activeSubject: subject,
          selectedUnit: unit ?? defaults.selectedUnit,
          selectedKind: kind ?? defaults.selectedKind,
        };
      case 'answer':
        return {
          screen: 'answer',
          activeSubject: subject,
          activeQuestionId: segments[2] ? decodeURIComponent(segments[2]) : null,
        };
      case 'past-papers':
        return { screen: 'model-papers', activeSubject: subject };
      case 'revision-notes':
        if (segments[2] !== undefined && !Number.isNaN(Number(segments[2]))) {
          return {
            screen: 'reference-card',
            activeSubject: subject,
            refIndex: Math.max(0, Number(segments[2])),
          };
        }
        return { screen: 'revision-desk', activeSubject: subject };
      case 'study-plan':
        return { screen: 'study-planner', activeSubject: subject };
      case 'study-progress':
        return { screen: 'my-preparation', activeSubject: subject };
      case 'sources':
        return { screen: 'proof-library', activeSubject: subject };
      default:
        return { screen: 'dashboard', activeSubject: subject };
    }
  }

  return { screen: 'subjects' };
}

export function buildDocumentTitle(
  screen: ScreenId,
  activeSubject: SubjectCode,
  detail?: string
): string {
  if (screen === 'entrance') return SCREEN_TITLES.entrance;
  if (screen === 'subjects' || screen === 'settings' || screen === 'proof-library') {
    return `${SCREEN_TITLES[screen]} | Legezt Strategy`;
  }
  if (screen === 'paper-reader' || screen === 'answer' || screen === 'reference-card') {
    const label = detail?.trim() || SCREEN_TITLES[screen];
    return `${label} · ${activeSubject} | Legezt Strategy`;
  }
  return `${SCREEN_TITLES[screen]} · ${activeSubject} | Legezt Strategy`;
}
