import { TMUA_QUESTIONS, TmuaQuestion } from './tmuaData';
import { ESAT_QUESTIONS } from './esatData';
import { WEIXUN_QUESTIONS } from './weixunData';

export interface SourceToggleState {
  includeEsat: boolean;
  includeWeixun: boolean;
}

export const ALL_QUESTIONS: TmuaQuestion[] = [
  ...TMUA_QUESTIONS,
  ...ESAT_QUESTIONS,
  ...WEIXUN_QUESTIONS,
];

export const ALL_QUESTIONS_MAP: Map<string, TmuaQuestion> = new Map(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export function getActiveQuestions(toggles: SourceToggleState): TmuaQuestion[] {
  if (!toggles.includeEsat && !toggles.includeWeixun) {
    return TMUA_QUESTIONS;
  }
  const out: TmuaQuestion[] = [...TMUA_QUESTIONS];
  if (toggles.includeEsat) {
    out.push(...ESAT_QUESTIONS);
  }
  if (toggles.includeWeixun) {
    out.push(...WEIXUN_QUESTIONS);
  }
  return out;
}

export const SOURCE_COUNTS = {
  tmua: TMUA_QUESTIONS.length,
  esat: ESAT_QUESTIONS.length,
  weixun: WEIXUN_QUESTIONS.length,
} as const;
