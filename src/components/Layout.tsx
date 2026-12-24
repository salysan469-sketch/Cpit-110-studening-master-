import React, { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Bot,
  CalendarDays,
  ClipboardCheck,
  GitCompareArrows,
  GraduationCap,
  HelpCircle,
  Home,
  Languages,
  Layers,
  LayoutDashboard,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Sun,
  Terminal,
  User,
} from 'lucide-react';
import type { AppView } from '../types/index.ts';
import { useApp } from '../context/AppContext.tsx';

interface NavItem {
  view: AppView;
  labelKey:
    | 'dashboard'
    | 'chapters'
    | 'chapter_learning'
    | 'quiz'
    | 'code_tracing'
    | 'confusing_concepts'
    | 'exam_simulator'
    | 'my_mistakes'
    | 'flashcards'
    | 'ai_tutor'
    | 'study_planner'
    | 'settings';
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { activeView, lang, theme, t, activeMistakeCount, navigate, setLanguage, setTheme } =
    useApp();
  const [collapsed, setCollapsed] = useState(false);

  const navItems: NavItem[] = [
    { view: 'dashboard', labelKey: 'dashboard', icon: LayoutDashboard },
    { view: 'chapters', labelKey: 'chapters', icon: BookOpen },
    { view: 'chapter_learning', labelKey: 'chapter_learning', icon: GraduationCap },
    { view: 'quiz', labelKey: 'quiz', icon: HelpCircle },
    { view: 'code_tracing', labelKey: 'code_tracing', icon: Terminal },
    { view: 'confusing_concepts', labelKey: 'confusing_concepts', icon: GitCompareArrows },
    { view: 'exam_simulator', labelKey: 'exam_simulator', icon: ClipboardCheck },
    {
      view: 'my_mistakes',
      labelKey: 'my_mistakes',
      icon: AlertCircle,
      badge: activeMistakeCount,
    },
    { view: 'flashcards', labelKey: 'flashcards', icon: Layers },
    { view: 'ai_tutor', labelKey: 'ai_tutor', icon: Bot },
    { view: 'study_planner', labelKey: 'study_planner', icon: CalendarDays },
    { view: 'settings', labelKey: 'settings', icon: Settings },
  ];

  const isActiveView = (itemView: AppView): boolean => {
    if (itemView === activeView) return true;
    if (itemView === 'chapter_learning' && activeView === 'lesson_reader') return true;
    if (itemView === 'exam_simulator' && activeView === 'exam_results') return true;
    return false;
  };

  const viewTitleMap: Record<AppView, string> = {
    dashboard: t.nav.dashboard,
    chapters: t.nav.chapters,
    chapter_learning: t.nav.chapter_learning,
    lesson_reader: t.nav.chapter_learning,
    quiz: t.nav.quiz,
    code_tracing: t.nav.code_tracing,
    confusing_concepts: t.nav.confusing_concepts,
    exam_simulator: t.nav.exam_simulator,
    exam_results: t.results.title,
    my_mistakes: t.nav.my_mistakes,
    flashcards: t.nav.flashcards,
    ai_tutor: t.nav.ai_tutor,
    study_planner: t.nav.study_planner,
    settings: t.nav.settings,
  };

  const mobileNavItems: {
    view: AppView;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    matchViews: AppView[];
  }[] = [
    {
      view: 'dashboard',
      label: t.nav.homeShort,
      icon: Home,
      matchViews: ['dashboard'],
    },
    {
      view: 'chapters',
      label: t.nav.learnShort,
      icon: BookOpen,
      matchViews: ['chapters', 'chapter_learning', 'lesson_reader', 'confusing_concepts'],
    },
    {
      view: 'quiz',
      label: t.nav.practiceShort,
      icon: HelpCircle,
      matchViews: ['quiz', 'code_tracing', 'my_mistakes', 'flashcards', 'ai_tutor'],
    },
    {
      view: 'exam_simulator',
      label: t.nav.examsShort,
      icon: ClipboardCheck,
      matchViews: ['exam_simulator', 'exam_results'],
    },
    {
      view: 'settings',
      label: t.nav.profileShort,
      icon: User,
      matchViews: ['settings', 'study_planner'],
    },
  ];

