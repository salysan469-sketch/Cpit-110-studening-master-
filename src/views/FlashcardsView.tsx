import { useMemo, useState } from 'react';
import { RotateCw, CheckCircle2, Layers } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { FLASHCARDS } from '../data/flashcards.ts';
import { OFFICIAL_CHAPTERS } from '../lib/mastery.ts';
import {
  isCardDue,
  previewIntervalLabel,
  type ReviewRating,
} from '../lib/spacedRepetition.ts';
import { CodeBlock } from '../components/CodeBlock.tsx';
import type { ChapterNumber, FlashcardCategory } from '../types/index.ts';

const CATEGORIES: Array<'All' | FlashcardCategory> = [
  'All',
  'Definitions',
  'Rules',
  'Terminology',
  'Syntax',
  'Common Mistakes',
  'Confusing Concepts',
  'Exam Traps',
];

export function FlashcardsView() {
  const { state, lang, t, reviewFlashcard } = useApp();
  const isAr = lang === 'ar';

  const [dueOnly, setDueOnly] = useState(false);
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterNumber>('all');
  const [categoryFilter, setCategoryFilter] = useState<'All' | FlashcardCategory>('All');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const dueCount = useMemo(
    () => FLASHCARDS.filter((c) => isCardDue(state.flashcards[c.id])).length,
    [state.flashcards]
  );

  const deck = useMemo(() => {
    return FLASHCARDS.filter((card) => {
      if (chapterFilter !== 'all' && card.chapter !== chapterFilter) return false;
      if (categoryFilter !== 'All' && card.category !== categoryFilter) return false;
      if (dueOnly && !isCardDue(state.flashcards[card.id])) return false;
      return true;
    });
  }, [chapterFilter, categoryFilter, dueOnly, state.flashcards]);

  const safeIndex = deck.length > 0 ? cardIndex % deck.length : 0;
  const activeCard = deck[safeIndex] ?? null;
  const activeProgress = activeCard ? state.flashcards[activeCard.id] : undefined;

  const handleRate = (rating: ReviewRating) => {
    if (!activeCard) return;
    reviewFlashcard(activeCard.id, rating);
    setFlipped(false);
    if (deck.length > 1) {
      setCardIndex((prev) => (prev + 1) % deck.length);
    }
  };

  const resetFilters = (mode: boolean) => {
    setDueOnly(mode);
    setCardIndex(0);
    setFlipped(false);
  };

  const ratingButtons: {
    rating: ReviewRating;
    label: string;
    cls: string;
  }[] = [
    {
      rating: 'again',
      label: t.flashcards.again,
      cls: 'bg-error-soft border-error text-error-text dark:text-error',
    },
    {
      rating: 'hard',
      label: t.flashcards.hard,
      cls: 'bg-warning-soft border-warning text-warning-text',
    },
    {
      rating: 'good',
      label: t.flashcards.good,
      cls: 'bg-primary-soft border-primary-border text-light-primary dark:bg-accent/15 dark:border-accent/40 dark:text-dark-primary',
    },
    {
      rating: 'easy',
      label: t.flashcards.easy,
      cls: 'bg-success-soft border-success text-success-text',
    },
  ];

  return (
    <div className="flex flex-col gap-6 pb-8 max-w-3xl mx-auto w-full">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="text-[24px] sm:text-[28px] font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface">
            {t.flashcards.title}
          </h1>
          <p className="text-[14px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {t.flashcards.subtitle}
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-lg bg-primary-soft dark:bg-accent/15 text-light-primary dark:text-dark-primary text-[13px] font-semibold tabular-nums">
          {dueCount} {t.flashcards.dueToday}
        </span>
      </header>

      {/* Filters */}
      <section className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-light-surface-subtle dark:bg-dark-surface-subtle border border-light-outline dark:border-dark-outline">
            <button
              type="button"
              onClick={() => resetFilters(false)}
              className={`min-h-[34px] px-3 py-1 rounded text-[12.5px] font-semibold ${
                !dueOnly
                  ? 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline'
                  : 'text-light-on-surface-muted dark:text-dark-on-surface-muted'
              }`}
            >
              {t.flashcards.allCards} ({FLASHCARDS.length})
            </button>
            <button
              type="button"
              onClick={() => resetFilters(true)}
              className={`min-h-[34px] px-3 py-1 rounded text-[12.5px] font-semibold tabular-nums ${
                dueOnly
                  ? 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline'
                  : 'text-light-on-surface-muted dark:text-dark-on-surface-muted'
              }`}
            >
              {t.flashcards.dueOnly} ({dueCount})
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              aria-label={isAr ? 'تصفية حسب الفصل' : 'Filter by chapter'}
              value={chapterFilter}
              onChange={(e) => {
                const v = e.target.value;
                setChapterFilter(v === 'all' ? 'all' : (Number(v) as ChapterNumber));
                setCardIndex(0);
                setFlipped(false);
              }}
              className="min-h-[36px] px-3 py-1 rounded-lg border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-[13px] text-light-on-surface dark:text-dark-on-surface"
            >
              <option value="all">{isAr ? 'كل الفصول (1–6)' : 'All Chapters (1–6)'}</option>
              {OFFICIAL_CHAPTERS.map((ch) => (
                <option key={ch} value={ch}>
                  {isAr ? `الفصل ${ch}` : `Chapter ${ch}`}
                </option>
              ))}
            </select>

            <select
              aria-label={isAr ? 'تصفية حسب التصنيف' : 'Filter by category'}
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value as 'All' | FlashcardCategory);
                setCardIndex(0);
                setFlipped(false);
              }}
              className="min-h-[36px] px-3 py-1 rounded-lg border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-[13px] text-light-on-surface dark:text-dark-on-surface"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? (isAr ? 'كل التصنيفات' : 'All Categories') : cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {!activeCard ? (
        <div className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-10 text-center flex flex-col items-center gap-4">
          <CheckCircle2 className="w-10 h-10 text-success" />
          <p className="text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            {t.flashcards.allCaughtUp}
          </p>
          <button
            type="button"
            onClick={() => {
              setDueOnly(false);
              setChapterFilter('all');
              setCategoryFilter('All');
              setCardIndex(0);
            }}
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[14px] font-medium"
          >
            <Layers className="w-4 h-4" />
            <span>{t.flashcards.reviewAll}</span>
          </button>
        </div>
      ) : (
        <>
          {/* Progress indicator */}
          <div className="flex items-center justify-between text-[13px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
            <span>
              {t.flashcards.cardOf
                .replace('{current}', String(safeIndex + 1))
                .replace('{total}', String(deck.length))}
            </span>
            <span>
              {isAr ? `الفصل ${activeCard.chapter}` : `Chapter ${activeCard.chapter}`} •{' '}
              {activeCard.category}
            </span>
          </div>

          {/* 3D Flip Card */}
          <div className="flashcard-scene w-full">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setFlipped((f) => !f)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
              aria-label={flipped ? t.flashcards.back : t.flashcards.front}
              className={`flashcard-inner relative w-full min-h-[300px] sm:min-h-[330px] cursor-pointer ${
                flipped ? 'is-flipped' : ''
              }`}
            >
              {/* Front Face */}
              <div className="flashcard-face bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-4 min-h-[300px] sm:min-h-[330px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-light-surface-subtle dark:bg-dark-surface-subtle text-light-on-surface-muted dark:text-dark-on-surface-muted text-[12px] font-medium">
                    {t.flashcards.front}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[12px] text-light-primary dark:text-dark-primary font-medium">
                    <RotateCw className="w-3.5 h-3.5" />
                    {isAr ? 'اضغط للقلب' : 'Tap to flip'}
                  </span>
                </div>

                <div className="flex flex-col gap-3 items-center text-center my-auto">
                  <h2 className="text-[19px] sm:text-[21px] font-semibold text-light-on-surface dark:text-dark-on-surface leading-snug">
                    {isAr ? activeCard.frontAr : activeCard.frontEn}
                  </h2>
                  {activeCard.frontCode && (
                    <div className="w-full max-w-md text-start" onClick={(e) => e.stopPropagation()}>
                      <CodeBlock code={activeCard.frontCode} compact />
                    </div>
                  )}
                  <p className="text-[13.5px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {isAr ? activeCard.frontEn : activeCard.frontAr}
                  </p>
                </div>

                <div className="text-center text-[12px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {activeCard.category}
                </div>
              </div>

              {/* Back Face */}
              <div className="flashcard-face flashcard-back absolute inset-0 bg-light-surface dark:bg-dark-surface border border-accent rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-4 min-h-[300px] sm:min-h-[330px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-success-soft text-success-text text-[12px] font-semibold">
                    {t.flashcards.back}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[12px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    <RotateCw className="w-3.5 h-3.5" />
                    {isAr ? 'اضغط للعودة' : 'Tap to flip back'}
                  </span>
                </div>

                <div className="flex flex-col gap-3 text-center my-auto">
                  <p className="text-[16px] sm:text-[17px] font-semibold text-light-on-surface dark:text-dark-on-surface leading-relaxed">
                    {isAr ? activeCard.backAr : activeCard.backEn}
                  </p>
                  {activeCard.backCode && (
                    <div className="w-full max-w-md mx-auto text-start" onClick={(e) => e.stopPropagation()}>
                      <CodeBlock code={activeCard.backCode} compact />
                    </div>
                  )}
                  <p className="text-[13.5px] text-light-on-surface-muted dark:text-dark-on-surface-muted leading-relaxed">
                    {isAr ? activeCard.backEn : activeCard.backAr}
                  </p>
                  {(activeCard.tipEn || activeCard.tipAr) && (
                    <div className="p-2.5 rounded-lg bg-warning-soft text-warning-text text-[12.5px]">
                      {isAr ? activeCard.tipAr ?? activeCard.tipEn : activeCard.tipEn ?? activeCard.tipAr}
                    </div>
                  )}
                </div>

                <div className="text-center text-[12px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {isAr ? 'قيّم تذكرك بالأسفل' : 'Rate your recall below'}
                </div>
              </div>
            </div>
          </div>

          {/* SM-2 Rating Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {ratingButtons.map(({ rating, label, cls }) => (
              <button
                key={rating}
                type="button"
                onClick={() => handleRate(rating)}
                className={`min-h-[58px] p-3 rounded-xl border flex flex-col items-center justify-center gap-0.5 hover:opacity-90 transition-opacity ${cls}`}
              >
                <span className="text-[14px] font-semibold">{label}</span>
                <span className="text-[11.5px] tabular-nums opacity-85">
                  {previewIntervalLabel(activeProgress, activeCard.id, rating, lang)}
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
