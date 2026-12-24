export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';
export type ChapterNumber = 1 | 2 | 3 | 4 | 5 | 6;
export type Difficulty = 'Easy' | 'Medium' | 'Hard' | 'Expert';
export type QuestionSource = 'ORIGINAL_UNIVERSITY' | 'AI_GENERATED';
export type QuestionType =
  | 'Conceptual'
  | 'Predict Output'
  | 'Code Tracing'
  | 'Error Identification'
  | 'Variable Tracking'
  | 'Comparison'
  | 'Syntax'
  | 'Scope & Functions';

export type OptionLetter = 'A' | 'B' | 'C' | 'D' | 'E';

export interface QuestionOption {
  letter: OptionLetter;
  text: string;
  isCode?: boolean;
}

export interface Question {
  id: string;
  chapter: ChapterNumber;
  topicId: string;
  topicTitle: string;
  section?: string;
  source: QuestionSource;
  originalNumber?: number;
  difficulty: Difficulty;
  type: QuestionType;
  prompt: string;
  promptAr?: string;
  code?: string;
  options: QuestionOption[];
  correctAnswer: OptionLetter;
  conceptTested: string;
  conceptTestedAr: string;
  explanation: string;
  explanationAr: string;
  optionExplanations: Record<string, string>;
  optionExplanationsAr?: Record<string, string>;
  needsReview?: boolean;
  reviewNote?: string;
  traceExerciseId?: string;
}

export interface TerminologyItem {
  term: string;
  termAr: string;
  definitionEn: string;
  definitionAr: string;
}

export interface WorkedExample {
  title: string;
  titleAr: string;
  code: string;
  output?: string;
  walkthroughEn: string;
  walkthroughAr: string;
}

export interface Lesson {
  id: string;
  chapter: ChapterNumber;
  section: string;
  title: string;
  titleAr: string;
  readingMinutes: number;
  examWeight: 'High' | 'Medium' | 'Core';
  objectives: string[];
  objectivesAr: string[];
  terminology: TerminologyItem[];
  layerA: {
    heading: string;
    content: string;
  };
  layerB: {
    heading: string;
    content: string;
  };
  layerC: {
    heading: string;
    content: string;
  };
  examples: WorkedExample[];
  commonMistakes: { en: string; ar: string }[];
  examNotes: { en: string; ar: string }[];
  traceExerciseId?: string;
}

export interface ChapterData {
  number: ChapterNumber;
  title: string;
  titleAr: string;
  overviewEn: string;
  overviewAr: string;
  objectives: string[];
  objectivesAr: string[];
  originalMcqCount: number;
  lessons: Lesson[];
}

export interface ConfusingConceptPair {
  id: string;
  chapterLabels: string;
  chapters: ChapterNumber[];
  title: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  items: {
    term: string;
    labelEn: string;
    labelAr: string;
    definitionEn: string;
    definitionAr: string;
    exampleCode: string;
    exampleNoteEn: string;
    exampleNoteAr: string;
  }[];
  exactDifferenceEn: string;
  exactDifferenceAr: string;
  examTraps: { en: string; ar: string }[];
  quizQuestionId?: string;
}

export interface TraceStep {
  line: number;
  statement: string;
  variables: Record<string, string>;
  output: string;
  noteEn: string;
  noteAr: string;
}

export type TraceCategory =
  | 'Predict Output'
  | 'Trace Code'
  | 'Find Error'
  | 'Variable Tracking'
  | 'Conditional Execution'
  | 'Loop Execution'
  | 'Nested Loops'
  | 'Function Calls'
  | 'Return Values'
  | 'Local & Global Scope';

export interface TracingExercise {
  id: string;
  chapter: ChapterNumber;
  category: TraceCategory;
  difficulty: Difficulty;
  title: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  filename: string;
  code: string;
  variableNames: string[];
  steps: TraceStep[];
  finalAnswerEn: string;
  finalAnswerAr: string;
  examTipEn: string;
  examTipAr: string;
}

export type FlashcardCategory =
  | 'Definitions'
  | 'Rules'
  | 'Terminology'
  | 'Syntax'
  | 'Common Mistakes'
  | 'Confusing Concepts'
  | 'Exam Traps';

