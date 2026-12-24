import {
  ArrowLeft,
  ArrowRight,
  Flame,
  Play,
  Sparkles,
  Target,
} from 'lucide-react';
import { CHAPTERS } from '../data/chapters.ts';
import { CONFUSING_CONCEPTS } from '../data/confusingConcepts.ts';
import { FLASHCARDS } from '../data/flashcards.ts';
import { ALL_QUESTIONS } from '../data/questions.ts';
import { useApp } from '../context/AppContext.tsx';
import { getAdaptiveRecommendation } from '../lib/mastery.ts';
import { isCardDue } from '../lib/spacedRepetition.ts';

const RING_RADIUS = 26;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function ProgressRing({
  percentage,
  strokeClass,
}: {
  percentage: number;
  strokeClass: string;
}) {
  const clamped = Math.max(0, Math.min(100, percentage));
  const dashOffset = RING_CIRCUMFERENCE * (1 - clamped / 100);
  return (
    <svg
      className="h-16 w-16 shrink-0"
      viewBox="0 0 64 64"
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r={RING_RADIUS}
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        className="text-light-outline dark:text-dark-outline"
      />
      <circle
        cx="32"
        cy="32"
        r={RING_RADIUS}
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={RING_CIRCUMFERENCE}
        strokeDashoffset={dashOffset}
        transform="rotate(-90 32 32)"
        className={strokeClass}
      />
    </svg>
  );
}

