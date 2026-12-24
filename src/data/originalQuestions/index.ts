import type { ChapterNumber, Question } from '../../types/index.ts';
import { chapter1OriginalQuestions } from './ch1.ts';
import { chapter2OriginalQuestions } from './ch2.ts';
import { chapter3OriginalQuestions } from './ch3.ts';
import { chapter4OriginalQuestions } from './ch4.ts';
import { chapter5OriginalQuestions } from './ch5.ts';
import { chapter6OriginalQuestions } from './ch6.ts';

// Exact verified university MCQ bank: 4 + 32 + 13 + 34 + 31 + 30 = 144 questions (Chapters 1-6 ONLY)
export const ALL_ORIGINAL_QUESTIONS: Question[] = [
  ...chapter1OriginalQuestions,
  ...chapter2OriginalQuestions,
  ...chapter3OriginalQuestions,
  ...chapter4OriginalQuestions,
  ...chapter5OriginalQuestions,
  ...chapter6OriginalQuestions,
];

export const ORIGINAL_COUNT_BY_CHAPTER: Record<ChapterNumber, number> = {
  1: chapter1OriginalQuestions.length,
  2: chapter2OriginalQuestions.length,
  3: chapter3OriginalQuestions.length,
  4: chapter4OriginalQuestions.length,
  5: chapter5OriginalQuestions.length,
  6: chapter6OriginalQuestions.length,
};
