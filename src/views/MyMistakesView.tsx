import { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  BookOpen,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { getQuestionById } from '../data/questions.ts';
import { OFFICIAL_CHAPTERS } from '../lib/mastery.ts';
import { CodeBlock } from '../components/CodeBlock.tsx';

export function MyMistakesView() {
  const { state, lang, t, markExplanationViewed, navigate } = useApp();
  const isAr = lang === 'ar';

  const [tab, setTab] = useState<'active' | 'resolved'>('active');
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const allRecords = useMemo(
    () =>
      Object.values(state.mistakes)
        .filter((m) => OFFICIAL_CHAPTERS.includes(m.chapter) && getQuestionById(m.questionId))
        .sort((a, b) => b.wrongCount - a.wrongCount || b.lastWrongAt.localeCompare(a.lastWrongAt)),
    [state.mistakes]
  );

  const activeRecords = useMemo(() => allRecords.filter((m) => !m.resolved), [allRecords]);
  const resolvedRecords = useMemo(() => allRecords.filter((m) => m.resolved), [allRecords]);
  const visibleRecords = tab === 'active' ? activeRecords : resolvedRecords;

  const weakestTopic = useMemo(() => {
    if (activeRecords.length === 0) return '—';
    const counts = new Map<string, number>();
    for (const r of activeRecords) {
      counts.set(r.conceptTested, (counts.get(r.conceptTested) ?? 0) + r.wrongCount);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '—';
  }, [activeRecords]);

  const improvementRate = useMemo(() => {
    if (allRecords.length === 0) return 0;
    return Math.round((resolvedRecords.length / allRecords.length) * 100);
  }, [allRecords.length, resolvedRecords.length]);

  const toggleExplanation = (questionId: string) => {
    const willExpand = !expandedIds.includes(questionId);
    setExpandedIds((prev) =>
      willExpand ? [...prev, questionId] : prev.filter((id) => id !== questionId)
    );
    // Explicitly records explanationViewed WITHOUT deleting or resolving the mistake
    if (willExpand) {
      markExplanationViewed(questionId);
    }
  };

  return (
    <div className="flex flex-col gap-6 pb-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-[24px] sm:text-[28px] font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface">
            {t.mistakes.title}
          </h1>
          <p className="text-[14px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {t.mistakes.subtitle}
          </p>
        </div>

        {activeRecords.length > 0 && (
          <button
            type="button"
            onClick={() =>
              navigate('quiz', { questionIds: activeRecords.map((r) => r.questionId) })
            }
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[14px] font-medium hover:opacity-90"
          >
            <RotateCcw className="w-4 h-4" />
            <span>
              {t.mistakes.retryAll} ({activeRecords.length})
            </span>
          </button>
        )}
      </header>

      {/* KPI Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 flex flex-col gap-1">
          <span className="text-[12px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted inline-flex items-center gap-1.5">
            <AlertCircle className="w-4 h-4 text-error" />
            {t.mistakes.activeMistakes}
          </span>
          <span className="text-[28px] font-bold text-error-text dark:text-error tabular-nums">
            {activeRecords.length}
          </span>
        </div>

        <div className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 flex flex-col gap-1">
          <span className="text-[12px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted inline-flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-light-primary dark:text-dark-primary" />
            {t.mistakes.weakestTopic}
          </span>
          <span className="text-[18px] font-semibold text-light-on-surface dark:text-dark-on-surface leading-snug">
            {weakestTopic}
          </span>
        </div>

        <div className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 flex flex-col gap-1">
          <span className="text-[12px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted inline-flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-success" />
            {isAr ? 'معدل التحسن' : 'Improvement Rate'}
          </span>
          <span className="text-[28px] font-bold text-success-text dark:text-success tabular-nums">
            {improvementRate}%
          </span>
        </div>
      </section>

      {/* Active / Resolved Tabs */}
      <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-light-surface-subtle dark:bg-dark-surface-subtle border border-light-outline dark:border-dark-outline w-fit">
        <button
          type="button"
          onClick={() => setTab('active')}
          className={`min-h-[38px] px-4 py-1.5 rounded-lg text-[13px] font-semibold tabular-nums transition-colors ${
            tab === 'active'
              ? 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline'
              : 'text-light-on-surface-muted dark:text-dark-on-surface-muted'
          }`}
        >
          {t.mistakes.activeMistakes} ({activeRecords.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('resolved')}
          className={`min-h-[38px] px-4 py-1.5 rounded-lg text-[13px] font-semibold tabular-nums transition-colors ${
            tab === 'resolved'
              ? 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline'
              : 'text-light-on-surface-muted dark:text-dark-on-surface-muted'
          }`}
        >
          {t.mistakes.resolvedMistakes} ({resolvedRecords.length})
        </button>
      </div>

      {/* Mistakes List */}
      {visibleRecords.length === 0 ? (
        <div className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-8 text-center flex flex-col items-center gap-3">
          <CheckCircle2 className="w-8 h-8 text-success" />
          <p className="text-[15px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {tab === 'active'
              ? t.mistakes.empty
              : isAr
                ? 'لا توجد أخطاء محلولة بعد. أعد حل الأسئلة الخاطئة بشكل صحيح مرتين متتاليتين لنقلها هنا.'
                : 'No resolved mistakes yet. Answer a missed question correctly consistently to move it here.'}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {visibleRecords.map((rec) => {
            const q = getQuestionById(rec.questionId);
            if (!q) return null;
            const isExpanded = expandedIds.includes(rec.questionId);
            const isRepeated = rec.wrongCount >= 2;

            return (
              <article
                key={rec.questionId}
                className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 flex flex-col gap-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded text-[12px] font-semibold tabular-nums ${
                        rec.resolved
                          ? 'bg-success-soft text-success-text'
                          : isRepeated
                            ? 'bg-error-soft text-error-text'
                            : 'bg-warning-soft text-warning-text'
                      }`}
                    >
                      {rec.resolved
                        ? t.mistakes.resolvedBadge
                        : isRepeated
                          ? `${t.mistakes.repeatedBadge} (${rec.wrongCount}×)`
                          : `${t.mistakes.missed} ${rec.wrongCount}×`}
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-primary-soft dark:bg-accent/15 text-light-primary dark:text-dark-primary text-[12px] font-medium">
                      {isAr ? `الفصل ${rec.chapter}` : `Chapter ${rec.chapter}`} • {q.topicTitle}
                    </span>
                    {rec.explanationViewed && (
                      <span className="px-2 py-0.5 rounded bg-light-surface-subtle dark:bg-dark-surface-subtle text-light-on-surface-muted dark:text-dark-on-surface-muted text-[11px] font-medium inline-flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {t.mistakes.explanationViewed}
                      </span>
                    )}
                  </div>
                  <span className="text-[12px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {rec.conceptTested}
                  </span>
                </div>

                <p className="text-[15px] font-medium text-light-on-surface dark:text-dark-on-surface whitespace-pre-line">
                  {isAr && q.promptAr ? q.promptAr : q.prompt}
                </p>

                {q.code && <CodeBlock code={q.code} showLineNumbers compact />}

                {isExpanded && (
                  <div className="p-4 rounded-xl bg-light-surface-subtle dark:bg-dark-surface-subtle border border-light-outline dark:border-dark-outline flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-3 text-[13px] font-semibold">
                      <span className="text-success-text dark:text-success">
                        {isAr ? 'الإجابة الصحيحة:' : 'Correct Answer:'}{' '}
                        <span className="font-code">{q.correctAnswer}</span>
                      </span>
                      <span className="text-error-text dark:text-error">
                        {isAr ? 'آخر إجابة خاطئة:' : 'Last Selected:'}{' '}
                        <span className="font-code">{rec.lastSelected}</span>
                      </span>
                    </div>
                    <p
                      dir={isAr ? 'rtl' : 'ltr'}
                      className="text-[14px] leading-relaxed text-light-on-surface dark:text-dark-on-surface"
                    >
                      {isAr ? q.explanationAr : q.explanation}
                    </p>
                  </div>
                )}

                <div className="pt-3 border-t border-light-outline dark:border-dark-outline flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => toggleExplanation(rec.questionId)}
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-light-outline dark:border-dark-outline text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle"
                  >
                    {isExpanded ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    <span>
                      {isExpanded ? t.mistakes.hideExplanation : t.mistakes.viewExplanation}
                    </span>
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        navigate('quiz', { chapter: rec.chapter, topicId: rec.topicId })
                      }
                      className="min-h-[40px] px-3.5 py-2 rounded-lg border border-light-outline dark:border-dark-outline text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle"
                    >
                      {t.mistakes.practiceConcept}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('quiz', { questionIds: [rec.questionId] })}
                      className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-medium hover:opacity-90"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{t.mistakes.retryQuestion}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
