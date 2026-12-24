import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type {
  AppView,
  ExamResult,
  Language,
  OptionLetter,
  Question,
  RouteParams,
  StudentProgressState,
  StudyPlanItem,
  Theme,
  TutorMessage,
  UserSettings,
} from '../types/index.ts';
import { CHAPTERS } from '../data/chapters.ts';
import { ALL_QUESTIONS } from '../data/questions.ts';
import { UI_TEXT } from '../data/i18n.ts';
import {
  DIR_KEY,
  THEME_KEY,
  createEmptyProgress,
  getTodayKey,
  loadProgress,
  saveProgress,
  updateStreakState,
} from '../lib/storage.ts';
import { computeOverallDashboardMetrics } from '../lib/mastery.ts';
import { type ReviewRating, scheduleFlashcard } from '../lib/spacedRepetition.ts';

type DashboardMetrics = ReturnType<typeof computeOverallDashboardMetrics>;

interface AppContextValue {
  state: StudentProgressState;
  activeView: AppView;
  routeParams: RouteParams;
  lang: Language;
  theme: Theme;
  t: (typeof UI_TEXT)[Language];
  dashboardMetrics: DashboardMetrics;
  activeMistakeCount: number;
  navigate: (view: AppView, params?: RouteParams) => void;
  setLanguage: (lang: Language) => void;
  setTheme: (theme: Theme) => void;
  updateSettings: (patch: Partial<UserSettings>) => void;
  recordAttempt: (
    question: Question,
    selected: OptionLetter,
    mode?: 'quiz' | 'exam' | 'mistake_retry'
  ) => void;
  markExplanationViewed: (questionId: string) => void;
  toggleLessonComplete: (lessonId: string) => void;
  markTraceComplete: (traceId: string) => void;
  saveExamResult: (result: ExamResult) => void;
  reviewFlashcard: (cardId: string, rating: ReviewRating) => void;
  addStudyPlanItem: (item: Omit<StudyPlanItem, 'id'>) => void;
  toggleStudyPlanItem: (id: string) => void;
  deleteStudyPlanItem: (id: string) => void;
  addTutorMessage: (msg: TutorMessage) => void;
  clearTutorHistory: () => void;
  importProgress: (nextState: StudentProgressState) => void;
  resetProgress: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StudentProgressState>(() => loadProgress());
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [routeParams, setRouteParams] = useState<RouteParams>({});

  const lang = state.settings.language;
  const theme = state.settings.theme;
  const t = UI_TEXT[lang];

  // Persist to localStorage on every state update
  useEffect(() => {
    saveProgress(state);
  }, [state]);

