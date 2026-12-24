import { useRef, useState, type ChangeEvent } from 'react';
import {
  Download,
  Upload,
  RotateCcw,
  Sun,
  Moon,
  Globe,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { exportProgressJson, parseAndValidateImport } from '../lib/storage.ts';

export function SettingsView() {
  const {
    state,
    lang,
    theme,
    t,
    setLanguage,
    setTheme,
    updateSettings,
    importProgress,
    resetProgress,
  } = useApp();
  const isAr = lang === 'ar';

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [showResetModal, setShowResetModal] = useState(false);

  const handleExport = () => {
    try {
      const json = exportProgressJson(state);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cpit110-mastery-progress-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setStatusMessage({ type: 'success', text: t.settings.exportSuccess });
    } catch {
      setStatusMessage({ type: 'error', text: t.settings.importError });
    }
  };

  const handleImportFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const raw = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseAndValidateImport(raw);
      if (parsed.ok) {
        importProgress(parsed.state);
        setStatusMessage({ type: 'success', text: t.settings.importSuccess });
      } else {
        setStatusMessage({ type: 'error', text: `${t.settings.importError} (${parsed.error})` });
      }
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.onerror = () => {
      setStatusMessage({ type: 'error', text: t.settings.importError });
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(file);
  };

  const handleConfirmReset = () => {
    resetProgress();
    setShowResetModal(false);
    setStatusMessage({ type: 'success', text: t.settings.resetDone });
  };

  return (
    <div className="flex flex-col gap-6 pb-8 max-w-3xl mx-auto w-full">
      <header className="flex flex-col gap-1">
        <h1 className="text-[24px] sm:text-[28px] font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface">
          {t.settings.title}
        </h1>
        <p className="text-[14px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
          {t.settings.subtitle}
        </p>
      </header>

      {statusMessage && (
        <div
          className={`p-3.5 rounded-xl border text-[13.5px] font-medium flex items-center gap-2 ${
            statusMessage.type === 'success'
              ? 'bg-success-soft border-success/40 text-success-text'
              : 'bg-error-soft border-error/40 text-error-text'
          }`}
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertTriangle className="w-4 h-4 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Language & Appearance */}
      <section className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 sm:p-6 flex flex-col gap-5">
        <h2 className="text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
          {t.settings.langAppearance}
        </h2>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-2.5">
            <Globe className="w-4 h-4 text-light-primary dark:text-dark-primary mt-1 shrink-0" />
            <div>
              <p className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.settings.interfaceLang}
              </p>
              <p className="text-[12.5px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {t.settings.interfaceLangDesc}
              </p>
            </div>
          </div>
          <div className="inline-flex p-1 rounded-lg bg-light-surface-subtle dark:bg-dark-surface-subtle border border-light-outline dark:border-dark-outline">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`min-h-[36px] px-3.5 rounded text-[13px] font-medium ${
                lang === 'en'
                  ? 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline'
                  : 'text-light-on-surface-muted dark:text-dark-on-surface-muted'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('ar')}
              className={`min-h-[36px] px-3.5 rounded text-[13px] font-medium ${
                lang === 'ar'
                  ? 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline'
                  : 'text-light-on-surface-muted dark:text-dark-on-surface-muted'
              }`}
            >
              العربية
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-light-outline dark:border-dark-outline flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-2.5">
            {theme === 'dark' ? (
              <Moon className="w-4 h-4 text-light-primary dark:text-dark-primary mt-1 shrink-0" />
            ) : (
              <Sun className="w-4 h-4 text-light-primary dark:text-dark-primary mt-1 shrink-0" />
            )}
            <div>
              <p className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                {t.settings.colorTheme}
              </p>
              <p className="text-[12.5px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
                {t.settings.colorThemeDesc}
              </p>
            </div>
          </div>
          <div className="inline-flex p-1 rounded-lg bg-light-surface-subtle dark:bg-dark-surface-subtle border border-light-outline dark:border-dark-outline">
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`min-h-[36px] px-3.5 rounded text-[13px] font-medium ${
                theme === 'light'
                  ? 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline'
                  : 'text-light-on-surface-muted dark:text-dark-on-surface-muted'
              }`}
            >
              {t.settings.light}
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`min-h-[36px] px-3.5 rounded text-[13px] font-medium ${
                theme === 'dark'
                  ? 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline'
                  : 'text-light-on-surface-muted dark:text-dark-on-surface-muted'
              }`}
            >
              {t.settings.dark}
            </button>
          </div>
        </div>
      </section>

      {/* Study Preferences */}
      <section className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 sm:p-6 flex flex-col gap-4">
        <h2 className="text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
          {t.settings.studyPrefs}
        </h2>

        <label className="flex items-center justify-between gap-4 cursor-pointer">
          <div>
            <p className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {t.settings.showArabicDefault}
            </p>
            <p className="text-[12.5px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {t.settings.showArabicDesc}
            </p>
          </div>
          <input
            type="checkbox"
            checked={state.settings.showArabicByDefault}
            onChange={(e) => updateSettings({ showArabicByDefault: e.target.checked })}
            className="w-5 h-5 rounded accent-accent shrink-0"
          />
        </label>

        <div className="pt-3 border-t border-light-outline dark:border-dark-outline grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">
              {t.settings.dailyGoalLabel}
            </span>
            <select
              value={state.settings.dailyGoalMinutes}
              onChange={(e) => updateSettings({ dailyGoalMinutes: Number(e.target.value) })}
              className="min-h-[42px] px-3 rounded-lg border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-[13.5px] text-light-on-surface dark:text-dark-on-surface tabular-nums"
            >
              <option value={30}>30 min / day</option>
              <option value={45}>45 min / day</option>
              <option value={60}>60 min / day</option>
              <option value={90}>90 min / day</option>
              <option value={120}>120 min / day</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">
              {t.settings.masteryTargetLabel}
            </span>
            <select
              value={state.settings.masteryTarget}
              onChange={(e) => updateSettings({ masteryTarget: Number(e.target.value) })}
              className="min-h-[42px] px-3 rounded-lg border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-[13.5px] text-light-on-surface dark:text-dark-on-surface tabular-nums"
            >
              <option value={80}>80%</option>
              <option value={85}>85%</option>
              <option value={90}>90% ({isAr ? 'موصى به' : 'Recommended'})</option>
              <option value={95}>95%</option>
              <option value={100}>100%</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">
              {t.settings.examDateLabel}
            </span>
            <input
              type="date"
              value={state.settings.examDate ?? ''}
              onChange={(e) =>
                updateSettings({ examDate: e.target.value ? e.target.value : null })
              }
              className="min-h-[42px] px-3 rounded-lg border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-[13.5px] text-light-on-surface dark:text-dark-on-surface"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">
              {t.settings.reminderTimeLabel}
            </span>
            <input
              type="time"
              value={state.settings.reviewReminderTime}
              onChange={(e) => updateSettings({ reviewReminderTime: e.target.value })}
              className="min-h-[42px] px-3 rounded-lg border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-[13.5px] text-light-on-surface dark:text-dark-on-surface"
            />
          </label>
        </div>
      </section>

      {/* Data Management */}
      <section className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-5 sm:p-6 flex flex-col gap-5">
        <h2 className="text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
          {t.settings.dataManagement}
        </h2>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle"
          >
            <Download className="w-4 h-4" />
            <span>{t.settings.exportJson}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-subtle dark:hover:bg-dark-surface-subtle"
          >
            <Upload className="w-4 h-4" />
            <span>{t.settings.importJson}</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>

        <div className="pt-4 border-t border-light-outline dark:border-dark-outline flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[14px] font-semibold text-error-text dark:text-error">
              {t.settings.resetProgress}
            </p>
            <p className="text-[12.5px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
              {t.settings.resetDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowResetModal(true)}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-error-soft border border-error text-error-text dark:text-error text-[14px] font-medium hover:opacity-90 shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.settings.resetProgress}</span>
          </button>
        </div>
      </section>

      {/* In-App Reset Confirmation Modal */}
      {showResetModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-confirm-title"
        >
          <div className="w-full max-w-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-6 flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-error shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1.5">
                <h2
                  id="reset-confirm-title"
                  className="text-[17px] font-semibold text-light-on-surface dark:text-dark-on-surface"
                >
                  {t.settings.resetConfirmTitle}
                </h2>
                <p className="text-[14px] text-light-on-surface-muted dark:text-dark-on-surface-muted leading-relaxed">
                  {t.settings.resetConfirmBody}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="min-h-[42px] px-4 py-2 rounded-lg border border-light-outline dark:border-dark-outline text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface"
              >
                {t.settings.cancel}
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="min-h-[42px] px-4 py-2 rounded-lg bg-error text-white text-[14px] font-medium hover:opacity-90"
              >
                {t.settings.confirmReset}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
