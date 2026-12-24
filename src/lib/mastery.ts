import type {
  ChapterData,
  ChapterNumber,
  Difficulty,
  MistakeRecord,
  Question,
  StudentProgressState,
} from '../types/index.ts';

export const OFFICIAL_CHAPTERS: ChapterNumber[] = [1, 2, 3, 4, 5, 6];

export interface ChapterMasteryStat {
  chapter: ChapterNumber;
  attempted: number;
  uniqueAnswered: number;
  correct: number;
  accuracy: number;
  lessonsCompleted: number;
  lessonsTotal: number;
  mastery: number;
  status: 'not_started' | 'needs_focus' | 'in_progress' | 'proficient' | 'mastered';
}

export interface TopicMasteryStat {
  topicId: string;
  topicTitle: string;
  chapter: ChapterNumber;
  answered: number;
  uniqueAnswered: number;
  correct: number;
  accuracy: number;
  mastered: boolean;
}

export interface AdaptiveRecommendation {
  topicId: string;
  topicTitle: string;
  chapter: ChapterNumber;
  recommendedDifficulty: Difficulty;
  repeatedMistakes: number;
  reasonEn: string;
  reasonAr: string;
}

export function getGradeFromPercentage(pct: number): string {
  if (pct >= 95) return 'A+';
  if (pct >= 90) return 'A';
  if (pct >= 85) return 'B+';
  if (pct >= 80) return 'B';
  if (pct >= 75) return 'C+';
  if (pct >= 70) return 'C';
  if (pct >= 65) return 'D+';
  if (pct >= 60) return 'D';
  return 'F';
}

export function computeChapterStats(
  state: StudentProgressState,
  chapters: ChapterData[],
  questions: Question[]
): ChapterMasteryStat[] {
  const target = state.settings.masteryTarget || 90;

  return OFFICIAL_CHAPTERS.map((ch) => {
    const chData = chapters.find((c) => c.number === ch);
    const chLessons = chData?.lessons ?? [];
    const lessonsTotal = chLessons.length;
    const lessonsCompleted = chLessons.filter((l) =>
      state.completedLessonIds.includes(l.id)
    ).length;

    const chAttempts = state.attempts.filter((a) => a.chapter === ch);
    const attempted = chAttempts.length;
    const correct = chAttempts.filter((a) => a.isCorrect).length;
    const uniqueIds = new Set(chAttempts.map((a) => a.questionId));
    const uniqueAnswered = uniqueIds.size;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    const chQuestionCount = Math.max(
      1,
      questions.filter((q) => q.chapter === ch).length
    );

    const lessonRatio = lessonsTotal > 0 ? lessonsCompleted / lessonsTotal : 0;
    const coverageRatio = Math.min(1, uniqueAnswered / Math.min(chQuestionCount, 10));

    // Mastery blends accuracy (65%), lesson completion (20%), and multi-question coverage (15%).
    // NEVER marks mastered from a single correct answer.
    let mastery = 0;
    if (attempted > 0 || lessonsCompleted > 0) {
      mastery = Math.round(
        (accuracy * 0.65) + (lessonRatio * 100 * 0.2) + (coverageRatio * 100 * 0.15)
      );
      if (uniqueAnswered < 3 && mastery >= target) {
        mastery = Math.min(mastery, 79);
      }
    }

    let status: ChapterMasteryStat['status'] = 'not_started';
    if (attempted === 0 && lessonsCompleted === 0) {
      status = 'not_started';
    } else if (mastery >= target && uniqueAnswered >= 4 && accuracy >= target) {
      status = 'mastered';
    } else if (mastery >= 75) {
      status = 'proficient';
    } else if (mastery >= 55) {
      status = 'in_progress';
    } else {
      status = 'needs_focus';
    }

    return {
      chapter: ch,
      attempted,
      uniqueAnswered,
      correct,
      accuracy,
      lessonsCompleted,
      lessonsTotal,
      mastery,
      status,
    };
  });
}

export function computeTopicStats(
  state: StudentProgressState,
  questions: Question[]
): TopicMasteryStat[] {
  const target = state.settings.masteryTarget || 90;
  const qMap = new Map<string, Question>();
  for (const q of questions) {
    if (q.chapter >= 1 && q.chapter <= 6) {
      qMap.set(q.id, q);
    }
  }

  const agg = new Map<
    string,
    { topicId: string; topicTitle: string; chapter: ChapterNumber; answered: number; correct: number; unique: Set<string> }
  >();

  for (const a of state.attempts) {
    if (a.chapter < 1 || a.chapter > 6) continue;
    const q = qMap.get(a.questionId);
    const title = q?.topicTitle ?? a.topicId;
    const entry = agg.get(a.topicId) ?? {
      topicId: a.topicId,
      topicTitle: title,
      chapter: a.chapter,
      answered: 0,
      correct: 0,
      unique: new Set<string>(),
    };
    entry.answered += 1;
    if (a.isCorrect) entry.correct += 1;
    entry.unique.add(a.questionId);
    agg.set(a.topicId, entry);
  }

  return Array.from(agg.values()).map((e) => {
    const accuracy = e.answered > 0 ? Math.round((e.correct / e.answered) * 100) : 0;
    const mastered = e.unique.size >= 3 && accuracy >= target;
    return {
      topicId: e.topicId,
      topicTitle: e.topicTitle,
      chapter: e.chapter,
      answered: e.answered,
      uniqueAnswered: e.unique.size,
      correct: e.correct,
      accuracy,
      mastered,
    };
  });
}

