import type {
  StudentProgressState,
  StudyPlanItem,
  UserSettings,
} from '../types/index.ts';

export const STORAGE_KEY = 'cpit110_mastery_v1';
export const THEME_KEY = 'cpit110_theme';
export const DIR_KEY = 'cpit110_dir';

export const DEFAULT_SETTINGS: UserSettings = {
  language: 'en',
  theme: 'light',
  showArabicByDefault: true,
  dailyGoalMinutes: 60,
  reviewReminderTime: '20:00',
  masteryTarget: 90,
  examDate: null,
};

export const DEFAULT_STUDY_PLAN: StudyPlanItem[] = [
  {
    id: 'plan-ch1',
    dayIndex: 0,
    chapter: 1,
    titleEn: 'Ch 1: Computers, Python Anatomy & Error Types',
    titleAr: 'الفصل 1: الحاسوب وبنية بايثون وأنواع الأخطاء',
    minutes: 30,
    completed: false,
  },
  {
    id: 'plan-ch2',
    dayIndex: 1,
    chapter: 2,
    titleEn: 'Ch 2: Operators, Precedence, int() vs eval()',
    titleAr: 'الفصل 2: المعاملات والأولوية و int() مقابل eval()',
    minutes: 45,
    completed: false,
  },
  {
    id: 'plan-ch3',
    dayIndex: 2,
    chapter: 3,
    titleEn: 'Ch 3: math Functions, Escapes & format()',
    titleAr: 'الفصل 3: دوال math ورموز الهروب و format()',
    minutes: 40,
    completed: false,
  },
  {
    id: 'plan-ch4',
    dayIndex: 3,
    chapter: 4,
    titleEn: 'Ch 4: Selections, Logic & random()',
    titleAr: 'الفصل 4: الشروط والمنطق ودوال random()',
    minutes: 50,
    completed: false,
  },
  {
    id: 'plan-ch5',
    dayIndex: 4,
    chapter: 5,
    titleEn: 'Ch 5: while/for Loops, Nested Tracing & break/continue',
    titleAr: 'الفصل 5: الحلقات والتتبع المتداخل و break/continue',
    minutes: 60,
    completed: false,
  },
  {
    id: 'plan-ch6',
    dayIndex: 5,
    chapter: 6,
    titleEn: 'Ch 6: Functions, Arguments, Return & Scope',
    titleAr: 'الفصل 6: الدوال والوسائط والقيم المُرجَعة والنطاق',
    minutes: 60,
    completed: false,
  },
  {
    id: 'plan-final',
    dayIndex: 6,
    chapter: 6,
    titleEn: 'Comprehensive Mock Final Exam (Ch 1–6)',
    titleAr: 'اختبار نهائي تجريبي شامل (الفصول 1–6)',
    minutes: 60,
    completed: false,
  },
];

export function createEmptyProgress(overrides?: Partial<UserSettings>): StudentProgressState {
  return {
    version: 1,
    attempts: [],
    mistakes: {},
    completedLessonIds: [],
    completedTraceIds: [],
    examHistory: [],
    flashcards: {},
    studyPlan: DEFAULT_STUDY_PLAN.map((item) => ({ ...item })),
    studyMinutesToday: 0,
    lastStudyDate: null,
    streakDays: 0,
    activeDays: [],
    settings: {
      ...DEFAULT_SETTINGS,
      ...overrides,
    },
    tutorHistory: [],
  };
}

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function updateStreakState(state: StudentProgressState): StudentProgressState {
  const today = getTodayKey();
  if (state.lastStudyDate === today) {
    return state;
  }

  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const y = yesterdayDate.getFullYear();
  const m = String(yesterdayDate.getMonth() + 1).padStart(2, '0');
  const d = String(yesterdayDate.getDate()).padStart(2, '0');
  const yesterdayKey = `${y}-${m}-${d}`;

  const nextStreak = state.lastStudyDate === yesterdayKey ? state.streakDays + 1 : 1;
  const activeDays = state.activeDays.includes(today)
    ? state.activeDays
    : [...state.activeDays.slice(-90), today];

  return {
    ...state,
    lastStudyDate: today,
    streakDays: nextStreak,
    studyMinutesToday: state.lastStudyDate === today ? state.studyMinutesToday : 0,
    activeDays,
  };
}

