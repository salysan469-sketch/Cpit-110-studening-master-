import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Terminal,
} from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock.tsx';
import { CHAPTERS, getChapter } from '../data/chapters.ts';
import { useApp } from '../context/AppContext.tsx';
import type { ChapterNumber } from '../types/index.ts';

type LayerTab = 'layerA' | 'layerB' | 'layerC';

export function ChapterLearningView() {
  const { state, routeParams, lang, t, dashboardMetrics, navigate, toggleLessonComplete } =
    useApp();

  const initialChapter: ChapterNumber = routeParams.chapter ?? 1;
  const [selectedChapter, setSelectedChapter] = useState<ChapterNumber>(initialChapter);
  const chapter = getChapter(selectedChapter) ?? CHAPTERS[0];
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    routeParams.lessonId && chapter.lessons.some((l) => l.id === routeParams.lessonId)
      ? routeParams.lessonId
      : chapter.lessons[0].id
  );
  const [activeLayer, setActiveLayer] = useState<LayerTab>(
    state.settings.showArabicByDefault || lang === 'ar' ? 'layerA' : 'layerB'
  );

  useEffect(() => {
    if (routeParams.chapter && routeParams.chapter !== selectedChapter) {
      const nextCh = getChapter(routeParams.chapter) ?? CHAPTERS[0];
      setSelectedChapter(routeParams.chapter);
      setSelectedLessonId(
        routeParams.lessonId && nextCh.lessons.some((l) => l.id === routeParams.lessonId)
          ? routeParams.lessonId
          : nextCh.lessons[0].id
      );
    } else if (
      routeParams.lessonId &&
      chapter.lessons.some((l) => l.id === routeParams.lessonId)
    ) {
      setSelectedLessonId(routeParams.lessonId);
    }
  }, [routeParams.chapter, routeParams.lessonId]);

  const lesson =
    chapter.lessons.find((l) => l.id === selectedLessonId) ?? chapter.lessons[0];
  const isCompleted = state.completedLessonIds.includes(lesson.id);
  const chStat = dashboardMetrics.chapterStats.find((s) => s.chapter === chapter.number);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const handleSelectChapter = (num: ChapterNumber) => {
    const target = getChapter(num) ?? CHAPTERS[0];
    setSelectedChapter(num);
    setSelectedLessonId(target.lessons[0].id);
    navigate('chapter_learning', { chapter: num, lessonId: target.lessons[0].id });
  };

  return (
    <div className="surface-enter flex flex-col gap-5">
      {/* Chapter Switcher Strip (Ch 1-6 only) */}
      <div className="flex flex-wrap items-center gap-2">
        {CHAPTERS.map((ch) => {
          const active = ch.number === selectedChapter;
          return (
            <button
              key={ch.number}
              type="button"
              onClick={() => handleSelectChapter(ch.number)}
              className={`h-9 rounded-lg border px-3 text-xs font-medium transition-colors duration-state-change ${
                active
                  ? 'border-accent bg-primary-soft text-light-primary'
                  : 'border-light-outline bg-light-surface text-light-on-surface-muted hover:bg-light-surface-subtle dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface-muted dark:hover:bg-dark-surface-subtle'
              }`}
            >
              Ch {ch.number}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col items-start gap-6 lg:flex-row">
        {/* Left Topic Navigation Rail */}
        <aside className="flex w-full shrink-0 flex-col gap-4 rounded-xl border border-light-outline bg-light-surface p-4 dark:border-dark-outline dark:bg-dark-surface lg:w-72">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                {lang === 'ar' ? `الفصل ${chapter.number}` : `Chapter ${chapter.number}`}{' '}
                {t.learning.topics}
              </span>
              <span className="tabular-nums font-semibold text-light-primary dark:text-dark-primary">
                {chStat?.mastery ?? 0}%
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle">
              <div
                className="h-full rounded-full bg-accent transition-all duration-surface-enter"
                style={{ width: `${chStat?.mastery ?? 0}%` }}
              />
            </div>
          </div>

          <ol className="flex flex-col gap-1">
            {chapter.lessons.map((item) => {
              const active = item.id === lesson.id;
              const done = state.completedLessonIds.includes(item.id);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedLessonId(item.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-start text-xs transition-colors duration-state-change ${
                      active
                        ? 'bg-primary-soft font-semibold text-light-primary'
                        : 'text-light-on-surface-muted hover:bg-light-surface-subtle hover:text-light-on-surface dark:text-dark-on-surface-muted dark:hover:bg-dark-surface-subtle dark:hover:text-dark-on-surface'
                    }`}
                  >
                    <span className="min-w-0 truncate">
                      {item.section} {lang === 'ar' ? item.titleAr : item.title}
                    </span>
                    {done ? (
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-success"
                        aria-hidden="true"
                      />
                    ) : (
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          active ? 'bg-accent' : 'bg-light-outline-strong dark:bg-dark-outline-strong'
                        }`}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="flex flex-col gap-2 border-t border-light-outline pt-3 dark:border-dark-outline">
            <button
              type="button"
              onClick={() => navigate('quiz', { chapter: chapter.number })}
              className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded bg-light-primary px-3 text-xs font-medium text-light-on-primary transition-opacity hover:opacity-90 dark:bg-dark-primary dark:text-dark-on-primary"
            >
              <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.learning.chapterQuiz}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('chapters')}
              className="inline-flex h-9 w-full items-center justify-center rounded border border-light-outline px-3 text-xs font-medium text-light-on-surface-muted hover:bg-light-surface-subtle dark:border-dark-outline dark:text-dark-on-surface-muted dark:hover:bg-dark-surface-subtle"
            >
              {t.dashboard.allChapters}
            </button>
          </div>
        </aside>

        {/* Focused Learning Area */}
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          <header className="flex flex-col gap-4 rounded-xl border border-light-outline bg-light-surface p-6 dark:border-dark-outline dark:bg-dark-surface">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-light-primary">
                  {lesson.section} · {lesson.examWeight}
                </span>
                <span className="tabular-nums text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {lesson.readingMinutes} {t.dashboard.min}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  navigate('lesson_reader', {
                    chapter: chapter.number,
                    lessonId: lesson.id,
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-medium text-light-primary hover:underline dark:text-dark-primary"
              >
                <span>{t.learning.distractionFree}</span>
                <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-light-on-surface dark:text-dark-on-surface lg:text-2xl">
                {lang === 'ar' ? lesson.titleAr : lesson.title}
              </h2>
              <p className="mt-1 text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {lang === 'ar' ? chapter.overviewAr : chapter.overviewEn}
              </p>
            </div>

            {/* Terminology Chips */}
            <div className="flex flex-wrap gap-2">
              {lesson.terminology.map((term) => (
                <span
                  key={term.term}
                  className="inline-flex items-center gap-1.5 rounded border border-light-outline bg-light-surface-subtle px-2.5 py-1 text-xs dark:border-dark-outline dark:bg-dark-surface-subtle"
                >
                  <code className="font-mono font-medium text-light-on-surface dark:text-dark-on-surface" dir="ltr">
                    {term.term}
                  </code>
                  <span className="text-light-on-surface-muted dark:text-dark-on-surface-muted" dir="rtl" lang="ar">
                    ({term.termAr})
                  </span>
                </span>
              ))}
            </div>
          </header>

          {/* Three-Layer Teaching System */}
          <section className="flex flex-col gap-4 rounded-xl border border-light-outline bg-light-surface p-6 dark:border-dark-outline dark:bg-dark-surface">
            <div
              role="tablist"
              aria-label="Three-layer explanations"
              className="inline-flex w-full flex-wrap gap-1 rounded-lg border border-light-outline bg-light-surface-subtle p-1 dark:border-dark-outline dark:bg-dark-surface-subtle sm:w-fit"
            >
              {(
                [
                  { id: 'layerA', label: t.learning.layerA },
                  { id: 'layerB', label: t.learning.layerB },
                  { id: 'layerC', label: t.learning.layerC },
                ] as { id: LayerTab; label: string }[]
              ).map((tab) => {
                const selected = activeLayer === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveLayer(tab.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-state-change ${
                      selected
                        ? 'border border-light-outline bg-light-surface text-light-on-surface dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface'
                        : 'text-light-on-surface-muted hover:text-light-on-surface dark:text-dark-on-surface-muted dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {activeLayer === 'layerA' && (
              <div role="tabpanel" dir="rtl" lang="ar" className="flex flex-col gap-2 text-start">
                <h3 className="text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {lesson.layerA.heading}
                </h3>
                <p className="text-sm leading-relaxed text-light-on-surface dark:text-dark-on-surface">
                  {lesson.layerA.content}
                </p>
              </div>
            )}

            {activeLayer === 'layerB' && (
              <div role="tabpanel" dir="ltr" lang="en" className="flex flex-col gap-2 text-start">
                <h3 className="text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {lesson.layerB.heading}
                </h3>
                <p className="max-w-prose text-sm leading-relaxed text-light-on-surface dark:text-dark-on-surface">
                  {lesson.layerB.content}
                </p>
              </div>
            )}

            {activeLayer === 'layerC' && (
              <div role="tabpanel" dir="rtl" lang="ar" className="flex flex-col gap-2 text-start">
                <h3 className="text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {lesson.layerC.heading}
                </h3>
                <p className="text-sm leading-relaxed text-light-on-surface dark:text-dark-on-surface">
                  {lesson.layerC.content}
                </p>
              </div>
            )}
          </section>

          {/* Worked Examples */}
          <section className="flex flex-col gap-3">
            <h3 className="text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.learning.workedExamples}
            </h3>
            {lesson.examples.map((ex, idx) => (
              <article
                key={idx}
                className="flex flex-col gap-3 rounded-xl border border-light-outline bg-light-surface p-5 dark:border-dark-outline dark:bg-dark-surface"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {lang === 'ar' ? ex.titleAr : ex.title}
                  </h4>
                  {ex.output && (
                    <span className="font-mono text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted" dir="ltr">
                      Output: {ex.output}
                    </span>
                  )}
                </div>
                <CodeBlock code={ex.code} compact />
                <p className="text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {lang === 'ar' ? ex.walkthroughAr : ex.walkthroughEn}
                </p>
              </article>
            ))}
          </section>

          {/* Exam Notes & Common Mistakes */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <details
              open
              className="rounded-xl border border-warning bg-warning-soft p-5"
            >
              <summary className="cursor-pointer text-sm font-semibold text-warning-text">
                {t.learning.examNotes}
              </summary>
              <ul className="mt-3 list-disc space-y-1.5 ps-5 text-sm text-warning-text">
                {lesson.examNotes.map((note, idx) => (
                  <li key={idx}>{lang === 'ar' ? note.ar : note.en}</li>
                ))}
              </ul>
            </details>

            <details
              open
              className="rounded-xl border border-error bg-error-soft p-5"
            >
              <summary className="flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-error-text">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.learning.commonMistakes}</span>
              </summary>
              <ul className="mt-3 list-disc space-y-1.5 ps-5 text-sm text-error-text">
                {lesson.commonMistakes.map((mistake, idx) => (
                  <li key={idx}>{lang === 'ar' ? mistake.ar : mistake.en}</li>
                ))}
              </ul>
            </details>
          </section>

          {/* Actions Bar */}
          <footer className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-light-outline bg-light-surface p-4 dark:border-dark-outline dark:bg-dark-surface">
            <button
              type="button"
              onClick={() => toggleLessonComplete(lesson.id)}
              className={`inline-flex h-10 items-center justify-center gap-2 rounded px-4 text-sm font-medium transition-colors duration-state-change ${
                isCompleted
                  ? 'bg-success text-white'
                  : 'bg-light-primary text-light-on-primary hover:opacity-90 dark:bg-dark-primary dark:text-dark-on-primary'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>{isCompleted ? t.learning.completed : t.learning.markComplete}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {lesson.traceExerciseId && (
                <button
                  type="button"
                  onClick={() =>
                    navigate('code_tracing', { traceId: lesson.traceExerciseId })
                  }
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded border border-light-outline px-3 text-xs font-medium text-light-on-surface hover:bg-light-surface-subtle dark:border-dark-outline dark:text-dark-on-surface dark:hover:bg-dark-surface-subtle"
                >
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                  <span>{t.learning.openTracer}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => navigate('quiz', { chapter: chapter.number })}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded border border-light-outline px-3 text-xs font-medium text-light-on-surface hover:bg-light-surface-subtle dark:border-dark-outline dark:text-dark-on-surface dark:hover:bg-dark-surface-subtle"
              >
                <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t.learning.practiceTopic}</span>
              </button>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
