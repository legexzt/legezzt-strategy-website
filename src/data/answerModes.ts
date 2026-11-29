import type { AnswerSection, AnswerSpec, QuestionKind } from '../types/befa';
import type { AnswerDifficulty, AnswerLength } from '../types/app';

export interface ModeRenderableQuestion {
  kind: QuestionKind;
  co: string;
  btl: string;
  marks: number;
  citations: string[];
  repeatCount: number;
}

export interface RenderedAnswerView {
  badgeLabel: string;
  leadSummary: string;
  sections: AnswerSection[];
  examTip: string;
  examinerAdditions: string[];
  conciseTopicNote: string | null;
}

function toEasySentence(text: string): string {
  // Keep exact domain terms intact while keeping lead sentences crisp and direct
  const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);
  return sentences.slice(0, 2).join(' ');
}

function buildExaminerAdditions(item: ModeRenderableQuestion): string[] {
  const notes: string[] = [];
  notes.push(
    `CO/BTL Alignment: Targets ${item.co} at ${item.btl} level (${item.marks} marks). Frame definitions precisely before moving to classifications or formulas.`
  );
  if (item.kind === 'LAQ') {
    notes.push(
      `Examiner Differentiation (${item.marks}M): Pair your headings with either a neatly labelled diagram or a 4–5 row comparison table and underline key technical terms.`
    );
  }
  if (item.citations.length > 0) {
    notes.push(
      `Paper Provenance: Appeared in ${item.citations.join(', ')} (${item.repeatCount} total hit(s)). Watch for twisted phrasing or sub-part splits.`
    );
  }
  return notes;
}

/**
 * Renders the verified/drafted AnswerSpec at the student's chosen Difficulty × Length
 * without inventing filler on short 2M SAQ topics.
 */
export function renderAnswerForModes(
  spec: AnswerSpec,
  item: ModeRenderableQuestion,
  difficulty: AnswerDifficulty,
  length: AnswerLength
): RenderedAnswerView {
  const isSmallSaq = item.kind === 'SAQ' && spec.sections.length <= 2;

  let sections = spec.sections.map((sec) => ({
    ...sec,
    points: sec.points ? [...sec.points] : undefined,
  }));

  // Adjust by Length
  if (length === 'short') {
    sections = sections.slice(0, Math.min(2, sections.length)).map((sec) => ({
      ...sec,
      paragraph: sec.paragraph ? toEasySentence(sec.paragraph) : undefined,
      points: sec.points ? sec.points.slice(0, 3) : undefined,
      table: sec.table
        ? {
            headers: sec.table.headers,
            rows: sec.table.rows.slice(0, 3),
          }
        : undefined,
    }));
  } else if (length === 'medium') {
    sections = sections.slice(0, Math.min(3, sections.length)).map((sec) => ({
      ...sec,
      points: sec.points ? sec.points.slice(0, 5) : undefined,
    }));
  }

  // Adjust by Difficulty
  let leadSummary = spec.summary;
  let examinerAdditions: string[] = [];

  if (difficulty === 'easy') {
    leadSummary = toEasySentence(spec.summary);
    sections = sections.map((sec) => ({
      ...sec,
      paragraph: sec.paragraph ? toEasySentence(sec.paragraph) : undefined,
      points: sec.points
        ? sec.points.map((pt) => {
            const firstSentence = pt.split(/(?<=[.!?])\s+/)[0] ?? pt;
            return firstSentence;
          })
        : undefined,
    }));
  } else if (difficulty === 'hard') {
    examinerAdditions = buildExaminerAdditions(item);
  }

  // Honest check for compact 2M SAQ topics when Long or Hard is requested
  let conciseTopicNote: string | null = null;
  if (isSmallSaq && (length === 'long' || difficulty === 'hard')) {
    conciseTopicNote =
      'Concise 2-mark topic — showing complete exam-ready depth without padding with artificial filler.';
  }

  const diffLabel =
    difficulty === 'easy' ? 'Easy' : difficulty === 'medium' ? 'Medium' : 'Hard';
  const lenLabel =
    length === 'short' ? 'Short' : length === 'medium' ? 'Medium' : 'Long';

  return {
    badgeLabel: `${diffLabel} · ${lenLabel}`,
    leadSummary,
    sections,
    examTip: spec.examTip,
    examinerAdditions,
    conciseTopicNote,
  };
}