export function computeOverallDashboardMetrics(
  state: StudentProgressState,
  chapters: ChapterData[],
  questions: Question[]
) {
  const chapterStats = computeChapterStats(state, chapters, questions);
  const topicStats = computeTopicStats(state, questions);

  const validAttempts = state.attempts.filter((a) => a.chapter >= 1 && a.chapter <= 6);
  const totalAnswered = validAttempts.length;
  const totalCorrect = validAttempts.filter((a) => a.isCorrect).length;
  const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const totalLessons = chapters.reduce((sum, c) => sum + c.lessons.length, 0);
  const completedLessons = chapters.reduce(
    (sum, c) => sum + c.lessons.filter((l) => state.completedLessonIds.includes(l.id)).length,
    0
  );
  const studyProgress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const overallMastery =
    chapterStats.length > 0
      ? Math.round(chapterStats.reduce((sum, c) => sum + c.mastery, 0) / chapterStats.length)
      : 0;

  const recentExams = state.examHistory.slice(0, 5);
  const avgExam =
    recentExams.length > 0
      ? Math.round(recentExams.reduce((sum, e) => sum + e.percentage, 0) / recentExams.length)
      : overallMastery;

  const examReadiness =
    totalAnswered === 0 && completedLessons === 0
      ? 0
      : Math.min(100, Math.round(overallMastery * 0.55 + avgExam * 0.3 + studyProgress * 0.15));

  const startedChapters = chapterStats.filter((c) => c.attempted > 0 || c.lessonsCompleted > 0);
  const strongestChapters = [...startedChapters]
    .sort((a, b) => b.mastery - a.mastery)
    .slice(0, 2);
  const weakestChapters = [...startedChapters]
    .filter((c) => c.mastery < (state.settings.masteryTarget || 90))
    .sort((a, b) => a.mastery - b.mastery)
    .slice(0, 2);

  const strongestTopics = [...topicStats]
    .filter((t) => t.accuracy >= 70)
    .sort((a, b) => b.accuracy - a.accuracy)
    .slice(0, 3);
  const weakestTopics = [...topicStats]
    .filter((t) => t.accuracy < (state.settings.masteryTarget || 90))
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 3);

  const activeMistakes = (Object.values(state.mistakes) as MistakeRecord[]).filter(
    (m) => !m.resolved && m.chapter >= 1 && m.chapter <= 6
  );
  const remainingTopics = Math.max(0, totalLessons - completedLessons);

  return {
    chapterStats,
    topicStats,
    totalAnswered,
    totalCorrect,
    accuracy,
    totalLessons,
    completedLessons,
    remainingTopics,
    studyProgress,
    overallMastery,
    examReadiness,
    projectedGrade: totalAnswered === 0 ? '—' : getGradeFromPercentage(examReadiness),
    strongestChapters,
    weakestChapters,
    strongestTopics,
    weakestTopics,
    activeMistakeCount: activeMistakes.length,
    recentExams,
  };
}

export function getAdaptiveRecommendation(
  state: StudentProgressState,
  questions: Question[],
  topicId?: string
): AdaptiveRecommendation | null {
  const mistakes = (Object.values(state.mistakes) as MistakeRecord[]).filter(
    (m) => !m.resolved && (!topicId || m.topicId === topicId)
  );
  if (mistakes.length === 0) return null;

  const grouped = new Map<string, { count: number; chapter: ChapterNumber; topicTitle: string }>();
  for (const m of mistakes) {
    const q = questions.find((item) => item.id === m.questionId);
    const prev = grouped.get(m.topicId) ?? {
      count: 0,
      chapter: m.chapter,
      topicTitle: q?.topicTitle ?? m.topicId,
    };
    prev.count += m.wrongCount;
    grouped.set(m.topicId, prev);
  }

  const worst = Array.from(grouped.entries()).sort((a, b) => b[1].count - a[1].count)[0];
  if (!worst) return null;

  const [worstTopicId, meta] = worst;
  const recommendedDifficulty: Difficulty =
    meta.count >= 4 ? 'Easy' : meta.count >= 2 ? 'Medium' : 'Hard';

  return {
    topicId: worstTopicId,
    topicTitle: meta.topicTitle,
    chapter: meta.chapter,
    recommendedDifficulty,
    repeatedMistakes: meta.count,
    reasonEn: `Adaptive review detected ${meta.count} mistake(s) in ${meta.topicTitle}. Starting at ${recommendedDifficulty} difficulty with simpler explanations before ramping back up.`,
    reasonAr: `رصد المحرك التكيّفي ${meta.count} خطأ في موضوع ${meta.topicTitle}. نوصي بالبدء بمستوى ${recommendedDifficulty} مع شرح مبسّط ثم التدرّج للأصعب.`,
  };
}
