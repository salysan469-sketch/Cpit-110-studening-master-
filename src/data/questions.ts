import type {
  ChapterNumber,
  Difficulty,
  Question,
  QuestionSource,
} from '../types/index.ts';
import { ALL_ORIGINAL_QUESTIONS, ORIGINAL_COUNT_BY_CHAPTER } from './originalQuestions/index.ts';
import { ALL_GENERATED_QUESTIONS } from './generatedQuestions.ts';

export { ALL_ORIGINAL_QUESTIONS, ORIGINAL_COUNT_BY_CHAPTER, ALL_GENERATED_QUESTIONS };

export const ALL_QUESTIONS: Question[] = [
  ...ALL_ORIGINAL_QUESTIONS,
  ...ALL_GENERATED_QUESTIONS,
];

const QUESTION_MAP = new Map<string, Question>(ALL_QUESTIONS.map((q) => [q.id, q]));

export function getQuestionById(id: string): Question | undefined {
  return QUESTION_MAP.get(id);
}

export function getQuestionsByChapter(chapter: ChapterNumber): Question[] {
  return ALL_QUESTIONS.filter((q) => q.chapter === chapter);
}

export interface FilterQuestionsOptions {
  chapters?: ChapterNumber[];
  topicId?: string;
  source?: QuestionSource | 'ALL';
  difficulty?: Difficulty | 'ALL';
  types?: Question['type'][];
}

export function filterQuestions(opts: FilterQuestionsOptions = {}): Question[] {
  return ALL_QUESTIONS.filter((q) => {
    if (opts.chapters && opts.chapters.length > 0 && !opts.chapters.includes(q.chapter)) {
      return false;
    }
    if (opts.topicId && q.topicId !== opts.topicId) {
      return false;
    }
    if (opts.source && opts.source !== 'ALL' && q.source !== opts.source) {
      return false;
    }
    if (opts.difficulty && opts.difficulty !== 'ALL' && q.difficulty !== opts.difficulty) {
      return false;
    }
    if (opts.types && opts.types.length > 0 && !opts.types.includes(q.type)) {
      return false;
    }
    return true;
  });
}

export function getQuestionCountsByChapter(): Record<
  ChapterNumber,
  { original: number; generated: number; total: number }
> {
  const counts: Record<ChapterNumber, { original: number; generated: number; total: number }> = {
    1: { original: 0, generated: 0, total: 0 },
    2: { original: 0, generated: 0, total: 0 },
    3: { original: 0, generated: 0, total: 0 },
    4: { original: 0, generated: 0, total: 0 },
    5: { original: 0, generated: 0, total: 0 },
    6: { original: 0, generated: 0, total: 0 },
  };
  for (const q of ALL_QUESTIONS) {
    if (q.source === 'ORIGINAL_UNIVERSITY') {
      counts[q.chapter].original += 1;
    } else {
      counts[q.chapter].generated += 1;
    }
    counts[q.chapter].total += 1;
  }
  return counts;
}
