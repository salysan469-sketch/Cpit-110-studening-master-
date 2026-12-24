import { useEffect, useState } from 'react';
import { CheckCircle2, Eye, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock.tsx';
import { TRACING_EXERCISES } from '../data/tracingExercises.ts';
import { useApp } from '../context/AppContext.tsx';
import type { TraceCategory } from '../types/index.ts';

const TRACE_CATEGORIES: (TraceCategory | 'ALL')[] = [
  'ALL',
  'Predict Output',
  'Trace Code',
  'Find Error',
  'Variable Tracking',
  'Conditional Execution',
  'Loop Execution',
  'Nested Loops',
  'Function Calls',
  'Return Values',
  'Local & Global Scope',
];

export function CodeTracingView() {
  const { state, routeParams, lang, t, markTraceComplete } = useApp();

  const [categoryFilter, setCategoryFilter] = useState<TraceCategory | 'ALL'>('ALL');
  const filtered =
    categoryFilter === 'ALL'
      ? TRACING_EXERCISES
      : TRACING_EXERCISES.filter((ex) => ex.category === categoryFilter);

  const initialExercise =
    (routeParams.traceId
      ? TRACING_EXERCISES.find((ex) => ex.id === routeParams.traceId)
      : undefined) ?? TRACING_EXERCISES[0];

  const [exerciseId, setExerciseId] = useState<string>(initialExercise.id);
  const [stepIdx, setStepIdx] = useState<number>(0);

  useEffect(() => {
    if (routeParams.traceId) {
      const found = TRACING_EXERCISES.find((ex) => ex.id === routeParams.traceId);
      if (found) {
        setCategoryFilter('ALL');
        setExerciseId(found.id);
        setStepIdx(0);
      }
    }
  }, [routeParams.traceId]);

  const exercise =
    TRACING_EXERCISES.find((ex) => ex.id === exerciseId) ??
    filtered[0] ??
    TRACING_EXERCISES[0];

  const currentStep = exercise.steps[stepIdx] ?? exercise.steps[0];
  const revealedSteps = exercise.steps.slice(0, stepIdx + 1);
  const isTraced = state.completedTraceIds.includes(exercise.id);

  const selectExercise = (id: string) => {
    setExerciseId(id);
    setStepIdx(0);
  };

  const handleNext = () => {
    if (stepIdx < exercise.steps.length - 1) {
      const next = stepIdx + 1;
      setStepIdx(next);
      if (next === exercise.steps.length - 1) {
        markTraceComplete(exercise.id);
      }
    }
  };

  const handleRevealAll = () => {
    setStepIdx(exercise.steps.length - 1);
    markTraceComplete(exercise.id);
  };

  return (
    <div className="surface-enter flex flex-col gap-5">
      {/* Header & Controls */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-semibold tracking-tight text-light-on-surface dark:text-dark-on-surface">
            {t.tracing.title}
          </h2>
          <p className="text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {t.tracing.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setStepIdx(0)}
            className="inline-flex h-9 items-center gap-1.5 rounded border border-light-outline bg-light-surface px-3 text-xs font-medium text-light-on-surface hover:bg-light-surface-subtle dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface dark:hover:bg-dark-surface-subtle"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.tracing.reset}</span>
          </button>
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            className="inline-flex h-9 items-center gap-1.5 rounded border border-light-outline bg-light-surface px-3 text-xs font-medium text-light-on-surface hover:bg-light-surface-subtle disabled:cursor-not-allowed disabled:opacity-40 dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface dark:hover:bg-dark-surface-subtle"
          >
            <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.tracing.prevStep}</span>
          </button>
          <button
            type="button"
            disabled={stepIdx >= exercise.steps.length - 1}
            onClick={handleNext}
            className="inline-flex h-9 items-center gap-1.5 rounded bg-light-primary px-3.5 text-xs font-medium text-light-on-primary hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-dark-primary dark:text-dark-on-primary"
          >
            <span>{t.tracing.nextStep}</span>
            <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleRevealAll}
            className="inline-flex h-9 items-center gap-1.5 rounded border border-primary-border bg-primary-soft px-3 text-xs font-medium text-light-primary"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.tracing.revealAll}</span>
          </button>
        </div>
      </section>

      {/* Filter & Exercise Selector */}
      <section className="flex flex-col gap-3 rounded-xl border border-light-outline bg-light-surface p-4 dark:border-dark-outline dark:bg-dark-surface">
        <div className="flex flex-wrap items-center gap-1.5">
          {TRACE_CATEGORIES.map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategoryFilter(cat);
                  const nextList =
                    cat === 'ALL'
                      ? TRACING_EXERCISES
                      : TRACING_EXERCISES.filter((ex) => ex.category === cat);
                  if (nextList.length > 0 && !nextList.some((e) => e.id === exerciseId)) {
                    selectExercise(nextList[0].id);
                  }
                }}
                className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors duration-state-change ${
                  active
                    ? 'border-accent bg-primary-soft text-light-primary'
                    : 'border-light-outline bg-light-surface text-light-on-surface-muted hover:bg-light-surface-subtle dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface-muted'
                }`}
              >
                {cat === 'ALL' ? t.tracing.allCategories : cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2">
          {filtered.map((ex) => {
            const active = ex.id === exercise.id;
            const done = state.completedTraceIds.includes(ex.id);
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => selectExercise(ex.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-state-change ${
                  active
                    ? 'border-accent bg-primary-soft text-light-primary'
                    : 'border-light-outline bg-light-surface-subtle text-light-on-surface-muted hover:text-light-on-surface dark:border-dark-outline dark:bg-dark-surface-subtle dark:text-dark-on-surface-muted'
                }`}
              >
                <span>Ch {ex.chapter}: {lang === 'ar' ? ex.titleAr : ex.title}</span>
                {done && <CheckCircle2 className="h-3.5 w-3.5 text-success" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Split: Code + Memory Frame */}
      <section className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
                {lang === 'ar' ? exercise.titleAr : exercise.title}
              </h3>
              <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {lang === 'ar' ? exercise.descriptionAr : exercise.descriptionEn}
              </p>
            </div>
            <span className="tabular-nums rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-light-primary">
              {t.tracing.step} {stepIdx + 1} / {exercise.steps.length} · {t.tracing.line}{' '}
              {currentStep.line}
            </span>
          </div>

          <CodeBlock
            code={exercise.code}
            title={exercise.filename}
            activeLine={currentStep.line}
            showLineNumbers
            copyable
          />

          <div className="rounded-lg border border-primary-border bg-primary-soft p-3.5 text-sm text-light-on-surface">
            {lang === 'ar' ? currentStep.noteAr : currentStep.noteEn}
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-5">
          {/* Active Memory Frame */}
          <div className="overflow-hidden rounded-xl border border-light-outline bg-light-surface dark:border-dark-outline dark:bg-dark-surface">
            <div className="flex items-center justify-between border-b border-light-outline px-4 py-3 dark:border-dark-outline">
              <h4 className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.tracing.memoryFrame}
              </h4>
              <span className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {exercise.category}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-start text-xs">
                <thead className="border-b border-light-outline bg-light-surface-subtle dark:border-dark-outline dark:bg-dark-surface-subtle">
                  <tr>
                    <th className="px-4 py-2 font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      Variable
                    </th>
                    <th className="px-4 py-2 font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      Value
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline dark:divide-dark-outline">
                  {exercise.variableNames.map((vName) => (
                    <tr key={vName}>
                      <td className="px-4 py-2.5 font-mono font-medium text-light-on-surface dark:text-dark-on-surface" dir="ltr">
                        {vName}
                      </td>
                      <td className="tabular-nums px-4 py-2.5 font-mono text-light-primary dark:text-dark-primary" dir="ltr">
                        {currentStep.variables[vName] ?? '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Console Output */}
          <div className="flex flex-col gap-2 rounded-xl border border-light-outline bg-light-surface p-4 dark:border-dark-outline dark:bg-dark-surface">
            <span className="text-xs font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {t.tracing.consoleOutput}
            </span>
            <pre
              dir="ltr"
              className="min-h-[56px] overflow-x-auto rounded-lg border border-light-outline bg-light-code-bg p-3 font-mono text-xs text-light-on-surface dark:border-dark-outline dark:bg-dark-code-bg dark:text-dark-on-surface"
            >
              {currentStep.output || t.tracing.waiting}
            </pre>
          </div>

          {/* Mark Traced */}
          <button
            type="button"
            onClick={() => markTraceComplete(exercise.id)}
            className={`inline-flex h-10 w-full items-center justify-center gap-2 rounded text-sm font-medium transition-colors duration-state-change ${
              isTraced
                ? 'bg-success text-white'
                : 'border border-light-outline bg-light-surface text-light-on-surface hover:bg-light-surface-subtle dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>{isTraced ? t.tracing.traced : t.tracing.markTraced}</span>
          </button>
        </div>
      </section>

      {/* Progressive Execution Table: Step | Executed Statement | Variable Values | Output */}
      <section className="overflow-hidden rounded-xl border border-light-outline bg-light-surface dark:border-dark-outline dark:bg-dark-surface">
        <div className="border-b border-light-outline px-5 py-3 dark:border-dark-outline">
          <h3 className="text-sm font-semibold text-light-on-surface dark:text-dark-on-surface">
            {t.tracing.execTable}
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-start text-xs">
            <thead className="border-b border-light-outline bg-light-surface-subtle dark:border-dark-outline dark:bg-dark-surface-subtle">
              <tr>
                <th className="px-4 py-2.5 font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {t.tracing.colStep}
                </th>
                <th className="px-4 py-2.5 font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {t.tracing.colStatement}
                </th>
                <th className="px-4 py-2.5 font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {t.tracing.colVars}
                </th>
                <th className="px-4 py-2.5 font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {t.tracing.colOutput}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline dark:divide-dark-outline">
              {revealedSteps.map((s, idx) => (
                <tr
                  key={idx}
                  className={idx === stepIdx ? 'bg-primary-soft/60' : undefined}
                >
                  <td className="tabular-nums px-4 py-2.5 font-medium text-light-on-surface dark:text-dark-on-surface">
                    {idx + 1} (L{s.line})
                  </td>
                  <td className="px-4 py-2.5 font-mono text-light-on-surface dark:text-dark-on-surface" dir="ltr">
                    {s.statement}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-light-primary dark:text-dark-primary" dir="ltr">
                    {Object.entries(s.variables)
                      .map(([k, v]) => `${k}=${v}`)
                      .join(', ') || '—'}
                  </td>
                  <td className="px-4 py-2.5 font-mono text-light-on-surface-muted dark:text-dark-on-surface-muted" dir="ltr">
                    {s.output || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Final Answer & Exam Tip (revealed on final step) */}
      {stepIdx >= exercise.steps.length - 1 && (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-success bg-success-soft p-5">
            <h4 className="text-sm font-semibold text-success-text">
              {t.tracing.finalAnswer}
            </h4>
            <p className="mt-1 text-sm text-success-text">
              {lang === 'ar' ? exercise.finalAnswerAr : exercise.finalAnswerEn}
            </p>
          </div>
          <div className="rounded-xl border border-warning bg-warning-soft p-5">
            <h4 className="text-sm font-semibold text-warning-text">
              {t.tracing.examTip}
            </h4>
            <p className="mt-1 text-sm text-warning-text">
              {lang === 'ar' ? exercise.examTipAr : exercise.examTipEn}
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
