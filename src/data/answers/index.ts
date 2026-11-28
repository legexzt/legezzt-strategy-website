import type { AnswerSpec, QuestionKind } from '../../types/befa';
import { UNIT1_LAQ_ANSWERS, UNIT1_SAQ_ANSWERS } from './unit1';
import { UNIT2_LAQ_ANSWERS, UNIT2_SAQ_ANSWERS } from './unit2';
import { UNIT3_LAQ_ANSWERS, UNIT3_SAQ_ANSWERS } from './unit3';
import { UNIT4_LAQ_ANSWERS, UNIT4_SAQ_ANSWERS } from './unit4';
import { UNIT5_LAQ_ANSWERS, UNIT5_SAQ_ANSWERS } from './unit5';

const LAQ_MAP: Record<string, AnswerSpec> = {
  ...UNIT1_LAQ_ANSWERS,
  ...UNIT2_LAQ_ANSWERS,
  ...UNIT3_LAQ_ANSWERS,
  ...UNIT4_LAQ_ANSWERS,
  ...UNIT5_LAQ_ANSWERS,
};

const SAQ_MAP: Record<string, AnswerSpec> = {
  ...UNIT1_SAQ_ANSWERS,
  ...UNIT2_SAQ_ANSWERS,
  ...UNIT3_SAQ_ANSWERS,
  ...UNIT4_SAQ_ANSWERS,
  ...UNIT5_SAQ_ANSWERS,
};

export function getBefaAnswer(topicName: string, kind: QuestionKind): AnswerSpec {
  if (kind === 'SAQ') {
    const saq = SAQ_MAP[topicName];
    if (saq) return saq;
    const laqFallback = LAQ_MAP[topicName];
    if (laqFallback) return laqFallback;
  } else {
    const laq = LAQ_MAP[topicName];
    if (laq) return laq;
    const saqFallback = SAQ_MAP[topicName];
    if (saqFallback) return saqFallback;
  }

  // Fallback check (should never trigger once verified)
  throw new Error(`Missing BEFA answer for ${kind}: ${topicName}`);
}
