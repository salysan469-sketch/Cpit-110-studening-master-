import { useState } from 'react';
import { AlertTriangle, ClipboardCheck } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock.tsx';
import { CONFUSING_CONCEPTS } from '../data/confusingConcepts.ts';
import { useApp } from '../context/AppContext.tsx';
import type { ChapterNumber } from '../types/index.ts';

export function ConfusingConceptsView() {
  const { lang, t, navigate } = useApp();
  const [chapterFilter, setChapterFilter] = useState<ChapterNumber | 'ALL'>('ALL');

  const pairs =
    chapterFilter === 'ALL'
      ? CONFUSING_CONCEPTS
      : CONFUSING_CONCEPTS.filter((p) => p.chapters.includes(chapterFilter));

  return (
    <div className="surface-enter flex flex-col gap-6">
      <section className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-semibold tracking-tight text-light-on-surface dark:text-dark-on-surface">
            {t.concepts.title}
          </h2>
          <p className="text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {t.concepts.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setChapterFilter('ALL')}
            className={`h-8 rounded-full border px-3 text-xs font-medium ${
              chapterFilter === 'ALL'
                ? 'border-accent bg-primary-soft text-light-primary'
                : 'border-light-outline bg-light-surface text-light-on-surface-muted dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface-muted'
            }`}
          >
            {t.quiz.allChapters}
          </button>
          {([1, 2, 3, 4, 5, 6] as ChapterNumber[]).map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => setChapterFilter(ch)}
              className={`h-8 rounded-full border px-3 text-xs font-medium ${
                chapterFilter === ch
                  ? 'border-accent bg-primary-soft text-light-primary'
                  : 'border-light-outline bg-light-surface text-light-on-surface-muted dark:border-dark-outline dark:bg-dark-surface dark:text-dark-on-surface-muted'
              }`}
            >
              Ch {ch}
            </button>
          ))}
        </div>
      </section>

      <div className="flex flex-col gap-5">
        {pairs.map((pair) => (
          <article
            key={pair.id}
            className="flex flex-col gap-4 rounded-xl border border-light-outline bg-light-surface p-6 dark:border-dark-outline dark:bg-dark-surface"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {lang === 'ar' ? pair.titleAr : pair.title}
                </h3>
                <p className="mt-0.5 text-sm text-light-on-surface-muted dark:text-dark-on-surface-muted">
                  {lang === 'ar' ? pair.summaryAr : pair.summaryEn}
                </p>
              </div>
              <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-light-primary">
                {pair.chapterLabels}
              </span>
            </div>

            <div
              className={`grid grid-cols-1 gap-4 ${
                pair.items.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
              }`}
            >
              {pair.items.map((item) => (
                <div
                  key={item.term}
                  className="flex flex-col gap-2.5 rounded-lg border border-light-outline bg-light-surface-subtle p-4 dark:border-dark-outline dark:bg-dark-surface-subtle"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <code className="font-mono text-sm font-semibold text-light-primary dark:text-dark-primary" dir="ltr">
                      {item.term}
                    </code>
                    <span className="text-xs font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted">
                      {lang === 'ar' ? item.labelAr : item.labelEn}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-light-on-surface dark:text-dark-on-surface">
                    {lang === 'ar' ? item.definitionAr : item.definitionEn}
                  </p>
                  <CodeBlock code={item.exampleCode} compact copyable={false} />
                  <p className="text-xs text-light-on-surface-muted dark:text-dark-on-surface-muted">
                    {lang === 'ar' ? item.exampleNoteAr : item.exampleNoteEn}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-primary-border bg-primary-soft p-3.5 text-sm text-light-on-surface">
              <strong>{t.concepts.exactDiff}:</strong>{' '}
              {lang === 'ar' ? pair.exactDifferenceAr : pair.exactDifferenceEn}
            </div>

            <div className="flex flex-col gap-3 rounded-lg border border-error bg-error-soft p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-error-text" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-error-text">
                    {t.concepts.examTraps}
                  </span>
                  <ul className="list-disc space-y-1 ps-4 text-xs text-error-text">
                    {pair.examTraps.map((trap, idx) => (
                      <li key={idx}>{lang === 'ar' ? trap.ar : trap.en}</li>
                    ))}
                  </ul>
                </div>
              </div>
              {pair.quizQuestionId && (
                <button
                  type="button"
                  onClick={() =>
                    navigate('quiz', { questionIds: [pair.quizQuestionId!] })
                  }
                  className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded bg-light-primary px-3.5 text-xs font-medium text-light-on-primary hover:opacity-90"
                >
                  <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.concepts.practicePair}</span>
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