  // Sync document theme, direction, and language attributes
  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('dark', theme === 'dark');
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    html.setAttribute('dir', dir);
    html.setAttribute('lang', lang);
    try {
      localStorage.setItem(THEME_KEY, theme);
      localStorage.setItem(DIR_KEY, dir);
    } catch {
      // Ignore storage quota errors
    }
  }, [lang, theme]);

  const dashboardMetrics = useMemo(
    () => computeOverallDashboardMetrics(state, CHAPTERS, ALL_QUESTIONS),
    [state]
  );

  const activeMistakeCount = useMemo(
    () => Object.values(state.mistakes).filter((m) => !m.resolved).length,
    [state.mistakes]
  );

  const navigate = useCallback((view: AppView, params?: RouteParams) => {
    setActiveView(view);
    setRouteParams(params ?? {});
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const updateSettings = useCallback((patch: Partial<UserSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const setLanguage = useCallback(
    (nextLang: Language) => updateSettings({ language: nextLang }),
    [updateSettings]
  );

  const setTheme = useCallback(
    (nextTheme: Theme) => updateSettings({ theme: nextTheme }),
    [updateSettings]
  );

  const recordAttempt = useCallback(
    (
      question: Question,
      selected: OptionLetter,
      mode: 'quiz' | 'exam' | 'mistake_retry' = 'quiz'
    ) => {
      const now = new Date().toISOString();
      const isCorrect = selected === question.correctAnswer;

      setState((prev) => {
        const updated = updateStreakState(prev);
        const nextMistakes = { ...updated.mistakes };
        const existing = nextMistakes[question.id];

        if (!isCorrect) {
          nextMistakes[question.id] = {
            questionId: question.id,
            chapter: question.chapter,
            topicId: question.topicId,
            conceptTested: question.conceptTested,
            wrongCount: (existing?.wrongCount ?? 0) + 1,
            correctAfterWrongCount: existing?.correctAfterWrongCount ?? 0,
            lastWrongAt: now,
            lastAttemptAt: now,
            lastSelected: selected,
            explanationViewed: existing?.explanationViewed ?? false,
            resolved: false,
          };
        } else if (existing) {
          const nextCorrectAfterWrong = existing.correctAfterWrongCount + 1;
          // Repeated mistakes require at least 2 correct retries to resolve
          const requiredRetries = existing.wrongCount >= 2 ? 2 : 1;
          nextMistakes[question.id] = {
            ...existing,
            correctAfterWrongCount: nextCorrectAfterWrong,
            lastAttemptAt: now,
            lastSelected: selected,
            resolved: nextCorrectAfterWrong >= requiredRetries,
          };
        }

        const today = getTodayKey();
        const isSameDay = updated.lastStudyDate === today;

        return {
          ...updated,
          attempts: [
            ...updated.attempts,
            {
              questionId: question.id,
              chapter: question.chapter,
              topicId: question.topicId,
              selected,
              correct: question.correctAnswer,
              isCorrect,
              timestamp: now,
              mode,
            },
          ],
          mistakes: nextMistakes,
          studyMinutesToday: (isSameDay ? updated.studyMinutesToday : 0) + 1,
        };
      });
    },
    []
  );

  // Never resolves or deletes a mistake simply because the student viewed its explanation
  const markExplanationViewed = useCallback((questionId: string) => {
    setState((prev) => {
      const existing = prev.mistakes[questionId];
      if (!existing || existing.explanationViewed) return prev;
      return {
        ...prev,
        mistakes: {
          ...prev.mistakes,
          [questionId]: {
            ...existing,
            explanationViewed: true,
          },
        },
      };
    });
  }, []);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setState((prev) => {
      const updated = updateStreakState(prev);
      const exists = updated.completedLessonIds.includes(lessonId);
      const nextLessons = exists
        ? updated.completedLessonIds.filter((id) => id !== lessonId)
        : [...updated.completedLessonIds, lessonId];
      const today = getTodayKey();
      const isSameDay = updated.lastStudyDate === today;
      return {
        ...updated,
        completedLessonIds: nextLessons,
        studyMinutesToday: exists
          ? updated.studyMinutesToday
          : (isSameDay ? updated.studyMinutesToday : 0) + 5,
      };
    });
  }, []);

  const markTraceComplete = useCallback((traceId: string) => {
    setState((prev) => {
      const updated = updateStreakState(prev);
      if (updated.completedTraceIds.includes(traceId)) return updated;
      const today = getTodayKey();
      const isSameDay = updated.lastStudyDate === today;
      return {
        ...updated,
        completedTraceIds: [...updated.completedTraceIds, traceId],
        studyMinutesToday: (isSameDay ? updated.studyMinutesToday : 0) + 3,
      };
    });
  }, []);

  const saveExamResult = useCallback((result: ExamResult) => {
    setState((prev) => {
      const updated = updateStreakState(prev);
      const today = getTodayKey();
      const isSameDay = updated.lastStudyDate === today;
      const addedMinutes = Math.max(1, Math.round(result.durationSeconds / 60));
      return {
        ...updated,
        examHistory: [result, ...updated.examHistory],
        studyMinutesToday: (isSameDay ? updated.studyMinutesToday : 0) + addedMinutes,
      };
    });
  }, []);

  const reviewFlashcard = useCallback((cardId: string, rating: ReviewRating) => {
    setState((prev) => {
      const updated = updateStreakState(prev);
      const nextProgress = scheduleFlashcard(updated.flashcards[cardId], cardId, rating);
      return {
        ...updated,
        flashcards: {
          ...updated.flashcards,
          [cardId]: nextProgress,
        },
      };
    });
  }, []);

  const addStudyPlanItem = useCallback((item: Omit<StudyPlanItem, 'id'>) => {
    setState((prev) => ({
      ...prev,
      studyPlan: [
        ...prev.studyPlan,
        {
          ...item,
          id: `plan-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        },
      ],
    }));
  }, []);

  const toggleStudyPlanItem = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      studyPlan: prev.studyPlan.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      ),
    }));
  }, []);

  const deleteStudyPlanItem = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      studyPlan: prev.studyPlan.filter((item) => item.id !== id),
    }));
  }, []);

  const addTutorMessage = useCallback((msg: TutorMessage) => {
    setState((prev) => ({
      ...prev,
      tutorHistory: [...prev.tutorHistory, msg],
    }));
  }, []);

  const clearTutorHistory = useCallback(() => {
    setState((prev) => ({
      ...prev,
      tutorHistory: [],
    }));
  }, []);

  const importProgress = useCallback((nextState: StudentProgressState) => {
    setState(nextState);
  }, []);

  const resetProgress = useCallback(() => {
    setState((prev) =>
      createEmptyProgress({
        language: prev.settings.language,
        theme: prev.settings.theme,
      })
    );
  }, []);

  const value: AppContextValue = {
    state,
    activeView,
    routeParams,
    lang,
    theme,
    t,
    dashboardMetrics,
    activeMistakeCount,
    navigate,
    setLanguage,
    setTheme,
    updateSettings,
    recordAttempt,
    markExplanationViewed,
    toggleLessonComplete,
    markTraceComplete,
    saveExamResult,
    reviewFlashcard,
    addStudyPlanItem,
    toggleStudyPlanItem,
    deleteStudyPlanItem,
    addTutorMessage,
    clearTutorHistory,
    importProgress,
    resetProgress,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
