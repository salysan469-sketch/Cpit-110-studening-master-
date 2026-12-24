import type { FlashcardProgress } from '../types/index.ts';

export type ReviewRating = 'again' | 'hard' | 'good' | 'easy';

export function createDefaultCardProgress(cardId: string): FlashcardProgress {
  return {
    cardId,
    reps: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    dueAt: new Date(0).toISOString(),
  };
}

/**
 * SM-2 inspired spaced repetition scheduler.
 */
export function scheduleFlashcard(
  prev: FlashcardProgress | undefined,
  cardId: string,
  rating: ReviewRating
): FlashcardProgress {
  const current = prev ?? createDefaultCardProgress(cardId);
  let reps = current.reps;
  let intervalDays = current.intervalDays;
  let ease = current.easeFactor;

  if (rating === 'again') {
    reps = 0;
    intervalDays = 0; // Due in 1 minute
    ease = Math.max(1.3, ease - 0.2);
  } else if (rating === 'hard') {
    reps = Math.max(1, reps);
    intervalDays = reps <= 1 ? 0.5 : Math.max(1, Math.round(intervalDays * 1.2));
    ease = Math.max(1.3, ease - 0.15);
  } else if (rating === 'good') {
    if (reps === 0) {
      intervalDays = 1;
    } else if (reps === 1) {
      intervalDays = 3;
    } else {
      intervalDays = Math.round(intervalDays * ease);
    }
    reps += 1;
  } else {
    // easy
    if (reps === 0) {
      intervalDays = 4;
    } else if (reps === 1) {
      intervalDays = 6;
    } else {
      intervalDays = Math.round(intervalDays * ease * 1.3);
    }
    reps += 1;
    ease = ease + 0.15;
  }

  const now = Date.now();
  const msOffset = rating === 'again' ? 60 * 1000 : intervalDays * 24 * 60 * 60 * 1000;

  return {
    cardId,
    reps,
    intervalDays,
    easeFactor: Number(ease.toFixed(2)),
    dueAt: new Date(now + msOffset).toISOString(),
    lastReviewedAt: new Date(now).toISOString(),
  };
}

export function isCardDue(progress: FlashcardProgress | undefined): boolean {
  if (!progress) return true;
  return new Date(progress.dueAt).getTime() <= Date.now();
}

export function previewIntervalLabel(
  prev: FlashcardProgress | undefined,
  cardId: string,
  rating: ReviewRating,
  lang: 'en' | 'ar'
): string {
  const next = scheduleFlashcard(prev, cardId, rating);
  if (rating === 'again') {
    return lang === 'ar' ? '1 دقيقة' : '1 min';
  }
  if (next.intervalDays < 1) {
    const hrs = Math.max(1, Math.round(next.intervalDays * 24));
    return lang === 'ar' ? `${hrs} ساعة` : `${hrs} hrs`;
  }
  if (next.intervalDays === 1) {
    return lang === 'ar' ? 'يوم واحد' : '1 day';
  }
  return lang === 'ar' ? `${next.intervalDays} أيام` : `${next.intervalDays} days`;
}