export function loadProgress(): StudentProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const savedTheme = localStorage.getItem(THEME_KEY);
    const savedDir = localStorage.getItem(DIR_KEY);

    const initialOverrides: Partial<UserSettings> = {};
    if (savedTheme === 'dark' || savedTheme === 'light') {
      initialOverrides.theme = savedTheme;
    }
    if (savedDir === 'rtl') {
      initialOverrides.language = 'ar';
    } else if (savedDir === 'ltr') {
      initialOverrides.language = 'en';
    }

    if (!raw) {
      return createEmptyProgress(initialOverrides);
    }

    const parsed = JSON.parse(raw) as Partial<StudentProgressState>;
    if (!parsed || typeof parsed !== 'object') {
      return createEmptyProgress(initialOverrides);
    }

    const base = createEmptyProgress(initialOverrides);
    return {
      ...base,
      ...parsed,
      version: 1,
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      mistakes: parsed.mistakes && typeof parsed.mistakes === 'object' ? parsed.mistakes : {},
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
      completedTraceIds: Array.isArray(parsed.completedTraceIds) ? parsed.completedTraceIds : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      flashcards: parsed.flashcards && typeof parsed.flashcards === 'object' ? parsed.flashcards : {},
      studyPlan: Array.isArray(parsed.studyPlan) && parsed.studyPlan.length > 0 ? parsed.studyPlan : base.studyPlan,
      activeDays: Array.isArray(parsed.activeDays) ? parsed.activeDays : [],
      tutorHistory: Array.isArray(parsed.tutorHistory) ? parsed.tutorHistory : [],
      settings: {
        ...base.settings,
        ...(parsed.settings ?? {}),
        ...initialOverrides,
      },
    };
  } catch {
    return createEmptyProgress();
  }
}

export function saveProgress(state: StudentProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    localStorage.setItem(THEME_KEY, state.settings.theme);
    localStorage.setItem(DIR_KEY, state.settings.language === 'ar' ? 'rtl' : 'ltr');
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function exportProgressJson(state: StudentProgressState): string {
  return JSON.stringify(
    {
      app: 'CPIT 110 Mastery',
      scope: 'Chapters 1-6',
      exportedAt: new Date().toISOString(),
      data: state,
    },
    null,
    2
  );
}

export function parseAndValidateImport(raw: string): { ok: true; state: StudentProgressState } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const candidate = (parsed && typeof parsed === 'object' && 'data' in parsed && parsed.data && typeof parsed.data === 'object'
      ? parsed.data
      : parsed) as Partial<StudentProgressState>;

    if (!candidate || typeof candidate !== 'object') {
      return { ok: false, error: 'Invalid JSON structure.' };
    }
    if (
      !Array.isArray(candidate.attempts) &&
      !Array.isArray(candidate.completedLessonIds) &&
      typeof candidate.mistakes !== 'object'
    ) {
      return { ok: false, error: 'File does not look like a CPIT 110 Mastery progress export.' };
    }

    const base = createEmptyProgress();
    const safeAttempts = Array.isArray(candidate.attempts)
      ? candidate.attempts.filter((a) => a && a.chapter >= 1 && a.chapter <= 6)
      : [];
    const safeExams = Array.isArray(candidate.examHistory)
      ? candidate.examHistory.filter((e) => e && Array.isArray(e.chapters))
      : [];

    const merged: StudentProgressState = {
      ...base,
      attempts: safeAttempts,
      mistakes: candidate.mistakes && typeof candidate.mistakes === 'object' ? candidate.mistakes : {},
      completedLessonIds: Array.isArray(candidate.completedLessonIds) ? candidate.completedLessonIds : [],
      completedTraceIds: Array.isArray(candidate.completedTraceIds) ? candidate.completedTraceIds : [],
      examHistory: safeExams,
      flashcards: candidate.flashcards && typeof candidate.flashcards === 'object' ? candidate.flashcards : {},
      studyPlan: Array.isArray(candidate.studyPlan) && candidate.studyPlan.length > 0 ? candidate.studyPlan : base.studyPlan,
      studyMinutesToday: typeof candidate.studyMinutesToday === 'number' ? candidate.studyMinutesToday : 0,
      lastStudyDate: typeof candidate.lastStudyDate === 'string' ? candidate.lastStudyDate : null,
      streakDays: typeof candidate.streakDays === 'number' ? candidate.streakDays : 0,
      activeDays: Array.isArray(candidate.activeDays) ? candidate.activeDays : [],
      settings: {
        ...base.settings,
        ...(candidate.settings && typeof candidate.settings === 'object' ? candidate.settings : {}),
      },
      tutorHistory: Array.isArray(candidate.tutorHistory) ? candidate.tutorHistory : [],
    };
    return { ok: true, state: merged };
  } catch {
    return { ok: false, error: 'Could not parse JSON file.' };
  }
}
