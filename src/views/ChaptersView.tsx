import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { CHAPTERS } from '../data/chapters.ts';
import { ALL_QUESTIONS, getQuestionCountsByChapter } from '../data/questions.ts';
import { useApp } from '../context/AppContext.tsx';

export function ChaptersView() {
  const { lang, t, dashboardMetrics, navigate } = useApp();
  const countsByChapter = getQuestionCountsByChapter();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const statusMeta = (status: string) => {
    switch (status) {
      case 'mastered':
        return {
          label: t.chapters.mastered,
          badge: 'bg-success-soft text-success-text',
          bar: 'bg-success',
          pct: 'text-success-text dark:text-success',
        };
      case 'proficient':
        return {
          label: t.chapters.proficient,
          badge: 'bg-primary-soft text-light-primary',
          bar: 'bg-accent',
          pct: 'text-light-primary dark:text-dark-primary',
        };
      case 'in_progress':
        return {
          label: t.chapters.inProgress,
          badge: 'bg-primary-soft text-light-primary',
          bar: 'bg-accent',
          pct: 'text-light-primary dark:text-dark-primary',
        };
      case 'needs_focus':
        return {
          label: t.chapters.needsFocus,
          badge: 'bg-warning-soft text-warning-text',
          bar: 'bg-warning',
          pct: 'text-warning-text dark:text-warning',
        };
      default:
        return {
          label: t.chapters.notStarted,
          badge:
            'bg-light-surface-subtle text-light-on-surface-muted dark:bg-dark-surface-subtle dark:text-dark-on-surface-muted',
          bar: 'bg-light-outline-strong dark:bg-dark-outline-strong',
          pct: 'text-light-on-surface-muted dark:text-dark-on-surface-muted',
        };
    }
  };

  return (
    <div className="surface-enter flex flex-col gap-6">
      <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-semibold tracking-tight text-light-on-surface dark:text-dark-on-surface">
            {t.chapters.title}
          </h2>
          <p className="text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {t.chapters.subtitle}
          </p>
        </div>
        <span className="tabular-nums inline-flex w-fit items-center gap-1.5 rounded-full border border-light-outline bg-light-surface px-3.5 py-1.5 text-xs font-medium text-light-on-surface dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface">
          <BookOpen className="h-3.5 w-3.5 text-light-primary dark:text-dark-primary" aria-hidden="true" />
          {ALL_QUESTIONS.length} {t.chapters.totalQuestions}
        </span>
      </section>

      <section className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CHAPTERS.map((ch) => {
          const stat = dashboardMetrics.chapterStats.find(
            (s) => s.chapter === ch.number
          );
          const qCounts = countsByChapter[ch.number];
          const meta = statusMeta(stat?.status ?? 'not_started');
          const mastery = stat?.mastery ?? 0;
          const lessonsDone = stat?.lessonsCompleted ?? 0;

          return (
            <button
              key={ch.number}
              type="button"
              onClick={() => navigate('chapter_learning', { chapter: ch.number })}
              className="group flex h-full flex-col justify-between gap-5 rounded-xl border border-light-outline bg-light-surface p-6 text-start transition-colors duration-state-change hover:border-accent dark:border-dark-outline dark:bg-dark-surface dark:hover:border-accent"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-light-primary dark:text-dark-primary">
                    {lang === 'ar' ? `الفصل ${ch.number}` : `Chapter ${ch.number}`}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${meta.badge}`}
                  >
                    {meta.label}
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-light-on-surface group-hover:text-light-primary dark:text-dark-on-surface dark:group-hover:text-dark-primary">
                    {lang === 'ar' ? ch.titleAr : ch.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {lang === 'ar' ? ch.overviewAr : ch.overviewEn}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 border-t border-light-outline pt-4 dark:border-dark-outline">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="tabular-nums text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {lessonsDone}/{ch.lessons.length} {t.chapters.lessons} ·{' '}
                    {qCounts.total} {t.chapters.qs}
                  </span>
                  <span className={`tabular-nums font-semibold ${meta.pct}`}>
                    {mastery}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle">
                  <div
                    className={`h-full rounded-full transition-all duration-surface-enter ${meta.bar}`}
                    style={{ width: `${mastery}%` }}
                  />
                </div>
                <div className="flex items-center justify-between pt-1 text-xs">
                  <span className="tabular-nums text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {ch.originalMcqCount} {t.chapters.originalBadge}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-light-primary dark:text-dark-primary">
                    <span>{t.chapters.openChapter}</span>
                    <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
}
