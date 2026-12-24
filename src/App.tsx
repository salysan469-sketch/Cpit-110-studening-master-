/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppProvider, useApp } from './context/AppContext.tsx';
import { Layout } from './components/Layout.tsx';
import { DashboardView } from './views/DashboardView.tsx';
import { ChaptersView } from './views/ChaptersView.tsx';
import { ChapterLearningView } from './views/ChapterLearningView.tsx';
import { LessonReaderView } from './views/LessonReaderView.tsx';
import { QuizView } from './views/QuizView.tsx';
import { CodeTracingView } from './views/CodeTracingView.tsx';
import { ConfusingConceptsView } from './views/ConfusingConceptsView.tsx';
import { ExamSimulatorView } from './views/ExamSimulatorView.tsx';
import { ExamResultsView } from './views/ExamResultsView.tsx';
import { MyMistakesView } from './views/MyMistakesView.tsx';
import { FlashcardsView } from './views/FlashcardsView.tsx';
import { AITutorView } from './views/AITutorView.tsx';
import { StudyPlannerView } from './views/StudyPlannerView.tsx';
import { SettingsView } from './views/SettingsView.tsx';

function ViewRouter() {
  const { activeView } = useApp();

  switch (activeView) {
    case 'dashboard':
      return <DashboardView />;
    case 'chapters':
      return <ChaptersView />;
    case 'chapter_learning':
      return <ChapterLearningView />;
    case 'lesson_reader':
      return <LessonReaderView />;
    case 'quiz':
      return <QuizView />;
    case 'code_tracing':
      return <CodeTracingView />;
    case 'confusing_concepts':
      return <ConfusingConceptsView />;
    case 'exam_simulator':
      return <ExamSimulatorView />;
    case 'exam_results':
      return <ExamResultsView />;
    case 'my_mistakes':
      return <MyMistakesView />;
    case 'flashcards':
      return <FlashcardsView />;
    case 'ai_tutor':
      return <AITutorView />;
    case 'study_planner':
      return <StudyPlannerView />;
    case 'settings':
      return <SettingsView />;
    default:
      return <DashboardView />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <Layout>
        <ViewRouter />
      </Layout>
    </AppProvider>
  );
}
