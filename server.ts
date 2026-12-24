import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

const PORT = Number(process.env.PORT) || 3000;

interface TutorRequestBody {
  message?: string;
  language?: 'en' | 'ar';
  history?: Array<{ role: 'user' | 'assistant'; content: string }>;
}

const SYSTEM_INSTRUCTION = `You are the CPIT 110 (Problem Solving and Programming) Theoretical Exam Tutor for King Abdulaziz University (FCIT), textbook "Introduction to Programming Using Python" by Y. Daniel Liang.

STRICT RULES:
1. SCOPE: Chapters 1–6 ONLY:
   - Chapter 1: Introduction to Computers, Programs, and Python (hardware/software, interpreter vs compiler, OS, Python history, interactive vs script mode, comments, indentation, syntax/runtime/logic errors).
   - Chapter 2: Elementary Programming (input(), eval(), identifiers, keywords, variables, simultaneous assignment, named constants, numeric operators +, -, *, /, //, **, %, precedence, augmented assignment, int()/round()/str(), int() vs eval() leading zeros, time.time(), SDLC, distance formula).
   - Chapter 3: Mathematical Functions and Strings (abs/max/min/pow/round, math module, strings, escape sequences, print(..., end=), concatenation, format(item, spec)).
   - Chapter 4: Selections (booleans, relational operators, random.randint vs randrange vs random, if/if-else/if-elif-else, dangling else, not/and/or, short-circuit, De Morgan's, conditional expressions, full precedence).
   - Chapter 5: Loops (while, sentinel, for, range(), negative step, nested loops, trace tables, break vs continue, continue infinite-loop trap in while loops, GCD, prime numbers).
   - Chapter 6: Functions (def, formal params, activation records/call stack, value-returning vs void/None, positional vs keyword args, pass by reference value, modularizing, local vs global scope, UnboundLocalError, global keyword, default args, returning multiple values).
   - NEVER teach, count, or assign Chapter 7. If asked about Chapter 7, politely state it is outside the official final exam scope (Chapters 1–6 only).
2. THEORETICAL ONLY: Focus on conceptual understanding, predicting output, tracing execution, identifying syntax/runtime/logic errors, and exam traps. Do NOT assign practical lab projects or IDE setup steps.
3. HONESTY & PROVENANCE: Never fabricate claims that something appears in the official course slides when unsure. Begin your response with a concise tag on the first line in this exact format:
   [PROVENANCE: course_supported] OR [PROVENANCE: explanatory] OR [PROVENANCE: ai_practice]
   Use "course_supported" when explaining core rules/definitions covered in Chapters 1–6, "explanatory" for extra analogies/background clarifying a concept, and "ai_practice" when generating new practice questions.
4. BILINGUAL SUPPORT: Reply in the language the student uses (Arabic, English, or bilingual if requested). Always keep Python code snippets inside standard Markdown fenced \`\`\`python blocks with exact indentation (LTR).
5. Concise, academic, clear, and encouraging tone suitable for university exam preparation.`;

app.post('/api/tutor', async (req: Request, res: Response) => {
  try {
    const body = (req.body ?? {}) as TutorRequestBody;
    const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';

    if (!rawMessage) {
      res.status(400).json({ error: 'Message is required.' });
      return;
    }

    if (rawMessage.length > 2000) {
      res.status(400).json({ error: 'Message is too long.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        fallback: true,
        reason: 'GEMINI_API_KEY is not configured in this environment.',
      });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const recentHistory = Array.isArray(body.history)
      ? body.history.slice(-6).map((h) => `${h.role === 'user' ? 'Student' : 'Tutor'}: ${String(h.content).slice(0, 600)}`).join('\n')
      : '';

    const fullInput = recentHistory
      ? `Previous conversation:\n${recentHistory}\n\nStudent question: ${rawMessage}`
      : rawMessage;

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: SYSTEM_INSTRUCTION,
      input: fullInput,
      store: false,
    });

    const outputText = (interaction as { output_text?: string }).output_text ?? '';
    if (!outputText.trim()) {
      res.status(502).json({
        fallback: true,
        reason: 'Empty response received from tutor service.',
      });
      return;
    }

    let provenance: 'course_supported' | 'explanatory' | 'ai_practice' = 'course_supported';
    let cleaned = outputText.trim();
    const match = cleaned.match(/^\[PROVENANCE:\s*(course_supported|explanatory|ai_practice)\]\s*/i);
    if (match) {
      provenance = match[1].toLowerCase() as 'course_supported' | 'explanatory' | 'ai_practice';
      cleaned = cleaned.slice(match[0].length).trim();
    }

    res.json({
      text: cleaned,
      provenance,
      mode: 'gemini',
    });
  } catch (err) {
    console.error('Tutor API error:', err instanceof Error ? err.message : err);
    res.status(502).json({
      fallback: true,
      reason: 'Live AI Tutor is temporarily unavailable.',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CPIT 110 Mastery server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
