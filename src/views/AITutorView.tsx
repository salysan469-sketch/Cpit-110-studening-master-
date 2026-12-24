import { useState, useRef, useEffect, type FormEvent } from 'react';
import { Send, Trash2, Bot, User, Info } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { generateLocalTutorReply } from '../lib/localTutor.ts';
import { CodeBlock } from '../components/CodeBlock.tsx';
import type { TutorMessage } from '../types/index.ts';

export function AITutorView() {
  const { state, lang, t, addTutorMessage, clearTutorHistory } = useApp();
  const isAr = lang === 'ar';

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [fallbackActive, setFallbackActive] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.tutorHistory.length, loading]);

  const sendQuestion = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: TutorMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toISOString(),
    };
    addTutorMessage(userMsg);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          lang,
          history: state.tutorHistory.slice(-6).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      if (data && data.fallback === true) {
        setFallbackActive(true);
        const local = generateLocalTutorReply(trimmed, lang);
        addTutorMessage(local);
      } else if (data && typeof data.content === 'string' && data.content.trim().length > 0) {
        setFallbackActive(data.mode === 'local_fallback');
        const reply: TutorMessage = {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: data.content,
          provenance: data.provenance ?? 'explanatory',
          mode: data.mode ?? 'gemini',
          code: typeof data.code === 'string' ? data.code : undefined,
          timestamp: new Date().toISOString(),
        };
        addTutorMessage(reply);
      } else {
        throw new Error('Empty tutor reply');
      }
    } catch {
      // Honest fallback to preloaded local course assistant — never fake an AI response
      setFallbackActive(true);
      const local = generateLocalTutorReply(trimmed, lang);
      addTutorMessage(local);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const provenanceLabel = (prov?: TutorMessage['provenance']) => {
    if (prov === 'course_supported') {
      return { text: t.tutor.courseSupported, cls: 'bg-success-soft text-success-text' };
    }
    if (prov === 'ai_practice') {
      return {
        text: t.tutor.aiPractice,
        cls: 'bg-primary-soft dark:bg-accent/20 text-light-primary dark:text-dark-primary',
      };
    }
    return { text: t.tutor.explanatory, cls: 'bg-warning-soft text-warning-text' };
  };

  return (
    <div className="flex flex-col gap-5 pb-8 max-w-4xl mx-auto w-full">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h1 className="text-[24px] sm:text-[28px] font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface">
            {t.tutor.title}
          </h1>
          <p className="text-[14px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {t.tutor.subtitle}
          </p>
        </div>

        {state.tutorHistory.length > 0 && (
          <button
            type="button"
            onClick={clearTutorHistory}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-light-outline dark:border-dark-outline text-[13px] font-medium text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-error hover:border-error transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>{t.tutor.clearChat}</span>
          </button>
        )}
      </header>

      {fallbackActive && (
        <div className="p-3.5 rounded-xl bg-warning-soft border border-warning/40 text-warning-text text-[13px] flex items-start gap-2.5">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{t.tutor.fallbackNotice}</span>
        </div>
      )}

      {/* Messages Area */}
      <section className="bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-4 sm:p-5 flex flex-col gap-4 min-h-[340px] max-h-[60vh] overflow-y-auto">
        {state.tutorHistory.length === 0 ? (
          <div className="my-auto py-8 text-center flex flex-col items-center gap-3">
            <Bot className="w-9 h-9 text-light-primary dark:text-dark-primary" />
            <p className="text-[14px] text-light-on-surface-muted dark:text-dark-on-surface-muted max-w-md">
              {isAr
                ? 'اسأل عن أي مفهوم في الفصول 1–6، أو تتبع كود، أو مقارنة مصطلحات. يميّز المساعد بوضوح بين المعلومات المدعومة بملفات المقرر والمحتوى التوضيحي الإضافي.'
                : 'Ask about any concept in Chapters 1–6, trace a snippet, or compare confusing terms. Replies clearly distinguish course-supported facts from explanatory notes.'}
            </p>
          </div>
        ) : (
          state.tutorHistory.map((msg) => {
            const isUser = msg.role === 'user';
            const prov = provenanceLabel(msg.provenance);
            return (
              <div
                key={msg.id}
                className={`flex flex-col gap-2 max-w-2xl ${
                  isUser ? 'self-end items-end' : 'self-start items-start'
                }`}
              >
                <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
                  {isUser ? (
                    <span className="inline-flex items-center gap-1 text-light-on-surface-muted dark:text-dark-on-surface-muted font-medium">
                      <User className="w-3.5 h-3.5" />
                      {isAr ? 'أنت' : 'You'}
                    </span>
                  ) : (
                    <>
                      <span className={`px-2 py-0.5 rounded font-semibold ${prov.cls}`}>
                        {prov.text}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-light-surface-subtle dark:bg-dark-surface-subtle text-light-on-surface-muted dark:text-dark-on-surface-muted font-medium">
                        {msg.mode === 'gemini' ? t.tutor.geminiBadge : t.tutor.localBadge}
                      </span>
                    </>
                  )}
                </div>

                <div
                  className={`rounded-xl p-4 text-[14px] leading-relaxed whitespace-pre-line ${
                    isUser
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'bg-light-surface-subtle dark:bg-dark-surface-subtle border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  <p>{msg.content}</p>
                  {msg.code && (
                    <div className="mt-3">
                      <CodeBlock code={msg.code} compact />
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}

        {loading && (
          <div className="self-start px-4 py-3 rounded-xl bg-light-surface-subtle dark:bg-dark-surface-subtle border border-light-outline dark:border-dark-outline text-[13.5px] text-light-on-surface-muted dark:text-dark-on-surface-muted">
            {t.tutor.thinking}
          </div>
        )}
        <div ref={endRef} />
      </section>

      {/* Starter Prompts */}
      <div className="flex flex-wrap gap-2">
        {t.tutor.prompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={loading}
            onClick={() => void sendQuestion(prompt)}
            className="min-h-[36px] px-3 py-1.5 rounded-lg border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-[12.5px] text-light-on-surface dark:text-dark-on-surface hover:border-accent disabled:opacity-50 transition-colors"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline rounded-xl p-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.tutor.placeholder}
          className="flex-1 min-h-[42px] px-3 bg-transparent text-[14px] text-light-on-surface dark:text-dark-on-surface focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label={t.tutor.send}
          className="min-h-[42px] min-w-[42px] px-4 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[14px] font-medium inline-flex items-center justify-center gap-1.5 hover:opacity-90 disabled:opacity-40 transition-opacity shrink-0"
        >
          <Send className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
          <span className="hidden sm:inline">{t.tutor.send}</span>
        </button>
      </form>
    </div>
  );
}
