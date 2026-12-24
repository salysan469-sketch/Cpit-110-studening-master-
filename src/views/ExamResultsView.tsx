import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Clock,
  RotateCcw,
  AlertTriangle,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { getQuestionById } from '../data/questions.ts';
import { OFFICIAL_CHAPTERS } from '../lib/mastery.ts';
import { CodeBlock } from '../components/CodeBlock.tsx';
import type { ChapterNumber } from '../types/index.ts';

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ExamResultsView() {
  const { state, routeParams, lang, t, navigate } = useApp();
  const isAr = lang === 'ar';
  const [filterMode, setFilterMode] = useState<'all' | 'incorrect'>('all');
  const [expandedAll, setExpandedAll] = useState(true);

  const result = useMemo(() => {
    if (routeParams.examResultId) {
      return state.examHistory.find((r) => r.id === routeParams.examResultId) ?? state.examHistory[0];
    }
    return state.examHistory[0];
  }, [routeParams.examResultId, state.examHistory]);

  const chapterPerformance = useMemo(() => {
    if (!result) return [];
    const map = new Map<ChapterNumber, { chapter: ChapterNumber; correct: number; total: number }>();
    for (const qId of result.questionIds) {
      const q = getQuestionById(qId);
      if (!q || !OFFICIAL_CHAPTERS.includes(q.chapter)) continue;
      const entry = map.get(q.chapter) ?? { chapter: q.chapter, correct: 0, total: 0 };
      entry.total += 1;
      if (result.answers[qId] === q.correctAnswer) entry.correct += 1;
      map.set(q.chapter, entry);
    }
    return Array.from(map.values()).sort((a, b) => a.chapter - b.chapter);
  }, [result]);

  if (!result) {
    return (
      <div className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-8 text-center flex flex-col items-center gap-4">
        <p className="text-[15px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
          {isAr
            ? 'لا توجد نتائج اختبارات محفوظة حتى الآن.'
            : 'No saved exam results yet. Complete an exam first to view detailed analysis.'}
        </p>
        <button
          type="button"
          onClick={() => navigate('exam_simulator')}
          className="min-h-[44px] px-5 py-2.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[14px] font-medium"
        >
          {t.exam.title}
        </button>
      </div>
    );
  }

  const incorrectCount = result.total - result.score;
  const incorrectIds = result.questionIds.filter((qId) => {
    const q = getQuestionById(qId);
    return q && result.answers[qId] !== q.correctAnswer;
  });

  const reviewIds = filterMode === 'incorrect' ? incorrectIds : result.questionIds;

  return (
    <div className="flex flex-col gap-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('exam_simulator')}
            className="w-10 h-10 rounded-lg border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface flex items-center justify-center text-light-on-surface-muted dark:text-dark-on-surface-muted hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle"
            aria-label={t.exam.title}
          >
            <ArrowLeft className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
          </button>
          <div>
            <h1 className="text-[22px] sm:text-[26px] font-bold text-light-on-surface dark:text-dark-on-surface">
              {t.results.title}
            </h1>
            <p className="text-[13px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {result.title}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {incorrectIds.length > 0 && (
            <button
              type="button"
              onClick={() => navigate('quiz', { questionIds: incorrectIds })}
              className="min-h-[42px] px-4 py-2 rounded-lg border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle"
            >
              {t.results.reviewMistakes} ({incorrectIds.length})
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate('exam_simulator')}
            className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-medium hover:opacity-90"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.results.retakeExam}</span>
          </button>
        </div>
      </div>

      {/* Score Hero Grid */}
      <section className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
        <div className="flex flex-col gap-1">
          <span className="text-[12px] font-semibold text-light-primary dark:text-dark-primary uppercase tracking-wide">
            {t.results.finalScore}
          </span>
          <p className="text-[36px] leading-tight font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {result.percentage}%
          </p>
          <span className="text-[13px] text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
            {result.score} / {result.total} • {isAr ? 'التقدير' : 'Grade'}: {result.grade}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-success-soft flex flex-col gap-1">
          <span className="text-[12px] font-medium text-success-text inline-flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {t.results.correct}
          </span>
          <span className="text-[26px] font-bold text-success-text tabular-nums">
            {result.score}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-error-soft flex flex-col gap-1">
          <span className="text-[12px] font-medium text-error-text inline-flex items-center gap-1">
            <XCircle className="w-3.5 h-3.5" />
            {t.results.incorrect}
          </span>
          <span className="text-[26px] font-bold text-error-text tabular-nums">
            {incorrectCount}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-light-surface-subtle dark:bg-dark-surface-subtle flex flex-col gap-1">
          <span className="text-[12px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {t.results.timeTaken}
          </span>
          <span className="text-[26px] font-bold font-code text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {formatDuration(result.durationSeconds)}
          </span>
        </div>
      </section>

      {/* Chapter Performance & Weak Topics */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 flex flex-col gap-4">
          <h2 className="text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            {t.results.chapterPerf}
          </h2>
          <div className="flex flex-col gap-3">
            {chapterPerformance.map((cp) => {
              const pct = cp.total > 0 ? Math.round((cp.correct / cp.total) * 100) : 0;
              const barColor = pct >= 85 ? 'bg-success' : pct >= 60 ? 'bg-accent' : 'bg-error';
              return (
                <div key={cp.chapter} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="font-medium text-light-on-surface dark:text-dark-on-surface">
                      {isAr ? `الفصل ${cp.chapter}` : `Chapter ${cp.chapter}`}
                    </span>
                    <span className="tabular-nums font-semibold text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {cp.correct}/{cp.total} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle overflow-hidden">
                    <div
                      className={`h-full rounded-full ${barColor}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 flex flex-col gap-4">
          <h2 className="text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            {t.results.weakTopics}
          </h2>
          {result.weakTopics.length === 0 ? (
            <div className="p-4 rounded-xl bg-success-soft text-success-text text-[14px] font-medium">
              {isAr
                ? 'أداء ممتاز! لم يتم تسجيل أي موضوع ضعيف في هذا الاختبار.'
                : 'Perfect accuracy! No weak topics were identified in this exam.'}
            </div>
          ) : (
            <ul className="flex flex-col gap-2">
              {result.weakTopics.map((wt) => (
                <li
                  key={wt.topicId}
                  className="p-3 rounded-lg bg-light-surface-subtle dark:bg-dark-surface-subtle flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                      {wt.topicTitle}
                    </p>
                    <p className="text-[12px] text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
                      {isAr
                        ? `الفصل ${wt.chapter} • أخطأت في ${wt.missed} من ${wt.total}`
                        : `Ch ${wt.chapter} • Missed ${wt.missed} of ${wt.total}`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('quiz', { chapter: wt.chapter, topicId: wt.topicId })}
                    className="min-h-[34px] px-3 py-1 rounded-lg bg-primary-soft dark:bg-accent/20 text-light-primary dark:text-dark-primary text-[12px] font-semibold shrink-0"
                  >
                    {isAr ? 'تدرب' : 'Practice'}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Full Post-Submission Review */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            {t.results.fullReview}
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-[13px] font-medium tabular-nums ${
                filterMode === 'all'
                  ? 'bg-primary-soft border-accent text-light-primary dark:bg-accent/20 dark:text-dark-primary'
                  : 'border-light-outline dark:border-dark-outline text-light-on-surface-muted dark:text-dark-on-surface-muted'
              }`}
            >
              {isAr ? `الكل (${result.total})` : `All (${result.total})`}
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('incorrect')}
              className={`min-h-[36px] px-3 py-1.5 rounded-lg border text-[13px] font-medium tabular-nums ${
                filterMode === 'incorrect'
                  ? 'bg-error-soft border-error text-error-text dark:text-error'
                  : 'border-light-outline dark:border-dark-outline text-light-on-surface-muted dark:text-dark-on-surface-muted'
              }`}
            >
              {isAr ? `الخاطئة فقط (${incorrectIds.length})` : `Incorrect (${incorrectIds.length})`}
            </button>
            <button
              type="button"
              onClick={() => setExpandedAll((v) => !v)}
              className="min-h-[36px] inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-light-outline dark:border-dark-outline text-[13px] text-light-on-surface-muted dark:text-dark-on-surface-muted"
            >
              {expandedAll ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              <span>{expandedAll ? (isAr ? 'طي الشروحات' : 'Hide Details') : (isAr ? 'عرض الشروحات' : 'Show Details')}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {reviewIds.map((qId) => {
            const q = getQuestionById(qId);
            if (!q) return null;
            const userAns = result.answers[qId] ?? null;
            const isCorrect = userAns === q.correctAnswer;
            const idx = result.questionIds.indexOf(qId) + 1;

            return (
              <article
                key={q.id}
                className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 flex flex-col gap-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[13px] font-semibold tabular-nums text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      Q{idx}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[12px] font-semibold ${
                        isCorrect
                          ? 'bg-success-soft text-success-text'
                          : 'bg-error-soft text-error-text'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5" />
                      )}
                      {isCorrect ? t.results.correct : t.results.incorrect}
                    </span>
                    <span className="text-[12px] px-2 py-0.5 rounded bg-light-surface-subtle dark:bg-dark-surface-subtle text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {isAr ? `الفصل ${q.chapter}` : `Ch ${q.chapter}`} • {q.topicTitle}
                    </span>
                  </div>
                  {q.needsReview && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded bg-warning-soft text-warning-text">
                      <AlertTriangle className="w-3 h-3" />
                      {isAr ? 'مُعلّم للمراجعة' : 'Flagged for review'}
                    </span>
                  )}
                </div>

                <p className="text-[15px] font-medium text-light-on-surface dark:text-dark-on-surface whitespace-pre-line">
                  {isAr && q.promptAr ? q.promptAr : q.prompt}
                </p>

                {q.code && <CodeBlock code={q.code} showLineNumbers compact />}

                <div className="flex flex-wrap gap-3 text-[13px]">
                  <span className="px-3 py-1 rounded-lg bg-light-surface-subtle dark:bg-dark-surface-subtle text-light-on-surface dark:text-dark-on-surface">
                    {t.results.yourAnswer}:{' '}
                    <strong className="font-code">{userAns ?? t.results.noAnswer}</strong>
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-success-soft text-success-text">
                    {t.results.correctAnswer}: <strong className="font-code">{q.correctAnswer}</strong>
                  </span>
                </div>

                {expandedAll && (
                  <div className="flex flex-col gap-3 pt-3 border-t border-light-outline dark:border-dark-outline">
                    <div className="text-[13.5px] leading-relaxed text-light-on-surface dark:text-dark-on-surface">
                      <p dir={isAr ? 'rtl' : 'ltr'}>
                        {isAr ? q.explanationAr : q.explanation}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-1.5">
                      {q.options.map((opt) => {
                        const isAns = opt.letter === q.correctAnswer;
                        const isUser = opt.letter === userAns;
                        const optExp = isAr
                          ? q.optionExplanationsAr?.[opt.letter] ?? q.optionExplanations[opt.letter]
                          : q.optionExplanations[opt.letter];
                        return (
                          <div
                            key={opt.letter}
                            className={`p-2.5 rounded-lg border text-[12.5px] flex flex-col gap-0.5 ${
                              isAns
                                ? 'bg-success-soft/70 border-success/40 text-light-on-surface dark:text-dark-on-surface'
                                : isUser
                                  ? 'bg-error-soft/70 border-error/40 text-light-on-surface dark:text-dark-on-surface'
                                  : 'bg-light-surface-subtle/60 dark:bg-dark-surface-subtle/60 border-light-outline dark:border-dark-outline text-light-on-surface-muted dark:text-dark-on-surface-muted'
                            }`}
                          >
                            <div className="font-semibold flex items-center gap-2">
                              <span className="font-code">{opt.letter}.</span>
                              <span dir="ltr" className={opt.isCode ? 'font-code' : ''}>
                                {opt.text}
                              </span>
                            </div>
                            {optExp && (
                              <span className="text-[12px] opacity-90">{optExp}</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
