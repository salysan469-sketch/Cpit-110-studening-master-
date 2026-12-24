import { ArrowLeft, ArrowRight, CheckCircle2, Info, Terminal } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock.tsx';
import { getAllLessons, getChapter, getLessonById } from '../data/chapters.ts';
import { useApp } from '../context/AppContext.tsx';

export function LessonReaderView() {
  const { state, routeParams, lang, t, navigate, toggleLessonComplete } = useApp();
  const allLessons = getAllLessons();
  const currentLesson =
    (routeParams.lessonId ? getLessonById(routeParams.lessonId) : undefined) ??
    (routeParams.chapter ? getChapter(routeParams.chapter)?.lessons[0] : undefined) ??
    allLessons[0];

  const currentIdx = allLessons.findIndex((l) => l.id === currentLesson.id);
  const prevLesson = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const nextLesson =
    currentIdx >= 0 && currentIdx < allLessons.length - 1
      ? allLessons[currentIdx + 1]
      : null;

  const isCompleted = state.completedLessonIds.includes(currentLesson.id);
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const ForwardIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="surface-enter mx-auto flex w-full max-w-3xl flex-col gap-5 pb-8">
      {/* Contextual Top Link */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() =>
            navigate('chapter_learning', {
              chapter: currentLesson.chapter,
              lessonId: currentLesson.id,
            })
          }
          className="inline-flex items-center gap-1.5 text-sm font-medium text-light-on-surface-muted hover:text-light-on-surface dark:text-dark-on-surface-muted dark:hover:text-dark-on-surface"
        >
          <BackIcon className="h-4 w-4" aria-hidden="true" />
          <span>{t.learning.backToChapter}</span>
        </button>
        <span className="tabular-nums text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
          {currentLesson.section} · {currentLesson.readingMinutes} {t.dashboard.min}
        </span>
      </div>

      {/* Main Article */}
      <article className="flex flex-col gap-7 rounded-xl border border-light-outline bg-light-surface p-6 dark:border-dark-outline dark:bg-dark-surface lg:p-8">
        <header className="flex flex-col gap-2 border-b border-light-outline pb-5 dark:border-dark-outline">
          <span className="text-xs font-semibold text-light-primary dark:text-dark-primary">
            {lang === 'ar'
              ? `الفصل ${currentLesson.chapter} • ${currentLesson.section}`
              : `Chapter ${currentLesson.chapter} • ${currentLesson.section}`}
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface lg:text-3xl">
            {lang === 'ar' ? currentLesson.titleAr : currentLesson.title}
          </h1>
          <p className="text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {t.learning.readingTime}: {currentLesson.readingMinutes} {t.dashboard.min}
          </p>
        </header>

        {/* Objectives */}
        <section className="flex flex-col gap-2 rounded-lg border border-light-outline bg-light-surface-subtle p-5 dark:border-dark-outline dark:bg-dark-surface-subtle">
          <h2 className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
            {t.learning.objectives}
          </h2>
          <ul className="list-disc space-y-1.5 ps-5 text-sm text-light-on-surface dark:text-dark-on-surface">
            {(lang === 'ar' ? currentLesson.objectivesAr : currentLesson.objectives).map(
              (obj, idx) => (
                <li key={idx}>{obj}</li>
              )
            )}
          </ul>
        </section>

        {/* All Three Layers Independently Accessible */}
        <section className="flex flex-col gap-4">
          <div
            dir="rtl"
            lang="ar"
            className="flex flex-col gap-2 rounded-lg border border-light-outline bg-light-surface p-5 dark:border-dark-outline dark:bg-dark-surface"
          >
            <span className="text-xs font-semibold text-light-primary dark:text-dark-primary">
              {t.learning.layerA}
            </span>
            <h2 className="text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
              {currentLesson.layerA.heading}
            </h2>
            <p className="text-sm leading-relaxed text-light-on-surface dark:text-dark-on-surface">
              {currentLesson.layerA.content}
            </p>
          </div>

          <div
            dir="ltr"
            lang="en"
            className="flex flex-col gap-2 rounded-lg border border-light-outline bg-light-surface p-5 dark:border-dark-outline dark:bg-dark-surface"
          >
            <span className="text-xs font-semibold text-light-primary dark:text-dark-primary">
              {t.learning.layerB}
            </span>
            <h2 className="text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
              {currentLesson.layerB.heading}
            </h2>
            <p className="text-sm leading-relaxed text-light-on-surface dark:text-dark-on-surface">
              {currentLesson.layerB.content}
            </p>
          </div>

          <div
            dir="rtl"
            lang="ar"
            className="flex flex-col gap-2 rounded-lg border border-primary-border bg-primary-soft p-5"
          >
            <span className="text-xs font-semibold text-light-primary">
              {t.learning.layerC}
            </span>
            <h2 className="text-base font-semibold text-light-on-surface">
              {currentLesson.layerC.heading}
            </h2>
            <p className="text-sm leading-relaxed text-light-on-surface">
              {currentLesson.layerC.content}
            </p>
          </div>
        </section>

        {/* Terminology Table */}
        <section className="flex flex-col gap-3">
          <h2 className="text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
            {t.learning.terminology}
          </h2>
          <div className="divide-y divide-light-outline rounded-lg border border-light-outline dark:divide-dark-outline dark:border-dark-outline">
            {currentLesson.terminology.map((item) => (
              <div key={item.term} className="flex flex-col gap-1 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <code className="font-mono text-sm font-semibold text-light-primary dark:text-dark-primary" dir="ltr">
                    {item.term}
                  </code>
                  <span className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface" dir="rtl" lang="ar">
                    {item.termAr}
                  </span>
                </div>
                <p className="text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {lang === 'ar' ? item.definitionAr : item.definitionEn}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Worked Examples */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.learning.workedExamples}
            </h2>
            {currentLesson.traceExerciseId && (
              <button
                type="button"
                onClick={() =>
                  navigate('code_tracing', { traceId: currentLesson.traceExerciseId })
                }
                className="inline-flex items-center gap-1 text-xs font-medium text-light-primary hover:underline dark:text-dark-primary"
              >
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.learning.openTracer}</span>
              </button>
            )}
          </div>
          {currentLesson.examples.map((ex, idx) => (
            <div key={idx} className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-light-on-surface dark:text-dark-on-surface">
                  {lang === 'ar' ? ex.titleAr : ex.title}
                </span>
                {ex.output && (
                  <span className="font-mono text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted" dir="ltr">
                    {ex.output}
                  </span>
                )}
              </div>
              <CodeBlock code={ex.code} compact />
              <p className="text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {lang === 'ar' ? ex.walkthroughAr : ex.walkthroughEn}
              </p>
            </div>
          ))}
        </section>

        {/* Exam Notes */}
        <section className="flex items-start gap-3 rounded-lg border border-primary-border bg-primary-soft p-4">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-light-primary" aria-hidden="true" />
          <div className="flex flex-col gap-1.5">
            <h3 className="text-sm font-semibold text-light-primary">
              {t.learning.examNotes}
            </h3>
            <ul className="list-disc space-y-1 ps-5 text-sm text-light-on-surface">
              {currentLesson.examNotes.map((n, idx) => (
                <li key={idx}>{lang === 'ar' ? n.ar : n.en}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Common Mistakes */}
        <section className="rounded-lg border border-error bg-error-soft p-4">
          <h3 className="text-sm font-semibold text-error-text">
            {t.learning.commonMistakes}
          </h3>
          <ul className="mt-2 list-disc space-y-1 ps-5 text-sm text-error-text">
            {currentLesson.commonMistakes.map((m, idx) => (
              <li key={idx}>{lang === 'ar' ? m.ar : m.en}</li>
            ))}
          </ul>
        </section>

        {/* Footer Navigation & Mark Completed */}
        <footer className="flex flex-col items-stretch justify-between gap-3 border-t border-light-outline pt-5 dark:border-dark-outline sm:flex-row sm:items-center">
          <button
            type="button"
            disabled={!prevLesson}
            onClick={() =>
              prevLesson &&
              navigate('lesson_reader', {
                chapter: prevLesson.chapter,
                lessonId: prevLesson.id,
              })
            }
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded border border-light-outline px-3 text-xs font-medium text-light-on-surface hover:bg-light-surface-subtle disabled:cursor-not-allowed disabled:opacity-40 dark:border-dark-outline dark:text-dark-on-surface dark:hover:bg-dark-surface-subtle"
          >
            <BackIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.learning.prevLesson}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleLessonComplete(currentLesson.id)}
            className={`inline-flex h-10 items-center justify-center gap-2 rounded px-5 text-sm font-medium transition-colors duration-state-change ${
              isCompleted
                ? 'bg-success text-white'
                : 'bg-light-primary text-light-on-primary hover:opacity-90 dark:bg-dark-primary dark:text-dark-on-primary'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>{isCompleted ? t.learning.completed : t.learning.markComplete}</span>
          </button>

          <button
            type="button"
            disabled={!nextLesson}
            onClick={() =>
              nextLesson &&
              navigate('lesson_reader', {
                chapter: nextLesson.chapter,
                lessonId: nextLesson.id,
              })
            }
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded border border-light-outline px-3 text-xs font-medium text-light-on-surface hover:bg-light-surface-subtle disabled:cursor-not-allowed disabled:opacity-40 dark:border-dark-outline dark:text-dark-on-surface dark:hover:bg-dark-surface-subtle"
          >
            <span>{t.learning.nextLesson}</span>
            <ForwardIcon className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </footer>
      </article>
    </div>
  );
}