  // Distraction-free chrome for active lesson reader
  const isLessonReader = activeView === 'lesson_reader';

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-light-background dark:bg-dark-background text-light-on-surface dark:text-dark-on-surface overflow-x-hidden">
      {/* Desktop Collapsible Sidebar */}
      {!isLessonReader && (
        <aside
          className={`hidden lg:flex lg:flex-col shrink-0 bg-light-surface dark:bg-dark-surface border-e border-light-outline dark:border-dark-outline sticky top-0 h-screen transition-all duration-state-change ${
            collapsed ? 'w-[72px]' : 'w-sidebar'
          }`}
        >
          <div className="h-topbar px-4 flex items-center justify-between border-b border-light-outline dark:border-dark-outline shrink-0">
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="flex items-center gap-2.5 min-w-0 text-start cursor-pointer"
            >
              <div className="w-8 h-8 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center font-bold text-xs shrink-0">
                C1
              </div>
              {!collapsed && (
                <div className="flex flex-col min-w-0">
                  <span className="font-semibold text-[15px] leading-none text-light-on-surface dark:text-dark-on-surface truncate">
                    {t.brand}
                  </span>
                  <span className="text-[11px] font-semibold tracking-wider text-light-on-surface-muted dark:text-dark-on-surface-muted mt-0.5 truncate">
                    {t.brandSub}
                  </span>
                </div>
              )}
            </button>
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={t.topbar.toggleSidebar}
              className="w-8 h-8 rounded flex items-center justify-center text-light-on-surface-muted dark:text-dark-on-surface-muted hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle transition-colors duration-state-change cursor-pointer shrink-0"
            >
              {collapsed ? (
                <PanelLeftOpen className="w-4 h-4 rtl:rotate-180" />
              ) : (
                <PanelLeftClose className="w-4 h-4 rtl:rotate-180" />
              )}
            </button>
          </div>

          <nav aria-label="Primary" className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActiveView(item.view);
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => navigate(item.view)}
                  title={collapsed ? t.nav[item.labelKey] : undefined}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center gap-3 px-3 py-2 rounded text-[14px] font-medium transition-colors duration-state-change cursor-pointer w-full text-start ${
                    collapsed ? 'justify-center px-0' : 'justify-between'
                  } ${
                    active
                      ? 'bg-primary-soft dark:bg-dark-surface-elevated text-light-primary dark:text-dark-primary'
                      : 'text-light-on-surface-muted dark:text-dark-on-surface-muted hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon className="w-[18px] h-[18px] shrink-0" />
                    {!collapsed && <span className="truncate">{t.nav[item.labelKey]}</span>}
                  </span>
                  {!collapsed && typeof item.badge === 'number' && item.badge > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-error-soft text-error-text text-xs font-semibold tabular-nums shrink-0">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-light-outline dark:border-dark-outline flex items-center gap-3 shrink-0">
            <div className="w-8 h-8 rounded-full bg-secondary-soft dark:bg-dark-surface-elevated text-light-primary dark:text-dark-primary flex items-center justify-center text-xs font-semibold shrink-0">
              ST
            </div>
            {!collapsed && (
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-medium text-light-on-surface dark:text-dark-on-surface truncate">
                  {lang === 'ar' ? 'طالب CPIT 110' : 'CPIT 110 Student'}
                </span>
                <span className="text-[11px] text-light-on-surface-muted dark:text-dark-on-surface-muted truncate">
                  {t.courseScope}
                </span>
              </div>
            )}
          </div>
        </aside>
      )}

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-0">
        {!isLessonReader && (
          <header className="h-topbar bg-light-surface dark:bg-dark-surface border-b border-light-outline dark:border-dark-outline px-4 lg:px-8 flex items-center justify-between gap-3 sticky top-0 z-20">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => navigate('dashboard')}
                className="lg:hidden w-7 h-7 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center font-bold text-xs shrink-0 cursor-pointer"
              >
                C1
              </button>
              <div className="flex items-center gap-2 min-w-0">
                <h1 className="font-semibold text-[15px] text-light-on-surface dark:text-dark-on-surface truncate">
                  {viewTitleMap[activeView]}
                </h1>
                <span className="hidden sm:inline text-[13px] text-light-on-surface-muted dark:text-dark-on-surface-muted truncate">
                  / {t.courseSubtitle}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setLanguage(lang === 'en' ? 'ar' : 'en')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle text-xs font-medium transition-colors duration-state-change cursor-pointer min-h-[36px]"
              >
                <Languages className="w-3.5 h-3.5 shrink-0" />
                <span>{t.topbar.langSwitch}</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                aria-label={t.topbar.toggleTheme}
                className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle transition-colors duration-state-change cursor-pointer"
              >
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </button>
            </div>
          </header>
        )}

        <main
          className={`flex-1 w-full mx-auto surface-enter ${
            isLessonReader ? '' : 'max-w-[1160px] p-4 lg:p-8'
          }`}
        >
          {children}
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation */}
      {!isLessonReader && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden fixed bottom-0 inset-x-0 h-bottom-nav bg-light-surface dark:bg-dark-surface border-t border-light-outline dark:border-dark-outline px-2 flex items-center justify-around z-30"
        >
          {mobileNavItems.map((item) => {
            const Icon = item.icon;
            const active = item.matchViews.includes(activeView);
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => navigate(item.view)}
                aria-current={active ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-1 min-w-[56px] min-h-[48px] rounded px-2 transition-colors duration-state-change cursor-pointer ${
                  active
                    ? 'text-light-primary dark:text-dark-primary'
                    : 'text-light-on-surface-muted dark:text-dark-on-surface-muted'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-medium leading-none">{item.label}</span>
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
