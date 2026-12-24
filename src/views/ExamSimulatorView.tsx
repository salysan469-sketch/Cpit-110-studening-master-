import { useState, useEffect, useRef, useMemo } from 'react';
import {
  ClipboardCheck,
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  History,
  CheckCircle2,
  X,
  Shuffle,
  BookOpen,
  Layers,
  Terminal,
  GitCompare,
  Flame,
  Award,
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { ALL_QUESTIONS } from '../data/questions.ts';
import { OFFICIAL_CHAPTERS, getGradeFromPercentage } from '../lib/mastery.ts';
import { CodeBlock } from '../components/CodeBlock.tsx';
import type {
  ChapterNumber,
  Difficulty,
  ExamMode,
  ExamResult,
  OptionLetter,
  Question,
} from '../types/index.ts';

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTimer(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const MODE_OPTIONS: {
  mode: ExamMode;
  icon: typeof ClipboardCheck;
  descEn: string;
  descAr: string;
}[] = [
  {
    mode: 'chapter',
    icon: BookOpen,
    descEn: 'Focus on a single chapter (1–6).',
    descAr: 'التركيز على فصل واحد من 1 إلى 6.',
  },
  {
    mode: 'combined',
    icon: Layers,
    descEn: 'Combine multiple selected chapters (1–6).',
    descAr: 'دمج عدة فصول مختارة (1–6).',
  },
  {
    mode: 'comprehensive',
    icon: Award,
    descEn: 'Full theoretical mock covering Chapters 1–6 only.',
    descAr: 'اختبار نهائي تجريبي شامل للفصول 1–6 فقط.',
  },
  {
    mode: 'difficult',
    icon: Flame,
    descEn: 'Hard & Expert conceptual and exam-trap questions.',
    descAr: 'أسئلة صعبة ومتقدمة ومركزة على مصائد الاختبار.',
  },
  {
    mode: 'differences',
    icon: GitCompare,
    descEn: 'Distinguish confusing pairs and terminology.',
    descAr: 'التمييز بين المفاهيم المتشابهة والمصطلحات الدقيقة.',
  },
  {
    mode: 'tracing',
    icon: Terminal,
    descEn: 'Output prediction, variable tracking, and error analysis.',
    descAr: 'توقع المخرجات وتتبع المتغيرات وتحليل الأخطاء.',
  },
  {
    mode: 'randomized',
    icon: Shuffle,
    descEn: 'Fresh random draw across all Chapters 1–6.',
    descAr: 'سحب عشوائي متجدد من جميع الفصول 1–6.',
  },
];

const DIFFICULTIES: Array<'All' | Difficulty> = ['All', 'Easy', 'Medium', 'Hard', 'Expert'];
const QUESTION_COUNTS = [10, 15, 25, 40];
const TIMER_OPTIONS = [0, 15, 30, 45, 60];

const DIFFERENCE_KEYWORDS = [
  'difference',
  'vs',
  'return',
  'print',
  'break',
  'continue',
  'global',
  'local',
  'division',
  'randint',
  'randrange',
  'default',
  'keyword',
  'positional',
  'syntax',
  'runtime',
  'logic',
  'elif',
];

function selectExamQuestions(
  mode: ExamMode,
  selectedChapters: ChapterNumber[],
  difficulty: 'All' | Difficulty,
  count: number
): Question[] {
  let pool = ALL_QUESTIONS.filter((q) => OFFICIAL_CHAPTERS.includes(q.chapter));

  if (mode === 'chapter') {
    const ch = selectedChapters[0] ?? 1;
    pool = pool.filter((q) => q.chapter === ch);
  } else if (mode === 'combined') {
    const allowed = selectedChapters.length > 0 ? selectedChapters : OFFICIAL_CHAPTERS;
    pool = pool.filter((q) => allowed.includes(q.chapter));
  } else if (mode === 'difficult') {
    const hardPool = pool.filter((q) => q.difficulty === 'Hard' || q.difficulty === 'Expert');
    pool = hardPool.length > 0 ? hardPool : pool;
  } else if (mode === 'differences') {
    const diffPool = pool.filter((q) => {
      const hay = `${q.prompt} ${q.conceptTested} ${q.topicTitle}`.toLowerCase();
      return DIFFERENCE_KEYWORDS.some((kw) => hay.includes(kw));
    });
    pool = diffPool.length > 0 ? diffPool : pool;
  } else if (mode === 'tracing') {
    const tracePool = pool.filter(
      (q) =>
        Boolean(q.code) ||
        Boolean(q.traceExerciseId) ||
        q.type === 'Predict Output' ||
        q.type === 'Code Tracing' ||
        q.type === 'Error Identification' ||
        q.type === 'Variable Tracking'
    );
    pool = tracePool.length > 0 ? tracePool : pool;
  }

  if (difficulty !== 'All') {
    const filtered = pool.filter((q) => q.difficulty === difficulty);
    if (filtered.length >= Math.min(5, count)) {
      pool = filtered;
    }
  }

  return shuffleArray(pool).slice(0, Math.min(count, pool.length));
}

export function ExamSimulatorView() {
  const { state, lang, t, saveExamResult, recordAttempt, navigate } = useApp();
  const isAr = lang === 'ar';

  // Configuration state
  const [mode, setMode] = useState<ExamMode>('comprehensive');
  const [selectedChapters, setSelectedChapters] = useState<ChapterNumber[]>([...OFFICIAL_CHAPTERS]);
  const [difficulty, setDifficulty] = useState<'All' | Difficulty>('All');
  const [questionCount, setQuestionCount] = useState<number>(25);
  const [timerMinutes, setTimerMinutes] = useState<number>(30);

  // Active exam state
  const [activeExam, setActiveExam] = useState<{
    mode: ExamMode;
    title: string;
    chapters: ChapterNumber[];
    questions: Question[];
    timed: boolean;
    initialSeconds: number;
    startedAt: number;
  } | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OptionLetter | null>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);

  const submittedRef = useRef(false);

  const availablePoolSize = useMemo(
    () => selectExamQuestions(mode, selectedChapters, difficulty, 500).length,
    [mode, selectedChapters, difficulty]
  );

  const finalizeExam = (reason: 'manual' | 'timeout') => {
    if (!activeExam || submittedRef.current) return;
    submittedRef.current = true;

    const elapsedSeconds = activeExam.timed
      ? Math.max(1, activeExam.initialSeconds - remainingSeconds)
      : Math.max(1, Math.round((Date.now() - activeExam.startedAt) / 1000));

    let score = 0;
    const topicMap = new Map<
      string,
      { topicId: string; topicTitle: string; chapter: ChapterNumber; missed: number; total: number }
    >();

    for (const q of activeExam.questions) {
      const selected = answers[q.id] ?? null;
      const isCorrect = selected === q.correctAnswer;
      if (isCorrect) score += 1;

      const existing = topicMap.get(q.topicId) ?? {
        topicId: q.topicId,
        topicTitle: q.topicTitle,
        chapter: q.chapter,
        missed: 0,
        total: 0,
      };
      existing.total += 1;
      if (!isCorrect) existing.missed += 1;
      topicMap.set(q.topicId, existing);

      if (selected !== null) {
        recordAttempt(q, selected, 'exam');
      }
    }

    const total = activeExam.questions.length;
    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
    const weakTopics = Array.from(topicMap.values())
      .filter((item) => item.missed > 0)
      .sort((a, b) => b.missed - a.missed || a.chapter - b.chapter);

    const result: ExamResult = {
      id: `exam-${Date.now()}`,
      mode: activeExam.mode,
      title:
        reason === 'timeout'
          ? `${activeExam.title} (${isAr ? 'انتهى الوقت' : 'Time Up'})`
          : activeExam.title,
      chapters: activeExam.chapters,
      questionIds: activeExam.questions.map((q) => q.id),
      answers: { ...answers },
      flaggedIds: [...flaggedIds],
      score,
      total,
      percentage,
      grade: getGradeFromPercentage(percentage),
      durationSeconds: elapsedSeconds,
      submittedAt: new Date().toISOString(),
      weakTopics,
    };

    saveExamResult(result);
    setShowSubmitModal(false);
    setActiveExam(null);
    navigate('exam_results', { examResultId: result.id });
  };

  // Keep latest finalizeExam accessible inside interval callback
  const finalizeRef = useRef(finalizeExam);
  finalizeRef.current = finalizeExam;

  useEffect(() => {
    if (!activeExam || !activeExam.timed) return;
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          finalizeRef.current('timeout');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [activeExam]);

  const handleToggleChapter = (ch: ChapterNumber) => {
    if (mode === 'chapter') {
      setSelectedChapters([ch]);
      return;
    }
    setSelectedChapters((prev) => {
      if (prev.includes(ch)) {
        return prev.length === 1 ? prev : prev.filter((c) => c !== ch);
      }
      return [...prev, ch].sort((a, b) => a - b) as ChapterNumber[];
    });
  };

  const handleSelectMode = (nextMode: ExamMode) => {
    setMode(nextMode);
    if (nextMode === 'chapter') {
      setSelectedChapters((prev) => [prev[0] ?? 1]);
    } else if (nextMode === 'comprehensive' || nextMode === 'randomized') {
      setSelectedChapters([...OFFICIAL_CHAPTERS]);
    }
  };

  const handleStartExam = () => {
    const questions = selectExamQuestions(mode, selectedChapters, difficulty, questionCount);
    if (questions.length === 0) return;

    const chaptersInExam = Array.from(new Set(questions.map((q) => q.chapter))).sort(
      (a, b) => a - b
    ) as ChapterNumber[];

    const initialAnswers: Record<string, OptionLetter | null> = {};
    questions.forEach((q) => {
      initialAnswers[q.id] = null;
    });

    const modeLabel = t.exam.modes[mode];
    const title =
      mode === 'chapter'
        ? `${modeLabel} — ${isAr ? 'الفصل' : 'Ch'} ${selectedChapters[0] ?? 1}`
        : mode === 'comprehensive'
          ? isAr
            ? 'اختبار نهائي شامل (الفصول 1–6)'
            : 'Comprehensive Final Mock (Ch 1–6)'
          : modeLabel;

    submittedRef.current = false;
    setAnswers(initialAnswers);
    setFlaggedIds([]);
    setCurrentIndex(0);
    setRemainingSeconds(timerMinutes * 60);
    setActiveExam({
      mode,
      title,
      chapters: chaptersInExam,
      questions,
      timed: timerMinutes > 0,
      initialSeconds: timerMinutes * 60,
      startedAt: Date.now(),
    });
  };

  const toggleFlag = (qId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  // Active Exam UI (strictly NO answers or explanations shown before submission!)
  if (activeExam) {
    const currentQ = activeExam.questions[currentIndex];
    const answeredCount = activeExam.questions.filter((q) => answers[q.id] !== null).length;
    const unansweredCount = activeExam.questions.length - answeredCount;
    const isFlagged = flaggedIds.includes(currentQ.id);
    const selectedOption = answers[currentQ.id] ?? null;
    const progressPct = Math.round((answeredCount / activeExam.questions.length) * 100);
    const timerLow = activeExam.timed && remainingSeconds <= 120;

    return (
      <div className="flex flex-col gap-6 pb-8">
        {/* Exam Top Header Bar */}
        <div className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setShowExitModal(true)}
              aria-label={t.exam.exitExam}
              className="w-10 h-10 rounded-lg border border-light-outline dark:border-dark-outline text-light-on-surface-muted dark:text-dark-on-surface-muted hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle flex items-center justify-center shrink-0 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                {activeExam.title}
              </h1>
              <p className="text-[12px] text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
                {answeredCount} / {activeExam.questions.length} {t.exam.answered} •{' '}
                {isAr ? 'الفصول 1–6' : 'Chapters 1–6'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {activeExam.timed && (
              <div
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border text-[13px] font-semibold tabular-nums ${
                  timerLow
                    ? 'bg-error-soft border-error text-error-text dark:text-error'
                    : 'bg-light-surface-subtle dark:bg-dark-surface-subtle border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span className="font-code">{formatTimer(remainingSeconds)}</span>
              </div>
            )}
            <button
              type="button"
              onClick={() => setShowSubmitModal(true)}
              className="min-h-[44px] px-4 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[14px] font-medium hover:opacity-90 transition-opacity"
            >
              {t.exam.submitExam}
            </button>
          </div>
        </div>

        {/* Main Exam Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Active Question Card */}
          <section className="lg:col-span-8 bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[13px] font-semibold text-light-primary dark:text-dark-primary tabular-nums">
                  {isAr
                    ? `السؤال ${currentIndex + 1} من ${activeExam.questions.length}`
                    : `Question ${currentIndex + 1} of ${activeExam.questions.length}`}
                </span>
                <span className="text-[12px] px-2.5 py-0.5 rounded bg-light-surface-subtle dark:bg-dark-surface-subtle text-light-on-surface-muted dark:text-dark-on-surface-muted font-medium">
                  {isAr ? `الفصل ${currentQ.chapter}` : `Chapter ${currentQ.chapter}`}
                </span>
                <span className="text-[12px] px-2.5 py-0.5 rounded bg-primary-soft dark:bg-dark-surface-subtle text-light-primary dark:text-dark-primary font-medium">
                  {currentQ.source === 'ORIGINAL_UNIVERSITY'
                    ? isAr
                      ? 'سؤال جامعي أصلي'
                      : 'ORIGINAL UNIVERSITY'
                    : isAr
                      ? 'سؤال تدريبي مولّد'
                      : 'AI-GENERATED'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => toggleFlag(currentQ.id)}
                className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[13px] font-medium transition-colors ${
                  isFlagged
                    ? 'bg-warning-soft border-warning text-warning-text'
                    : 'border-light-outline dark:border-dark-outline text-light-on-surface-muted dark:text-dark-on-surface-muted hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle'
                }`}
              >
                <Flag className="w-4 h-4" />
                <span>{isFlagged ? t.exam.flagged : t.exam.flagReview}</span>
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <p
                className="text-[17px] leading-[1.6] font-medium text-light-on-surface dark:text-dark-on-surface whitespace-pre-line"
                dir={isAr && currentQ.promptAr ? 'rtl' : 'ltr'}
              >
                {isAr && currentQ.promptAr ? currentQ.promptAr : currentQ.prompt}
              </p>

              {currentQ.code && <CodeBlock code={currentQ.code} showLineNumbers />}
            </div>

            {/* Answer Choices — No right/wrong highlight before submission */}
            <div className="flex flex-col gap-3" role="radiogroup" aria-label={currentQ.prompt}>
              {currentQ.options.map((opt) => {
                const isSelected = selectedOption === opt.letter;
                return (
                  <button
                    key={opt.letter}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [currentQ.id]: opt.letter,
                      }))
                    }
                    className={`w-full min-h-[52px] text-start p-3.5 sm:p-4 rounded-xl border flex items-start gap-3 transition-colors ${
                      isSelected
                        ? 'border-accent bg-primary-soft dark:bg-accent/15'
                        : 'border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface hover:border-accent'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full border flex items-center justify-center text-[13px] font-semibold shrink-0 mt-0.5 ${
                        isSelected
                          ? 'bg-light-primary dark:bg-dark-primary border-light-primary dark:border-dark-primary text-light-on-primary dark:text-dark-on-primary'
                          : 'border-light-outline-strong dark:border-dark-outline-strong text-light-on-surface-muted dark:text-dark-on-surface-muted'
                      }`}
                    >
                      {opt.letter}
                    </span>
                    {opt.isCode ? (
                      <pre
                        dir="ltr"
                        className="font-code text-[13px] leading-[1.55] text-light-on-surface dark:text-dark-on-surface whitespace-pre overflow-x-auto flex-1 text-left"
                      >
                        {opt.text}
                      </pre>
                    ) : (
                      <span
                        dir="ltr"
                        className="text-[14px] leading-[1.55] text-light-on-surface dark:text-dark-on-surface flex-1 text-left"
                      >
                        {opt.text}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Footer Navigation */}
            <div className="pt-4 border-t border-light-outline dark:border-dark-outline flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-light-outline dark:border-dark-outline text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                <span>{t.exam.prev}</span>
              </button>

              {currentIndex < activeExam.questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(activeExam.questions.length - 1, i + 1))
                  }
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[14px] font-medium hover:opacity-90 transition-opacity"
                >
                  <span>{t.exam.next}</span>
                  <ChevronRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(true)}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-success text-white text-[14px] font-medium hover:opacity-90 transition-opacity"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t.exam.submitExam}</span>
                </button>
              )}
            </div>
          </section>

          {/* Question Grid Navigator */}
          <aside className="lg:col-span-4 bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.exam.questionGrid}
              </h2>
              <span className="text-[12px] text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
                {progressPct}%
              </span>
            </div>

            <div className="w-full h-2 rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle overflow-hidden">
              <div
                className="h-full rounded-full bg-accent transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2">
              {activeExam.questions.map((q, idx) => {
                const isCurr = idx === currentIndex;
                const isAns = answers[q.id] !== null;
                const isFlg = flaggedIds.includes(q.id);
                let cellClass =
                  'border-light-outline dark:border-dark-outline text-light-on-surface-muted dark:text-dark-on-surface-muted bg-light-surface dark:bg-dark-surface';
                if (isCurr) {
                  cellClass =
                    'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary';
                } else if (isFlg) {
                  cellClass = 'bg-warning-soft border-warning text-warning-text';
                } else if (isAns) {
                  cellClass = 'bg-success-soft border-success/40 text-success-text';
                }
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-10 rounded-lg border text-[13px] font-semibold tabular-nums transition-colors ${cellClass}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-light-outline dark:border-dark-outline flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-success-soft border border-success/40 inline-block" />
                {t.exam.answered} ({answeredCount})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-warning-soft border border-warning inline-block" />
                {t.exam.flagged} ({flaggedIds.length})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-light-primary dark:bg-dark-primary inline-block" />
                {t.exam.current}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded border border-light-outline-strong dark:border-dark-outline-strong inline-block" />
                {t.exam.unanswered} ({unansweredCount})
              </span>
            </div>
          </aside>
        </div>

        {/* Submit Confirmation Modal */}
        {showSubmitModal && (
          <div
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="submit-exam-title"
          >
            <div className="w-full max-w-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-6 flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1.5">
                  <h2
                    id="submit-exam-title"
                    className="text-[17px] font-semibold text-light-on-surface dark:text-dark-on-surface"
                  >
                    {t.exam.confirmTitle}
                  </h2>
                  <p className="text-[14px] text-light-on-surface-muted dark:text-dark-on-surface-muted leading-relaxed">
                    {t.exam.confirmBody}
                  </p>
                  <p className="text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface tabular-nums pt-1">
                    {isAr
                      ? `أُجيب عن ${answeredCount} من ${activeExam.questions.length} • ${unansweredCount} بدون إجابة • ${flaggedIds.length} للمراجعة`
                      : `${answeredCount} of ${activeExam.questions.length} answered • ${unansweredCount} unanswered • ${flaggedIds.length} flagged`}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="min-h-[42px] px-4 py-2 rounded-lg border border-light-outline dark:border-dark-outline text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle"
                >
                  {t.exam.returnToExam}
                </button>
                <button
                  type="button"
                  onClick={() => finalizeExam('manual')}
                  className="min-h-[42px] px-4 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[14px] font-medium hover:opacity-90"
                >
                  {t.exam.confirmSubmit}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Exit Confirmation Modal */}
        {showExitModal && (
          <div
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="exit-exam-title"
          >
            <div className="w-full max-w-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-6 flex flex-col gap-4">
              <h2
                id="exit-exam-title"
                className="text-[17px] font-semibold text-light-on-surface dark:text-dark-on-surface"
              >
                {t.exam.exitExam}
              </h2>
              <p className="text-[14px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {isAr
                  ? 'هل تريد مغادرة هذا الاختبار؟ لن تُحفظ الإجابات الحالية إلا بعد التسليم.'
                  : 'Leave this exam session? Unsubmitted answers will not be saved.'}
              </p>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowExitModal(false)}
                  className="min-h-[42px] px-4 py-2 rounded-lg border border-light-outline dark:border-dark-outline text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface"
                >
                  {t.exam.returnToExam}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowExitModal(false);
                    setActiveExam(null);
                  }}
                  className="min-h-[42px] px-4 py-2 rounded-lg bg-error-soft border border-error text-error-text dark:text-error text-[14px] font-medium"
                >
                  {t.exam.exitExam}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Configuration View
  return (
    <div className="flex flex-col gap-6 pb-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-[24px] sm:text-[28px] font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface">
          {t.exam.title}
        </h1>
        <p className="text-[14px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
          {t.exam.subtitle}
        </p>
      </header>

      {/* 7 Exam Modes */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {MODE_OPTIONS.map(({ mode: m, icon: Icon, descEn, descAr }) => {
          const active = mode === m;
          return (
            <button
              key={m}
              type="button"
              onClick={() => handleSelectMode(m)}
              className={`text-start p-4 rounded-xl border flex flex-col gap-2 transition-colors ${
                active
                  ? 'border-accent bg-primary-soft dark:bg-accent/15'
                  : 'border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface hover:border-accent'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon
                  className={`w-5 h-5 shrink-0 ${
                    active
                      ? 'text-light-primary dark:text-dark-primary'
                      : 'text-light-on-surface-muted dark:text-dark-on-surface-muted'
                  }`}
                />
                <span className="text-[15px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  {t.exam.modes[m]}
                </span>
              </div>
              <p className="text-[13px] text-light-on-surface-muted dark:text-dark-on-surface-muted leading-snug">
                {isAr ? descAr : descEn}
              </p>
            </button>
          );
        })}
      </section>

      {/* Parameters Panel */}
      <section className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 sm:p-6 flex flex-col gap-5">
        {(mode === 'chapter' || mode === 'combined') && (
          <div className="flex flex-col gap-2.5">
            <span className="text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.exam.selectChapters}
            </span>
            <div className="flex flex-wrap gap-2">
              {OFFICIAL_CHAPTERS.map((ch) => {
                const selected = selectedChapters.includes(ch);
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => handleToggleChapter(ch)}
                    className={`min-h-[40px] px-4 py-1.5 rounded-lg border text-[13px] font-medium tabular-nums transition-colors ${
                      selected
                        ? 'bg-light-primary dark:bg-dark-primary border-light-primary dark:border-dark-primary text-light-on-primary dark:text-dark-on-primary'
                        : 'border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle'
                    }`}
                  >
                    {isAr ? `الفصل ${ch}` : `Chapter ${ch}`}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Question Count */}
          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.exam.questionCount}
            </span>
            <div className="flex flex-wrap gap-2">
              {QUESTION_COUNTS.map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setQuestionCount(cnt)}
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-lg border text-[13px] font-semibold tabular-nums transition-colors ${
                    questionCount === cnt
                      ? 'bg-primary-soft border-accent text-light-primary dark:bg-accent/20 dark:text-dark-primary'
                      : 'border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {cnt}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.exam.difficulty}
            </span>
            <div className="flex flex-wrap gap-2">
              {DIFFICULTIES.map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficulty(diff)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-lg border text-[13px] font-medium transition-colors ${
                    difficulty === diff
                      ? 'bg-primary-soft border-accent text-light-primary dark:bg-accent/20 dark:text-dark-primary'
                      : 'border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {diff === 'All' ? (isAr ? 'الكل' : 'All') : diff}
                </button>
              ))}
            </div>
          </div>

          {/* Timer */}
          <div className="flex flex-col gap-2">
            <span className="text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.exam.timer}
            </span>
            <div className="flex flex-wrap gap-2">
              {TIMER_OPTIONS.map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setTimerMinutes(mins)}
                  className={`min-h-[40px] px-3 py-1.5 rounded-lg border text-[13px] font-medium tabular-nums transition-colors ${
                    timerMinutes === mins
                      ? 'bg-primary-soft border-accent text-light-primary dark:bg-accent/20 dark:text-dark-primary'
                      : 'border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {mins === 0 ? t.exam.untimed : `${mins} ${t.exam.minutes}`}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-light-outline dark:border-dark-outline flex flex-wrap items-center justify-between gap-4">
          <div className="text-[13px] text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
            {isAr
              ? `الأسئلة المتاحة لهذا الاختيار: ${availablePoolSize} (الفصول 1–6 فقط • بدون إجابات أو شروحات أثناء الاختبار)`
              : `Available pool: ${availablePoolSize} questions (Chapters 1–6 only • answers hidden until submission)`}
          </div>
          <button
            type="button"
            onClick={handleStartExam}
            disabled={availablePoolSize === 0}
            className="min-h-[46px] inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[14px] font-semibold hover:opacity-90 disabled:opacity-40 transition-opacity"
          >
            <ClipboardCheck className="w-4 h-4" />
            <span>{t.exam.startExam}</span>
          </button>
        </div>
      </section>

      {/* Saved Exam History */}
      <section className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 sm:p-6 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-light-primary dark:text-dark-primary" />
          <h2 className="text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            {t.exam.historyTitle}
          </h2>
        </div>

        {state.examHistory.length === 0 ? (
          <p className="text-[14px] text-light-on-surface-muted dark:text-dark-on-surface-muted py-4 text-center">
            {isAr
              ? 'لا توجد اختبارات مكتملة بعد. ابدأ أول اختبار تجريبي لحفظ نتيجتك وتحليل نقاط الضعف.'
              : 'No completed exams yet. Start your first mock exam to save results and identify weak topics.'}
          </p>
        ) : (
          <div className="divide-y divide-light-outline dark:divide-dark-outline">
            {state.examHistory.map((item) => {
              const scoreColor =
                item.percentage >= 85
                  ? 'text-success-text dark:text-success bg-success-soft'
                  : item.percentage >= 65
                    ? 'text-light-primary dark:text-dark-primary bg-primary-soft dark:bg-accent/15'
                    : 'text-error-text dark:text-error bg-error-soft';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate('exam_results', { examResultId: item.id })}
                  className="w-full py-3.5 flex flex-wrap items-center justify-between gap-3 text-start hover:bg-light-surface-subtle/60 dark:hover:bg-dark-surface-subtle/50 px-2 rounded-lg transition-colors"
                >
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                      {item.title}
                    </span>
                    <span className="text-[12px] text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
                      {new Date(item.submittedAt).toLocaleDateString(isAr ? 'ar-SA' : 'en-US')} •{' '}
                      {isAr ? 'الفصول' : 'Ch'} {item.chapters.join(', ')} •{' '}
                      {formatTimer(item.durationSeconds)}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[13px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
                      {item.score}/{item.total}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded text-[13px] font-semibold tabular-nums ${scoreColor}`}
                    >
                      {item.percentage}% ({item.grade})
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