export interface Flashcard {
  id: string;
  chapter: ChapterNumber;
  category: FlashcardCategory;
  frontEn: string;
  frontAr: string;
  frontCode?: string;
  backEn: string;
  backAr: string;
  backCode?: string;
  tipEn?: string;
  tipAr?: string;
}

export interface FlashcardProgress {
  cardId: string;
  reps: number;
  intervalDays: number;
  easeFactor: number;
  dueAt: string; // ISO string
  lastReviewedAt?: string;
}

export interface QuestionAttempt {
  questionId: string;
  chapter: ChapterNumber;
  topicId: string;
  selected: OptionLetter;
  correct: OptionLetter;
  isCorrect: boolean;
  timestamp: string;
  mode: 'quiz' | 'exam' | 'mistake_retry';
}

export interface MistakeRecord {
  questionId: string;
  chapter: ChapterNumber;
  topicId: string;
  conceptTested: string;
  wrongCount: number;
  correctAfterWrongCount: number;
  lastWrongAt: string;
  lastAttemptAt: string;
  lastSelected: OptionLetter;
  explanationViewed: boolean;
  resolved: boolean; // only true after consistent correct retries, NEVER on viewing explanation
}

export type ExamMode =
  | 'chapter'
  | 'combined'
  | 'comprehensive'
  | 'difficult'
  | 'differences'
  | 'tracing'
  | 'randomized';

export interface ExamConfig {
  mode: ExamMode;
  title: string;
  chapters: ChapterNumber[];
  questionCount: number;
  timerMinutes: number | null; // null = untimed
  difficulty?: Difficulty | 'Mixed';
  sourceFilter?: QuestionSource | 'ALL';
}

export interface ExamResult {
  id: string;
  mode: ExamMode;
  title: string;
  chapters: ChapterNumber[];
  questionIds: string[];
  answers: Record<string, OptionLetter | null>;
  flaggedIds: string[];
  score: number;
  total: number;
  percentage: number;
  grade: string;
  durationSeconds: number;
  submittedAt: string;
  weakTopics: { topicId: string; topicTitle: string; chapter: ChapterNumber; missed: number; total: number }[];
}

export interface StudyPlanItem {
  id: string;
  dayIndex: number; // 0-6 (Sun-Sat)
  chapter: ChapterNumber;
  titleEn: string;
  titleAr: string;
  minutes: number;
  completed: boolean;
}

export interface TutorMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  provenance?: 'course_supported' | 'explanatory' | 'ai_practice';
  mode?: 'gemini' | 'local_fallback';
  code?: string;
  timestamp: string;
}

export interface UserSettings {
  language: Language;
  theme: Theme;
  showArabicByDefault: boolean;
  dailyGoalMinutes: number;
  reviewReminderTime: string;
  masteryTarget: number; // default 90
  examDate: string | null;
}

export interface StudentProgressState {
  version: 1;
  attempts: QuestionAttempt[];
  mistakes: Record<string, MistakeRecord>;
  completedLessonIds: string[];
  completedTraceIds: string[];
  examHistory: ExamResult[];
  flashcards: Record<string, FlashcardProgress>;
  studyPlan: StudyPlanItem[];
  studyMinutesToday: number;
  lastStudyDate: string | null; // YYYY-MM-DD
  streakDays: number;
  activeDays: string[]; // YYYY-MM-DD
  settings: UserSettings;
  tutorHistory: TutorMessage[];
}

export type AppView =
  | 'dashboard'
  | 'chapters'
  | 'chapter_learning'
  | 'lesson_reader'
  | 'quiz'
  | 'code_tracing'
  | 'confusing_concepts'
  | 'exam_simulator'
  | 'exam_results'
  | 'my_mistakes'
  | 'flashcards'
  | 'ai_tutor'
  | 'study_planner'
  | 'settings';

export interface RouteParams {
  chapter?: ChapterNumber;
  lessonId?: string;
  topicId?: string;
  traceId?: string;
  questionIds?: string[];
  sourceFilter?: QuestionSource | 'ALL';
  examResultId?: string;
  pairId?: string;
}
