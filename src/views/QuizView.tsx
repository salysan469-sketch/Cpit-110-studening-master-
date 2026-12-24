import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Terminal,
  XCircle,
} from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock.tsx';
import { ALL_QUESTIONS, filterQuestions } from '../data/questions.ts';
import { useApp } from '../context/AppContext.tsx';
import type {
  ChapterNumber,
  Difficulty,
  OptionLetter,
  Question,
  QuestionSource,
} from '../types/index.ts';

function shuffleQuestions(list: Question[]): Question[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function QuizView() {
  const { routeParams, lang, t, navigate, recordAttempt } = useApp();

  const [chapterFilter, setChapterFilter] = useState<ChapterNumber | 'ALL'>(
    routeParams.chapter ?? 'ALL'
  );
  const [sourceFilter, setSourceFilter] = useState<QuestionSource | 'ALL'>(
    routeParams.sourceFilter ?? 'ALL'
  );
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'ALL'>('ALL');
  const [topicFilter, setTopicFilter] = useState<string | undefined>(routeParams.topicId);

  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [inSession, setInSession] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<OptionLetter | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionWrong, setSessionWrong] = useState(0);
  const [sessionDone, setSessionDone] = useState(false);
  const [isRetryMode, setIsRetryMode] = useState(false);

  useEffect(() => {
    if (routeParams.questionIds && routeParams.questionIds.length > 0) {
      const targeted = routeParams.questionIds
        .map((id) => ALL_QUESTIONS.find((q) => q.id === id))
        .filter((q): q is Question => Boolean(q));
      if (targeted.length > 0) {
        setSessionQuestions(targeted);
        setCurrentIndex(0);
        setSelected(null);
        setSubmitted(false);
        setSessionCorrect(0);
        setSessionWrong(0);
        setSessionDone(false);
        setIsRetryMode(true);
        setInSession(true);
        return;
      }
    }

    if (routeParams.chapter || routeParams.topicId || routeParams.sourceFilter) {
      const ch = routeParams.chapter ?? 'ALL';
      const src = routeParams.sourceFilter ?? 'ALL';
      setChapterFilter(ch);
      setSourceFilter(src);
      setTopicFilter(routeParams.topicId);
    }
  }, [routeParams.questionIds, routeParams.chapter, routeParams.topicId, routeParams.sourceFilter]);

  const matchedQuestions = filterQuestions({
    chapters: chapterFilter === 'ALL' ? undefined : [chapterFilter],
    source: sourceFilter,
    difficulty: difficultyFilter,
    topicId: topicFilter,
  });

  const startSession = (list: Question[], retry = false) => {
    if (list.length === 0) return;
    setSessionQuestions(retry ? list : shuffleQuestions(list));
    setCurrentIndex(0);
    setSelected(null);
    setSubmitted(false);
    setSessionCorrect(0);
    setSessionWrong(0);
    setSessionDone(false);
    setIsRetryMode(retry);
    setInSession(true);
  };

  const currentQuestion = sessionQuestions[currentIndex];
  const ForwardIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const handleSubmit = () => {
    if (!selected || !currentQuestion || submitted) return;
    const isRight = selected === currentQuestion.correctAnswer;
    recordAttempt(
      currentQuestion,
      selected,
      isRetryMode ? 'mistake_retry' : 'quiz'
    );
    if (isRight) setSessionCorrect((c) => c + 1);
    else setSessionWrong((w) => w + 1);
    setSubmitted(true);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= sessionQuestions.length) {
      setSessionDone(true);
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelected(null);
    setSubmitted(false);
  };

  if (!inSession) {
    return (
      <div className="surface-enter mx-auto flex w-full max-w-3xl flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-semibold tracking-tight text-light-on-surface dark:text-dark-on-surface">
            {t.quiz.title}
          </h2>
          <p className="text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {t.quiz.subtitle}
          </p>
        </div>

        <section className="flex flex-col gap-5 rounded-xl border border-light-outline bg-light-surface p-6 dark:border-dark-outline dark:bg-dark-surface">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <label className="flex flex-col gap-1.5 text-xs font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <span>{t.quiz.filterChapter}</span>
              <select
                value={chapterFilter}
                onChange={(e) => {
                  const v = e.target.value;
                  setTopicFilter(undefined);
                  setChapterFilter(v === 'ALL' ? 'ALL' : (Number(v) as ChapterNumber));
                }}
                className="h-10 rounded-lg border border-light-outline bg-light-surface px-3 text-sm text-light-on-surface dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface"
              >
                <option value="ALL">{t.quiz.allChapters}</option>
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {lang === 'ar' ? `الفصل ${n}` : `Chapter ${n}`}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <span>{t.quiz.filterSource}</span>
              <select
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value as QuestionSource | 'ALL')}
                className="h-10 rounded-lg border border-light-outline bg-light-surface px-3 text-sm text-light-on-surface dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface"
              >
                <option value="ALL">{t.quiz.allSources}</option>
                <option value="ORIGINAL_UNIVERSITY">{t.quiz.originalOnly}</option>
                <option value="AI_GENERATED">{t.quiz.generatedOnly}</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-xs font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <span>{t.quiz.filterDifficulty}</span>
              <select
                value={difficultyFilter}
                onChange={(e) =>
                  setDifficultyFilter(e.target.value as Difficulty | 'ALL')
                }
                className="h-10 rounded-lg border border-light-outline bg-light-surface px-3 text-sm text-light-on-surface dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface"
              >
                <option value="ALL">{t.quiz.allDifficulties}</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
                <option value="Expert">Expert</option>
              </select>
            </label>
          </div>

          {topicFilter && (
            <div className="flex items-center justify-between gap-2 rounded-lg border border-primary-border bg-primary-soft px-3.5 py-2 text-xs text-light-primary">
              <span>Topic filter active: {topicFilter}</span>
              <button
                type="button"
                onClick={() => setTopicFilter(undefined)}
                className="font-semibold hover:underline"
              >
                Clear
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-light-outline pt-4 dark:border-dark-outline">
            <span className="tabular-nums text-sm font-medium text-light-on-surface dark:text-dark-on-surface">
              {matchedQuestions.length} {t.chapters.qs}
            </span>
            <button
              type="button"
              disabled={matchedQuestions.length === 0}
              onClick={() => startSession(matchedQuestions)}
              className="inline-flex h-10 items-center justify-center rounded bg-light-primary px-5 text-sm font-medium text-light-on-primary transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-dark-primary dark:text-dark-on-primary"
            >
              {t.quiz.startSession}
            </button>
          </div>

          {matchedQuestions.length === 0 && (
            <p className="text-xs text-error-text dark:text-error">{t.quiz.noMatches}</p>
          )}
        </section>
      </div>
    );
  }

  if (sessionDone) {
    const total = sessionCorrect + sessionWrong;
    const pct = total > 0 ? Math.round((sessionCorrect / total) * 100) : 0;
    return (
      <div className="surface-enter mx-auto flex w-full max-w-2xl flex-col gap-5">
        <article className="flex flex-col items-center gap-4 rounded-xl border border-light-outline bg-light-surface p-8 text-center dark:border-dark-outline dark:bg-dark-surface">
          <CheckCircle2 className="h-10 w-10 text-success" aria-hidden="true" />
          <h2 className="text-2xl font-semibold text-light-on-surface dark:text-dark-on-surface">
            {t.quiz.sessionComplete}
          </h2>
          <p className="tabular-nums text-4xl font-bold text-light-primary dark:text-dark-primary">
            {pct}%
          </p>
          <p className="tabular-nums text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {sessionCorrect} / {total} {t.results.correct}
          </p>
          {sessionWrong > 0 && (
            <p className="rounded-full bg-error-soft px-3 py-1 text-xs font-medium text-error-text">
              {t.quiz.mistakesSaved}
            </p>
          )}
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => startSession(sessionQuestions, isRetryMode)}
              className="inline-flex h-10 items-center gap-1.5 rounded bg-light-primary px-4 text-sm font-medium text-light-on-primary hover:opacity-90 dark:bg-dark-primary dark:text-dark-on-primary"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t.quiz.restartQuiz}</span>
            </button>
            <button
              type="button"
              onClick={() => setInSession(false)}
              className="inline-flex h-10 items-center rounded border border-light-outline px-4 text-sm font-medium text-light-on-surface hover:bg-light-surface-subtle dark:border-dark-outline dark:text-dark-on-surface dark:hover:bg-dark-surface-subtle"
            >
              {t.quiz.backToFilters}
            </button>
            {sessionWrong > 0 && (
              <button
                type="button"
                onClick={() => navigate('my_mistakes')}
                className="inline-flex h-10 items-center rounded border border-error bg-error-soft px-4 text-sm font-medium text-error-text"
              >
                {t.nav.my_mistakes}
              </button>
            )}
          </div>
        </article>
      </div>
    );
  }

  if (!currentQuestion) return null;

  const progressPct = Math.round(
    ((currentIndex + (submitted ? 1 : 0)) / sessionQuestions.length) * 100
  );
  const isCorrect = submitted && selected === currentQuestion.correctAnswer;
  const wrongOptions = currentQuestion.options.filter(
    (opt) => opt.letter !== currentQuestion.correctAnswer
  );

  return (
    <div className="surface-enter mx-auto flex w-full max-w-3xl flex-col gap-5">
      {/* Top Progress Strip */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 text-xs font-medium">
          <span className="tabular-nums text-light-on-surface dark:text-dark-on-surface">
            {t.quiz.questionOf} {currentIndex + 1} {t.quiz.of}{' '}
            {sessionQuestions.length}
          </span>
          <div className="flex items-center gap-3">
            <span className="tabular-nums text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {progressPct}%
            </span>
            <button
              type="button"
              onClick={() => setInSession(false)}
              className="text-light-primary hover:underline dark:text-dark-primary"
            >
              {t.quiz.backToFilters}
            </button>
          </div>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle">
          <div
            className="h-full rounded-full bg-accent transition-all duration-surface-enter"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Single Question Card */}
      <article className="flex flex-col gap-5 rounded-xl border border-light-outline bg-light-surface p-6 dark:border-dark-outline dark:bg-dark-surface lg:p-8">
        <header className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-light-primary">
              Ch {currentQuestion.chapter} · {currentQuestion.topicTitle}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                currentQuestion.source === 'ORIGINAL_UNIVERSITY'
                  ? 'bg-success-soft text-success-text'
                  : 'bg-secondary-soft text-light-primary'
              }`}
            >
              {currentQuestion.source === 'ORIGINAL_UNIVERSITY'
                ? t.quiz.originalTag
                : t.quiz.generatedTag}
            </span>
            {currentQuestion.needsReview && (
              <span className="inline-flex items-center gap-1 rounded-full bg-warning-soft px-2.5 py-0.5 text-xs font-semibold text-warning-text">
                <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                {t.quiz.needsReview}
              </span>
            )}
          </div>
          <span className="rounded-full bg-warning-soft px-2.5 py-0.5 text-xs font-semibold text-warning-text">
            {currentQuestion.difficulty}
          </span>
        </header>

        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold leading-snug text-light-on-surface dark:text-dark-on-surface">
            {lang === 'ar' && currentQuestion.promptAr
              ? currentQuestion.promptAr
              : currentQuestion.prompt}
          </h2>
          {lang === 'ar' && currentQuestion.promptAr && (
            <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted" dir="ltr">
              {currentQuestion.prompt}
            </p>
          )}
          {currentQuestion.code && <CodeBlock code={currentQuestion.code} compact />}
        </div>

        {/* Options - NEVER reveal answer or explanation before submit */}
        <div role="radiogroup" aria-label="Answer choices" className="flex flex-col gap-2.5">
          {currentQuestion.options.map((opt) => {
            const isChosen = selected === opt.letter;
            const isCorrectOpt = opt.letter === currentQuestion.correctAnswer;

            let optionClasses =
              'border-light-outline bg-light-surface hover:border-accent dark:border-dark-outline dark:bg-dark-surface';
            if (submitted) {
              if (isCorrectOpt) {
                optionClasses = 'border-success bg-success-soft text-success-text';
              } else if (isChosen && !isCorrectOpt) {
                optionClasses = 'border-error bg-error-soft text-error-text';
              } else {
                optionClasses =
                  'border-light-outline bg-light-surface opacity-70 dark:border-dark-outline dark:bg-dark-surface';
              }
            } else if (isChosen) {
              optionClasses = 'border-accent bg-primary-soft';
            }

            return (
              <button
                key={opt.letter}
                type="button"
                disabled={submitted}
                aria-pressed={isChosen}
                onClick={() => !submitted && setSelected(opt.letter)}
                className={`flex w-full items-start justify-between gap-3 rounded-lg border p-3.5 text-start transition-colors duration-state-change ${optionClasses}`}
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-light-outline-strong text-xs font-semibold dark:border-dark-outline-strong">
                    {opt.letter}
                  </span>
                  <span
                    className={
                      opt.isCode
                        ? 'whitespace-pre-wrap font-mono text-xs leading-relaxed text-light-on-surface dark:text-dark-on-surface'
                        : 'text-sm leading-relaxed text-light-on-surface dark:text-dark-on-surface'
                    }
                    dir={opt.isCode ? 'ltr' : undefined}
                  >
                    {opt.text}
                  </span>
                </div>
                {submitted && isCorrectOpt && (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                )}
                {submitted && isChosen && !isCorrectOpt && (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-error" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Post-Submission Full Explanation Panel */}
        {submitted && (
          <section
            className={`flex flex-col gap-4 rounded-xl border p-5 ${
              isCorrect
                ? 'border-success bg-success-soft'
                : 'border-error bg-error-soft'
            }`}
          >
            <div className="flex items-center gap-2">
              {isCorrect ? (
                <CheckCircle2 className="h-5 w-5 text-success-text" aria-hidden="true" />
              ) : (
                <XCircle className="h-5 w-5 text-error-text" aria-hidden="true" />
              )}
              <h3
                className={`text-base font-semibold ${
                  isCorrect ? 'text-success-text' : 'text-error-text'
                }`}
              >
                {isCorrect
                  ? `${t.quiz.correctTitle} (${currentQuestion.correctAnswer})`
                  : `${t.quiz.incorrectTitle} ${currentQuestion.correctAnswer}`}
              </h3>
            </div>

            {currentQuestion.needsReview && currentQuestion.reviewNote && (
              <p className="rounded-lg border border-warning bg-warning-soft px-3 py-2 text-xs text-warning-text">
                {currentQuestion.reviewNote}
              </p>
            )}

            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-light-on-surface">
                {t.quiz.whyCorrect}
              </span>
              <p className="text-sm leading-relaxed text-light-on-surface">
                {lang === 'ar' ? currentQuestion.explanationAr : currentQuestion.explanation}
              </p>
            </div>

            <div className="flex flex-col gap-1.5 border-t border-light-outline/60 pt-3">
              <span className="text-xs font-semibold text-light-on-surface">
                {t.quiz.whyOthersWrong}
              </span>
              <ul className="space-y-1.5 text-xs text-light-on-surface">
                {wrongOptions.map((opt) => {
                  const reason =
                    (lang === 'ar'
                      ? currentQuestion.optionExplanationsAr?.[opt.letter]
                      : undefined) ??
                    currentQuestion.optionExplanations[opt.letter] ??
                    'Incorrect option.';
                  return (
                    <li key={opt.letter}>
                      <span className="font-semibold">{opt.letter}:</span> {reason}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-light-outline/60 pt-3 text-xs">
              <span className="text-light-on-surface">
                <strong>{t.quiz.conceptTested}:</strong>{' '}
                {lang === 'ar'
                  ? currentQuestion.conceptTestedAr
                  : currentQuestion.conceptTested}
              </span>
              {currentQuestion.traceExerciseId && (
                <button
                  type="button"
                  onClick={() =>
                    navigate('code_tracing', { traceId: currentQuestion.traceExerciseId })
                  }
                  className="inline-flex items-center gap-1 font-semibold text-light-primary hover:underline"
                >
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.quiz.traceLink}</span>
                </button>
              )}
            </div>
          </section>
        )}

        {/* Footer Controls */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-light-outline pt-4 dark:border-dark-outline">
          <span className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {submitted ? '' : t.quiz.selectHint}
          </span>
          {!submitted ? (
            <button
              type="button"
              disabled={!selected}
              onClick={handleSubmit}
              className="inline-flex h-10 items-center justify-center rounded bg-light-primary px-5 text-sm font-medium text-light-on-primary transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-dark-primary dark:text-dark-on-primary"
            >
              {t.quiz.submitAnswer}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded bg-light-primary px-5 text-sm font-medium text-light-on-primary transition-opacity hover:opacity-90 dark:bg-dark-primary dark:text-dark-on-primary"
            >
              <span>
                {currentIndex + 1 >= sessionQuestions.length
                  ? t.quiz.finishQuiz
                  : t.quiz.nextQuestion}
              </span>
              <ForwardIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </footer>
      </article>
    </div>
  );
}
