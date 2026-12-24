import type { ChapterData, ChapterNumber, Lesson } from '../types/index.ts';
import { CHAPTERS_1_3 } from './chapters_1_3.ts';
import { CHAPTERS_4_6 } from './chapters_4_6.ts';

/**
 * Official CPIT 110 theoretical exam scope: Chapters 1–6 ONLY.
 * Chapter 7 is strictly excluded from all curriculum, exams, and mastery calculations.
 */
export const CHAPTERS: ChapterData[] = [...CHAPTERS_1_3, ...CHAPTERS_4_6];

export function getChapter(chapterNumber: ChapterNumber): ChapterData | undefined {
  return CHAPTERS.find((chapter) => chapter.number === chapterNumber);
}

export function getAllLessons(): Lesson[] {
  return CHAPTERS.flatMap((chapter) => chapter.lessons);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  for (const chapter of CHAPTERS) {
    const found = chapter.lessons.find((lesson) => lesson.id === lessonId);
    if (found) return found;
  }
  return undefined;
}