export function DashboardView() {
  const { state, lang, t, dashboardMetrics, navigate } = useApp();
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const dueFlashcardsCount = FLASHCARDS.filter((card) =>
    isCardDue(state.flashcards[card.id])
  ).length;

  const nextLessonInfo = (() => {
    for (const ch of CHAPTERS) {
      for (const lesson of ch.lessons) {
        if (!state.completedLessonIds.includes(lesson.id)) {
          return { chapter: ch, lesson };
        }
      }
    }
    const lastCh = CHAPTERS[CHAPTERS.length - 1];
    return { chapter: lastCh, lesson: lastCh.lessons[0] };
  })();

  const dailyPct = Math.min(
    100,
    Math.round(
      (state.studyMinutesToday / Math.max(1, state.settings.dailyGoalMinutes)) * 100
    )
  );

  const adaptiveRec = getAdaptiveRecommendation(state, ALL_QUESTIONS);
  const firstPair = CONFUSING_CONCEPTS[0];

  const barColorForPct = (pct: number) => {
    if (pct >= state.settings.masteryTarget) return 'bg-success';
    if (pct >= 60) return 'bg-accent';
    if (pct >= 35) return 'bg-warning';
    return 'bg-error';
  };

  const textColorForPct = (pct: number) => {
    if (pct >= state.settings.masteryTarget) return 'text-success-text dark:text-success';
    if (pct >= 60) return 'text-light-primary dark:text-dark-primary';
    if (pct >= 35) return 'text-warning-text dark:text-warning';
    return 'text-error-text dark:text-error';
  };

  const hasAnyAttempts = dashboardMetrics.totalAnswered > 0;
  const hasAnyProgress =
    hasAnyAttempts || dashboardMetrics.completedLessons > 0;

  return (
    <div className="surface-enter flex flex-col gap-6">
      {/* Greeting & Primary CTAs */}
      <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-light-primary dark:text-dark-primary">
            {t.courseScope}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface lg:text-4xl">
            {t.dashboard.greeting}
          </h2>
          <p className="text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {t.dashboard.subtitle}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('exam_simulator')}
            className="inline-flex h-10 items-center justify-center rounded border border-light-outline bg-light-surface px-4 text-sm font-medium text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-subtle dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface dark:hover:bg-dark-surface-subtle"
          >
            {t.dashboard.mockExam}
          </button>
          <button
            type="button"
            onClick={() =>
              navigate('lesson_reader', {
                chapter: nextLessonInfo.chapter.number,
                lessonId: nextLessonInfo.lesson.id,
              })
            }
            className="inline-flex h-10 items-center justify-center gap-2 rounded bg-light-primary px-4 text-sm font-medium text-light-on-primary transition-opacity duration-state-change hover:opacity-90 dark:bg-dark-primary dark:text-dark-on-primary"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            <span>
              {hasAnyProgress
                ? `${t.dashboard.resumeStudy} · Ch ${nextLessonInfo.chapter.number}`
                : t.dashboard.startStudying}
            </span>
          </button>
        </div>
      </section>

      {/* Top 4 Mastery & Readiness Cards */}
      <section className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article className="flex h-full items-center justify-between gap-3 rounded-xl border border-light-outline bg-light-surface p-5 dark:border-dark-outline dark:bg-dark-surface">
          <div className="flex min-w-0 flex-col gap-1">
            <span className="text-xs font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {t.dashboard.overallMastery}
            </span>
            <span className="tabular-nums text-2xl font-semibold text-light-on-surface dark:text-dark-on-surface">
              {dashboardMetrics.overallMastery}%
            </span>
            <span className="tabular-nums text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {t.dashboard.accuracy}: {dashboardMetrics.accuracy}%
            </span>
          </div>
          <ProgressRing
            percentage={dashboardMetrics.overallMastery}
            strokeClass="text-accent"
          />
        </article>

        <article className="flex h-full items-center justify-between gap-3 rounded-xl border border-light-outline bg-light-surface p-5 dark:border-dark-outline dark:bg-dark-surface">
          <div className="flex min-w-0 flex-col gap-1">
            <span className="text-xs font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {t.dashboard.examReadiness}
            </span>
            <span className="tabular-nums text-2xl font-semibold text-light-on-surface dark:text-dark-on-surface">
              {dashboardMetrics.examReadiness}%
            </span>
            <span className="text-xs font-medium text-light-primary dark:text-dark-primary">
              {t.dashboard.projected}: {dashboardMetrics.projectedGrade}
            </span>
          </div>
          <ProgressRing
            percentage={dashboardMetrics.examReadiness}
            strokeClass="text-success"
          />
        </article>

        <article className="flex h-full flex-col justify-between gap-3 rounded-xl border border-light-outline bg-light-surface p-5 dark:border-dark-outline dark:bg-dark-surface">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {t.dashboard.dailyGoal}
            </span>
            <span className="tabular-nums text-xs font-medium text-light-primary dark:text-dark-primary">
              {dailyPct}%
            </span>
          </div>
          <div>
            <p className="tabular-nums text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
              {state.studyMinutesToday} / {state.settings.dailyGoalMinutes}{' '}
              {t.dashboard.min}
            </p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle">
              <div
                className="h-full rounded-full bg-accent transition-all duration-surface-enter"
                style={{ width: `${dailyPct}%` }}
              />
            </div>
          </div>
        </article>

        <article className="flex h-full flex-col justify-between gap-3 rounded-xl border border-light-outline bg-light-surface p-5 dark:border-dark-outline dark:bg-dark-surface">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {t.dashboard.studyStreak}
            </span>
            <Flame className="h-5 w-5 text-warning" aria-hidden="true" />
          </div>
          <div>
            <p className="tabular-nums text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
              {state.streakDays} {t.dashboard.days}
            </p>
            <p className="tabular-nums text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {dashboardMetrics.completedLessons} / {dashboardMetrics.totalLessons}{' '}
              {t.dashboard.lessonsCompleted.toLowerCase()}
            </p>
          </div>
        </article>
      </section>

      {/* Secondary Real-Data Metrics Row */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-lg border border-light-outline bg-light-surface p-4 dark:border-dark-outline dark:bg-dark-surface">
          <span className="text-xs font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {t.dashboard.questionsAnswered}
          </span>
          <p className="tabular-nums mt-1 text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
            {dashboardMetrics.totalAnswered}
          </p>
        </div>
        <div className="rounded-lg border border-light-outline bg-light-surface p-4 dark:border-dark-outline dark:bg-dark-surface">
          <span className="text-xs font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {t.dashboard.accuracy}
          </span>
          <p className="tabular-nums mt-1 text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
            {dashboardMetrics.totalCorrect} / {dashboardMetrics.totalAnswered} ({dashboardMetrics.accuracy}%)
          </p>
        </div>
        <div className="rounded-lg border border-light-outline bg-light-surface p-4 dark:border-dark-outline dark:bg-dark-surface">
          <span className="text-xs font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {t.dashboard.lessonsCompleted}
          </span>
          <p className="tabular-nums mt-1 text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
            {dashboardMetrics.completedLessons} / {dashboardMetrics.totalLessons}
          </p>
        </div>
        <div className="rounded-lg border border-light-outline bg-light-surface p-4 dark:border-dark-outline dark:bg-dark-surface">
          <span className="text-xs font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {t.dashboard.remainingTopics}
          </span>
          <p className="tabular-nums mt-1 text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
            {dashboardMetrics.remainingTopics}
          </p>
        </div>
      </section>

      {/* Adaptive Recommendation Banner (when repeated mistakes exist) */}
      {adaptiveRec && (
        <section className="flex flex-col gap-3 rounded-xl border border-warning bg-warning-soft p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Target className="mt-0.5 h-5 w-5 shrink-0 text-warning-text" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-warning-text">
                  {t.dashboard.adaptiveRec}
                </span>
                <span className="rounded-full bg-light-surface px-2.5 py-0.5 text-xs font-semibold text-warning-text">
                  Ch {adaptiveRec.chapter} · {adaptiveRec.recommendedDifficulty}
                </span>
              </div>
              <p className="text-sm text-warning-text">
                {lang === 'ar' ? adaptiveRec.reasonAr : adaptiveRec.reasonEn}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              navigate('quiz', {
                chapter: adaptiveRec.chapter,
                topicId: adaptiveRec.topicId,
              })
            }
            className="inline-flex h-10 shrink-0 items-center justify-center rounded bg-light-primary px-4 text-sm font-medium text-light-on-primary transition-opacity hover:opacity-90"
          >
            {t.mistakes.practiceConcept}
          </button>
        </section>
      )}

      {/* Continue Learning + Upcoming Review */}
      <section className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-3">
        <article className="flex flex-col justify-between gap-5 rounded-xl border border-light-outline bg-light-surface p-6 dark:border-dark-outline dark:bg-dark-surface lg:col-span-2">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-light-primary">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{hasAnyProgress ? t.dashboard.resumeStudy : t.dashboard.startStudying}</span>
              </span>
              <span className="tabular-nums text-xs font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
                Ch {nextLessonInfo.chapter.number} · {nextLessonInfo.lesson.section}
              </span>
            </div>
            <h3 className="text-xl font-semibold text-light-on-surface dark:text-dark-on-surface">
              {lang === 'ar' ? nextLessonInfo.lesson.titleAr : nextLessonInfo.lesson.title}
            </h3>
            <p className="max-w-2xl text-sm leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {lang === 'ar'
                ? nextLessonInfo.chapter.overviewAr
                : nextLessonInfo.chapter.overviewEn}
            </p>
          </div>
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-light-outline pt-4 dark:border-dark-outline">
            <span className="tabular-nums text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {nextLessonInfo.lesson.readingMinutes} {t.dashboard.min} ·{' '}
              {nextLessonInfo.lesson.examples.length} {t.learning.workedExamples}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => navigate('code_tracing')}
                className="inline-flex h-9 items-center justify-center rounded border border-light-outline bg-light-surface px-3 text-xs font-medium text-light-on-surface transition-colors hover:bg-light-surface-subtle dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface dark:hover:bg-dark-surface-subtle"
              >
                {t.nav.code_tracing}
              </button>
              <button
                type="button"
                onClick={() =>
                  navigate('lesson_reader', {
                    chapter: nextLessonInfo.chapter.number,
                    lessonId: nextLessonInfo.lesson.id,
                  })
                }
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded bg-light-primary px-4 text-xs font-medium text-light-on-primary transition-opacity hover:opacity-90 dark:bg-dark-primary dark:text-dark-on-primary"
              >
                <span>{t.chapters.openChapter}</span>
                <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </footer>
        </article>

        <article className="flex flex-col justify-between gap-4 rounded-xl border border-light-outline bg-light-surface p-6 dark:border-dark-outline dark:bg-dark-surface">
          <div className="flex flex-col gap-3">
            <h3 className="text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.dashboard.upcomingReview}
            </h3>
            <ul className="divide-y divide-light-outline dark:divide-dark-outline">
              <li className="flex items-center justify-between gap-2 py-2.5">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-light-on-surface dark:text-dark-on-surface">
                    {t.dashboard.flashcardsDue}
                  </span>
                  <span className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {t.courseScope}
                  </span>
                </div>
                <span className="tabular-nums rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-light-primary">
                  {dueFlashcardsCount} {t.dashboard.cards}
                </span>
              </li>
              <li className="flex items-center justify-between gap-2 py-2.5">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-light-on-surface dark:text-dark-on-surface">
                    {t.dashboard.mistakeQueue}
                  </span>
                  <span className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {t.nav.my_mistakes}
                  </span>
                </div>
                <span className="tabular-nums rounded-full bg-error-soft px-2.5 py-0.5 text-xs font-semibold text-error-text">
                  {dashboardMetrics.activeMistakeCount} {t.dashboard.items}
                </span>
              </li>
              <li className="flex items-center justify-between gap-2 py-2.5">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-light-on-surface dark:text-dark-on-surface">
                    {t.dashboard.confusingReview}
                  </span>
                  <span className="font-mono text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted" dir="ltr">
                    {firstPair?.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('confusing_concepts')}
                  className="rounded-full bg-warning-soft px-2.5 py-0.5 text-xs font-semibold text-warning-text"
                >
                  {t.dashboard.review}
                </button>
              </li>
            </ul>
          </div>
          <button
            type="button"
            onClick={() => navigate('flashcards')}
            className="inline-flex h-10 w-full items-center justify-center rounded border border-light-outline bg-light-surface px-4 text-sm font-medium text-light-on-surface transition-colors hover:bg-light-surface-subtle dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface dark:hover:bg-dark-surface-subtle"
          >
            {t.dashboard.startRecall}
          </button>
        </article>
      </section>

      {/* Chapters 1-6 Progress + Diagnostics & Recent Exams */}
      <section className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        <div className="flex flex-col gap-4 rounded-xl border border-light-outline bg-light-surface p-6 dark:border-dark-outline dark:bg-dark-surface lg:col-span-2">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.dashboard.chaptersProgress}
              </h3>
              <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {t.courseSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('chapters')}
              className="text-xs font-medium text-light-primary hover:underline dark:text-dark-primary"
            >
              {t.dashboard.allChapters}
            </button>
          </div>

          <div className="flex flex-col gap-3.5">
            {dashboardMetrics.chapterStats.map((stat) => {
              const ch = CHAPTERS.find((c) => c.number === stat.chapter);
              if (!ch) return null;
              return (
                <button
                  key={stat.chapter}
                  type="button"
                  onClick={() =>
                    navigate('chapter_learning', { chapter: stat.chapter })
                  }
                  className="group flex flex-col gap-1.5 text-start"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="truncate font-medium text-light-on-surface group-hover:text-light-primary dark:text-dark-on-surface dark:group-hover:text-dark-primary">
                      Ch {ch.number}: {lang === 'ar' ? ch.titleAr : ch.title}
                    </span>
                    <span
                      className={`tabular-nums shrink-0 font-semibold ${textColorForPct(stat.mastery)}`}
                    >
                      {stat.mastery}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle">
                    <div
                      className={`h-full rounded-full transition-all duration-surface-enter ${barColorForPct(stat.mastery)}`}
                      style={{ width: `${stat.mastery}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-3 rounded-xl border border-light-outline bg-light-surface p-5 dark:border-dark-outline dark:bg-dark-surface">
            <h3 className="text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.dashboard.topicDiagnostics}
            </h3>

            {!hasAnyAttempts ? (
              <p className="text-xs leading-relaxed text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {t.dashboard.noDataYet}
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                <div>
                  <span className="text-xs font-semibold text-error-text dark:text-error">
                    {t.dashboard.weakestChapters}
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {dashboardMetrics.weakestChapters.map((ch) => (
                      <button
                        key={`w-ch-${ch.chapter}`}
                        type="button"
                        onClick={() => navigate('chapter_learning', { chapter: ch.chapter })}
                        className="tabular-nums rounded-full bg-error-soft px-2.5 py-0.5 text-xs font-medium text-error-text"
                      >
                        Ch {ch.chapter} ({ch.mastery}%)
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-semibold text-success-text dark:text-success">
                    {t.dashboard.strongestChapters}
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {dashboardMetrics.strongestChapters.map((ch) => (
                      <button
                        key={`s-ch-${ch.chapter}`}
                        type="button"
                        onClick={() => navigate('chapter_learning', { chapter: ch.chapter })}
                        className="tabular-nums rounded-full bg-success-soft px-2.5 py-0.5 text-xs font-medium text-success-text"
                      >
                        Ch {ch.chapter} ({ch.mastery}%)
                      </button>
                    ))}
                  </div>
                </div>

                {dashboardMetrics.weakestTopics.length > 0 && (
                  <div className="border-t border-light-outline pt-2.5 dark:border-dark-outline">
                    <span className="text-xs font-semibold text-error-text dark:text-error">
                      {t.dashboard.weakestTopics}
                    </span>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {dashboardMetrics.weakestTopics.map((topic) => (
                        <button
                          key={topic.topicId}
                          type="button"
                          onClick={() =>
                            navigate('quiz', {
                              chapter: topic.chapter,
                              topicId: topic.topicId,
                            })
                          }
                          className="tabular-nums rounded-full bg-error-soft px-2.5 py-0.5 text-xs font-medium text-error-text"
                        >
                          {topic.topicTitle} ({topic.accuracy}%)
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {dashboardMetrics.strongestTopics.length > 0 && (
                  <div>
                    <span className="text-xs font-semibold text-success-text dark:text-success">
                      {t.dashboard.strongestTopics}
                    </span>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {dashboardMetrics.strongestTopics.map((topic) => (
                        <span
                          key={topic.topicId}
                          className="tabular-nums rounded-full bg-success-soft px-2.5 py-0.5 text-xs font-medium text-success-text"
                        >
                          {topic.topicTitle} ({topic.accuracy}%)
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-light-outline bg-light-surface p-5 dark:border-dark-outline dark:bg-dark-surface">
            <h3 className="text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.dashboard.recentExams}
            </h3>
            {dashboardMetrics.recentExams.length === 0 ? (
              <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {t.dashboard.noExamsYet}
              </p>
            ) : (
              <ul className="divide-y divide-light-outline dark:divide-dark-outline">
                {dashboardMetrics.recentExams.map((exam) => (
                  <li key={exam.id} className="py-2 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() =>
                        navigate('exam_results', { examResultId: exam.id })
                      }
                      className="flex w-full items-center justify-between gap-2 text-start hover:opacity-80"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-light-on-surface dark:text-dark-on-surface">
                          {exam.title}
                        </p>
                        <p className="tabular-nums text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                          {exam.score}/{exam.total} · {exam.grade}
                        </p>
                      </div>
                      <span
                        className={`tabular-nums shrink-0 text-sm font-semibold ${textColorForPct(exam.percentage)}`}
                      >
                        {exam.percentage}%
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
