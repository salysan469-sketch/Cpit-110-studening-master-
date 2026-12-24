import { useMemo, useState, type FormEvent } from 'react';
import {
  Calendar,
  Clock,
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  AlertTriangle,
  Bell,
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { CHAPTERS } from '../data/chapters.ts';
import { ALL_QUESTIONS } from '../data/questions.ts';
import { OFFICIAL_CHAPTERS, computeTopicStats } from '../lib/mastery.ts';
import { isCardDue } from '../lib/spacedRepetition.ts';
import { FLASHCARDS } from '../data/flashcards.ts';
import type { ChapterNumber } from '../types/index.ts';

const DAY_LABELS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAY_LABELS_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

export function StudyPlannerView() {
  const {
    state,
    lang,
    t,
    addStudyPlanItem,
    toggleStudyPlanItem,
    deleteStudyPlanItem,
    toggleLessonComplete,
    navigate,
  } = useApp();
  const isAr = lang === 'ar';

  const todayIndex = new Date().getDay();
  const [selectedDay, setSelectedDay] = useState<number>(todayIndex);
  const [newTitle, setNewTitle] = useState('');
  const [newChapter, setNewChapter] = useState<ChapterNumber>(1);
  const [newMinutes, setNewMinutes] = useState<number>(25);

  const dayLabels = isAr ? DAY_LABELS_AR : DAY_LABELS_EN;
  const dailyGoal = state.settings.dailyGoalMinutes || 60;
  const dailyPct = Math.min(100, Math.round((state.studyMinutesToday / dailyGoal) * 100));

  const daysUntilExam = useMemo(() => {
    if (!state.settings.examDate) return null;
    const target = new Date(state.settings.examDate);
    if (Number.isNaN(target.getTime())) return null;
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    target.setHours(0, 0, 0, 0);
    return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  }, [state.settings.examDate]);

  const weakTopics = useMemo(() => {
    const stats = computeTopicStats(state, ALL_QUESTIONS);
    return stats
      .filter((s) => OFFICIAL_CHAPTERS.includes(s.chapter) && s.answered > 0 && s.accuracy < 90)
      .sort((a, b) => a.accuracy - b.accuracy || b.answered - a.answered)
      .slice(0, 5);
  }, [state]);

  const dueFlashcardsCount = useMemo(
    () => FLASHCARDS.filter((c) => isCardDue(state.flashcards[c.id])).length,
    [state.flashcards]
  );

  const selectedDayTasks = useMemo(
    () => state.studyPlan.filter((item) => item.dayIndex === selectedDay),
    [state.studyPlan, selectedDay]
  );

  const handleAddTask = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    addStudyPlanItem({
      dayIndex: selectedDay,
      chapter: newChapter,
      titleEn: trimmed,
      titleAr: trimmed,
      minutes: Math.max(5, Math.min(240, newMinutes)),
      completed: false,
    });
    setNewTitle('');
  };

  return (
    <div className="flex flex-col gap-6 pb-8">
      <header className="flex flex-col gap-1">
        <h1 className="text-[24px] sm:text-[28px] font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface">
          {t.planner.title}
        </h1>
        <p className="text-[14px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
          {t.planner.subtitle}
        </p>
      </header>

      {/* Daily Goal & Exam Countdown */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-light-primary dark:text-dark-primary" />
              {t.planner.dailyGoal}
            </span>
            <span className="text-[13px] font-semibold text-light-primary dark:text-dark-primary tabular-nums">
              {dailyPct}%
            </span>
          </div>
          <p className="text-[24px] font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {state.studyMinutesToday} / {dailyGoal} {t.planner.minutesToday}
          </p>
          <div className="w-full h-2.5 rounded-full bg-light-surface-subtle dark:bg-dark-surface-subtle overflow-hidden">
            <div
              className="h-full rounded-full bg-accent transition-all duration-200"
              style={{ width: `${dailyPct}%` }}
            />
          </div>
        </div>

        <div className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-light-primary dark:text-dark-primary" />
              {t.planner.examCountdown}
            </span>
            {daysUntilExam !== null ? (
              <p className="text-[24px] font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {daysUntilExam >= 0 ? `${daysUntilExam} ${t.planner.daysLeft}` : (isAr ? 'انتهى الموعد' : 'Date passed')}
              </p>
            ) : (
              <p className="text-[14px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {t.planner.noDateSet}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => navigate('settings')}
            className="min-h-[38px] px-3.5 py-1.5 rounded-lg border border-light-outline dark:border-dark-outline text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle shrink-0"
          >
            {isAr ? 'تحديد الموعد' : 'Set Date'}
          </button>
        </div>
      </section>

      {/* Weekly Schedule Grid */}
      <section className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
            {t.planner.weeklySchedule}
          </h2>
          <span className="text-[12px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {isAr ? 'الفصول 1–6 فقط' : 'Chapters 1–6 only'}
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {dayLabels.map((label, idx) => {
            const dayTasks = state.studyPlan.filter((i) => i.dayIndex === idx);
            const completed = dayTasks.filter((i) => i.completed).length;
            const isSelected = idx === selectedDay;
            const isToday = idx === todayIndex;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setSelectedDay(idx)}
                className={`p-2 sm:p-3 rounded-xl border flex flex-col items-center gap-1 transition-colors ${
                  isSelected
                    ? 'bg-primary-soft dark:bg-accent/20 border-accent text-light-primary dark:text-dark-primary'
                    : isToday
                      ? 'border-light-primary/50 text-light-on-surface dark:text-dark-on-surface bg-light-surface dark:bg-dark-surface'
                      : 'border-light-outline dark:border-dark-outline text-light-on-surface-muted dark:text-dark-on-surface-muted bg-light-surface-subtle/50 dark:bg-dark-surface-subtle/40'
                }`}
              >
                <span className="text-[11px] sm:text-[12px] font-semibold">{label}</span>
                <span className="text-[13px] font-bold tabular-nums">
                  {completed}/{dayTasks.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tasks for Selected Day */}
        <div className="flex flex-col gap-2 pt-2">
          {selectedDayTasks.length === 0 ? (
            <p className="text-[13.5px] text-light-on-surface-muted dark:text-dark-on-surface-muted py-3 text-center">
              {isAr
                ? `لا توجد جلسات مجدولة ليوم ${dayLabels[selectedDay]}. أضف مهمة بالأسفل.`
                : `No study sessions scheduled for ${dayLabels[selectedDay]}. Add one below.`}
            </p>
          ) : (
            selectedDayTasks.map((task) => (
              <div
                key={task.id}
                className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${
                  task.completed
                    ? 'bg-success-soft/50 border-success/30'
                    : 'bg-light-surface dark:bg-dark-surface border-light-outline dark:border-dark-outline'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleStudyPlanItem(task.id)}
                  className="flex items-center gap-3 min-w-0 flex-1 text-start"
                >
                  {task.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p
                      className={`text-[14px] font-medium truncate ${
                        task.completed
                          ? 'line-through text-light-on-surface-muted dark:text-dark-on-surface-muted'
                          : 'text-light-on-surface dark:text-dark-on-surface'
                      }`}
                    >
                      {isAr ? task.titleAr : task.titleEn}
                    </p>
                    <p className="text-[12px] text-light-on-surface-muted dark:text-dark-on-surface-muted tabular-nums">
                      {isAr ? `الفصل ${task.chapter}` : `Ch ${task.chapter}`} • {task.minutes} min
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => deleteStudyPlanItem(task.id)}
                  aria-label={isAr ? 'حذف المهمة' : 'Delete task'}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-error hover:bg-error-soft transition-colors shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Add Task Form */}
        <form
          onSubmit={handleAddTask}
          className="pt-3 border-t border-light-outline dark:border-dark-outline flex flex-col sm:flex-row gap-2.5"
        >
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder={
              isAr
                ? `إضافة مهمة ليوم ${dayLabels[selectedDay]}...`
                : `Add study task for ${dayLabels[selectedDay]}...`
            }
            className="flex-1 min-h-[42px] px-3.5 rounded-lg border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-[14px] text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-accent"
          />
          <select
            aria-label={isAr ? 'الفصل' : 'Chapter'}
            value={newChapter}
            onChange={(e) => setNewChapter(Number(e.target.value) as ChapterNumber)}
            className="min-h-[42px] px-3 rounded-lg border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-[13px] text-light-on-surface dark:text-dark-on-surface"
          >
            {OFFICIAL_CHAPTERS.map((ch) => (
              <option key={ch} value={ch}>
                {isAr ? `الفصل ${ch}` : `Ch ${ch}`}
              </option>
            ))}
          </select>
          <input
            type="number"
            min={5}
            max={240}
            value={newMinutes}
            onChange={(e) => setNewMinutes(Number(e.target.value) || 25)}
            aria-label={isAr ? 'الدقائق' : 'Minutes'}
            className="w-24 min-h-[42px] px-3 rounded-lg border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-[13px] text-light-on-surface dark:text-dark-on-surface tabular-nums"
          />
          <button
            type="submit"
            className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-4 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-semibold hover:opacity-90 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>{t.planner.addTask}</span>
          </button>
        </form>
      </section>

      {/* Weak Topics & Review Reminders */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 flex flex-col gap-3">
          <h2 className="text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface inline-flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-warning" />
            {t.planner.weakPriorities}
          </h2>
          {weakTopics.length === 0 ? (
            <p className="text-[13.5px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {isAr
                ? 'أجب عن بعض الأسئلة ليقترح المخطط الموضوعات الأضعف حسب أدائك الحقيقي.'
                : 'Answer practice questions to populate your weakest topics automatically.'}
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {weakTopics.map((wt) => (
                <li
                  key={wt.topicId}
                  className="p-3 rounded-lg bg-light-surface-subtle dark:bg-dark-surface-subtle flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                      {wt.topicTitle}
                    </p>
                    <p className="text-[12px] text-error-text dark:text-error tabular-nums">
                      {isAr ? `الفصل ${wt.chapter}` : `Ch ${wt.chapter}`} • {wt.accuracy}%
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('quiz', { chapter: wt.chapter, topicId: wt.topicId })}
                    className="min-h-[34px] px-3 py-1 rounded-lg bg-primary-soft dark:bg-accent/20 text-light-primary dark:text-dark-primary text-[12px] font-semibold shrink-0"
                  >
                    {isAr ? 'ابدأ' : 'Drill'}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 flex flex-col gap-3">
          <h2 className="text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface inline-flex items-center gap-2">
            <Bell className="w-4 h-4 text-light-primary dark:text-dark-primary" />
            {t.planner.reviewReminders}
          </h2>
          <div className="p-3.5 rounded-lg bg-warning-soft text-warning-text flex items-center justify-between gap-3">
            <span className="text-[13px] font-medium tabular-nums">
              {isAr
                ? `${dueFlashcardsCount} بطاقة مستحقة للمراجعة اليوم (تذكير ${state.settings.reviewReminderTime})`
                : `${dueFlashcardsCount} flashcards due today (reminder ${state.settings.reviewReminderTime})`}
            </span>
            <button
              type="button"
              onClick={() => navigate('flashcards')}
              className="text-[12.5px] font-semibold underline shrink-0"
            >
              {isAr ? 'فتح' : 'Open'}
            </button>
          </div>
          <div className="p-3.5 rounded-lg bg-light-surface-subtle dark:bg-dark-surface-subtle flex items-center justify-between gap-3">
            <span className="text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">
              {isAr
                ? 'اختبار تجريبي أسبوعي شامل للفصول 1–6'
                : 'Weekly comprehensive mock exam (Ch 1–6)'}
            </span>
            <button
              type="button"
              onClick={() => navigate('exam_simulator')}
              className="text-[12.5px] font-semibold text-light-primary dark:text-dark-primary underline shrink-0"
            >
              {isAr ? 'بدء' : 'Start'}
            </button>
          </div>
        </div>
      </section>

      {/* Lesson Completion Checklist (Chapters 1-6 ONLY) */}
      <section className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 flex flex-col gap-4">
        <h2 className="text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
          {t.planner.lessonChecklist}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CHAPTERS.map((chapter) => {
            const doneCount = chapter.lessons.filter((l) =>
              state.completedLessonIds.includes(l.id)
            ).length;
            return (
              <div
                key={chapter.number}
                className="p-4 rounded-xl border border-light-outline dark:border-dark-outline flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {isAr ? `الفصل ${chapter.number}: ${chapter.titleAr}` : `Ch ${chapter.number}: ${chapter.title}`}
                  </span>
                  <span className="text-[12px] font-semibold text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                    {doneCount}/{chapter.lessons.length}
                  </span>
                </div>
                <ul className="flex flex-col gap-1.5">
                  {chapter.lessons.map((lesson) => {
                    const checked = state.completedLessonIds.includes(lesson.id);
                    return (
                      <li key={lesson.id}>
                        <button
                          type="button"
                          onClick={() => toggleLessonComplete(lesson.id)}
                          className="w-full flex items-center gap-2.5 py-1.5 px-2 rounded-lg hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle text-start transition-colors"
                        >
                          {checked ? (
                            <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-light-on-surface-muted dark:text-dark-on-surface-muted shrink-0" />
                          )}
                          <span
                            className={`text-[13px] ${
                              checked
                                ? 'line-through text-light-on-surface-muted dark:text-dark-on-surface-muted'
                                : 'text-light-on-surface dark:text-dark-on-surface'
                            }`}
                          >
                            {isAr ? lesson.titleAr : lesson.title}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
