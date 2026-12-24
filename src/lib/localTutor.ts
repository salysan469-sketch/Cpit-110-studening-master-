import type { TutorMessage } from '../types/index.ts';

interface LocalEntry {
  keywords: string[];
  chapter?: number;
  provenance: 'course_supported' | 'explanatory';
  en: string;
  ar: string;
  code?: string;
}

const LOCAL_ENTRIES: LocalEntry[] = [
  {
    keywords: ['chapter 7', 'ch 7', 'ch7', 'الفصل 7', 'الفصل السابع', 'شابتر 7'],
    provenance: 'course_supported',
    en: 'This study platform strictly covers Chapters 1–6 of CPIT 110 (the official theoretical final exam scope). Content outside Chapters 1–6 is excluded from exams, mastery calculations, and tutor explanations. Ask me anything about Chapters 1–6!',
    ar: 'تغطي هذه المنصة الفصول 1–6 فقط من مقرر CPIT 110 (النطاق الرسمي للاختبار النهائي النظري). أي محتوى خارج الفصول 1–6 مستبعد من الاختبارات وحسابات الإتقان. اسألني أي سؤال ضمن الفصول 1–6!',
  },
  {
    keywords: ['//', 'floor division', 'integer division', 'قسمة صحيحة', 'divide', 'division', 'قسمة'],
    chapter: 2,
    provenance: 'course_supported',
    en: 'In Python 3 (Chapter 2.8), `/` performs **float division** and always returns a `float` (e.g., `10 / 2` is `5.0`). `//` performs **integer (floor) division** and rounds down toward negative infinity (e.g., `7 // 2` is `3`, `-7 // 2` is `-4`).',
    ar: 'في بايثون 3 (الفصل 2.8): المعامل `/` ينفذ **قسمة عشرية (Float Division)** ويرجع دائمًا `float` (مثل `10 / 2 = 5.0`). بينما `//` ينفذ **قسمة صحيحة أرضية (Floor Division)** ويقرّب للأسفل باتجاه سالب ما لا نهاية (مثل `7 // 2 = 3` و `-7 // 2 = -4`).',
    code: 'print(10 / 2)   # 5.0\nprint(7 // 2)   # 3\nprint(-7 // 2)  # -4',
  },
  {
    keywords: ['=', '==', 'assignment', 'equality', 'يساوي', 'إسناد', 'مقارنة'],
    chapter: 4,
    provenance: 'course_supported',
    en: '`=` is the **assignment operator** (Ch 2.5): it stores the right-hand value into the left-hand variable. `==` is the **equality comparison operator** (Ch 4.2): it compares two values and returns `True` or `False`. Using `=` inside an `if` condition raises a `SyntaxError`.',
    ar: 'العلامة `=` هي **معامل الإسناد** (الفصل 2.5) لتخزين قيمة في متغير. أما `==` فهي **معامل المقارنة للمساواة** (الفصل 4.2) وتعيد `True` أو `False`. استخدام `=` داخل شرط `if` يسبب خطأ `SyntaxError`.',
    code: 'x = 5        # assigns 5\nprint(x == 5) # True\n# if x = 5:   # SyntaxError!',
  },
  {
    keywords: ['print', 'return', 'void', 'none', 'طباعة', 'إرجاع'],
    chapter: 6,
    provenance: 'course_supported',
    en: '`print()` (Ch 6.4) only displays text on the console and returns `None` (void function). `return` exits a value-returning function and sends a computed value back to the caller so it can be stored or used in expressions.',
    ar: 'الدالة `print()` (الفصل 6.4) تعرض القيمة على الشاشة فقط وتُعيد `None`. بينما الأمر `return` يُنهي الدالة ويُرسل القيمة المحسوبة إلى المكان الذي تم استدعاؤها منه لاستخدامها في المتغيرات أو العمليات.',
    code: 'def show(n): print(n)\ndef double(n): return n * 2\na = show(3)    # prints 3, a is None\nb = double(3)  # b is 6',
  },
  {
    keywords: ['break', 'continue', 'loop control', 'ايقاف', 'إيقاف', 'تخطي'],
    chapter: 5,
    provenance: 'course_supported',
    en: 'In Chapter 5.7, `break` **terminates the innermost enclosing loop immediately**. `continue` **skips the remaining statements in the current iteration** and jumps to the next iteration. Exam trap: in a `while` loop, if `continue` executes before updating the loop counter, it causes an infinite loop!',
    ar: 'في الفصل 5.7: الأمر `break` **يُنهي الحلقة الداخلية فورًا**. أما `continue` **فيتخطى بقية السطور في التكرار الحالي** وينتقل إلى التكرار التالي. فخ اختبار: وضع `continue` قبل تحديث العداد داخل حلقة `while` يسبب حلقة لا نهائية!',
    code: 'for i in range(5):\n    if i == 2:\n        continue\n    if i == 4:\n        break\n    print(i, end=" ")  # 0 1 3',
  },
  {
    keywords: ['local', 'global', 'scope', 'unboundlocalerror', 'نطاق', 'محلي', 'عام'],
    chapter: 6,
    provenance: 'course_supported',
    en: 'In Chapter 6.9, a variable assigned inside a function is **local** to that function. Reading a global variable inside a function works automatically, but **assigning/modifying** it (`x += 1` or `x = 2`) without declaring `global x` makes Python treat `x` as local and raises `UnboundLocalError` if read before assignment.',
    ar: 'في الفصل 6.9: المتغير المُسند داخل الدالة يكون **محليًا (Local)**. يمكن قراءة المتغير العام داخل الدالة مباشرة، لكن **تعديله أو إسناده** بدون كتابة `global x` يجعل بايثون تعتبره محليًا ويظهر الخطأ `UnboundLocalError` إذا حاولت قراءته قبل إسناده.',
    code: 'x = 5\ndef test():\n    global x\n    x += 1\ntest()\nprint(x)  # 6',
  },
  {
    keywords: ['randint', 'randrange', 'random', 'عشوائي'],
    chapter: 4,
    provenance: 'course_supported',
    en: 'From Chapter 4.3 (`random` module):\n- `randint(a, b)`: **both `a` and `b` are inclusive** (`a <= n <= b`).\n- `randrange(a, b)`: **`a` is inclusive, `b` is exclusive** (`a <= n < b`).\n- `random()`: returns a **float** `0.0 <= r < 1.0`.',
    ar: 'من الفصل 4.3 (وحدة `random`):\n- `randint(a, b)`: يشمل الطرفين **`a` و `b`** معًا.\n- `randrange(a, b)`: يشمل `a` **ولا يشمل `b`**.\n- `random()`: يعيد عددًا عشريًا حيث `0.0 <= r < 1.0`.',
    code: 'import random\nrandom.randint(1, 5)    # 1, 2, 3, 4, or 5\nrandom.randrange(1, 5)  # 1, 2, 3, or 4\nrandom.random()         # 0.0 <= x < 1.0',
  },
  {
    keywords: ['range', 'for loop', 'حلقة', 'تكرار', 'nested'],
    chapter: 5,
    provenance: 'course_supported',
    en: 'In Chapter 5.3–5.4, `range(start, stop, step)` generates **integers only** (passing a float raises `TypeError`), starting at `start` (inclusive) and stopping before `stop` (exclusive). With a negative step, `start` must be greater than `stop` or the loop executes 0 times. In nested loops, the inner loop runs completely for each iteration of the outer loop.',
    ar: 'في الفصل 5.3–5.4: الدالة `range(start, stop, step)` تولّد **أعدادًا صحيحة فقط** (`float` يسبب `TypeError`)، وتبدأ من `start` (شاملة) وتتوقف قبل `stop` (غير شاملة). إذا كان `step` سالبًا يجب أن تكون `start > stop` وإلا لا تعمل الحلقة.',
    code: 'for i in range(5, 1, -1):\n    print(i, end=" ")  # 5 4 3 2',
  },
  {
    keywords: ['round', 'banker', 'تقريب', 'int(', 'eval('],
    chapter: 3,
    provenance: 'course_supported',
    en: 'In Python 3 (Ch 2.11 & Ch 3.2), `round()` uses **round half to even (banker\'s rounding)**: `round(6.5)` is `6` and `round(7.5)` is `8` (both round to the even integer). Also, `int()` truncates floats toward zero (`int(5.6) -> 5`) and handles leading zeros (`int("003") -> 3`), whereas `eval("003")` raises a `SyntaxError`.',
    ar: 'في بايثون 3 (الفصل 2.11 و3.2): الدالة `round()` تستخدم **التقريب المصرفي إلى أقرب عدد زوجي**، لذا `round(6.5) = 6` و`round(7.5) = 8`. كما أن `int()` يقتطع الكسر دون تقريب ويقبل الأصفار البادئة مثل `int("003") = 3` بينما `eval("003")` يسبب خطأ.',
    code: 'print(round(6.5))   # 6 (even)\nprint(round(7.5))   # 8 (even)\nprint(int("003"))   # 3',
  },
  {
    keywords: ['format', 'تنسيق', 'decimal', 'align'],
    chapter: 3,
    provenance: 'course_supported',
    en: 'In Chapter 3.6, `format(item, spec)` takes the value first and format string second. By default, **strings left-align** (`"10s"`) and **numbers right-align** (`"4d"`, `"10.2f"`). Use `<` to force left-alignment and `>` to force right-alignment. If the value is wider than the field width, Python auto-expands it.',
    ar: 'في الفصل 3.6: الدالة `format(item, spec)` تأخذ القيمة أولاً ثم نص التنسيق. افتراضيًا **النصوص تُحاذى يسارًا** و**الأرقام تُحاذى يمينًا**. الرمز `<` لليسار و`>` لليمين، وإذا كان الرقم أطول من العرض المحدد يتم توسيع العرض تلقائيًا.',
    code: 'format("Hi", "5s")      # "Hi   "\nformat("Hi", ">5s")     # "   Hi"\nformat(924.656, "3.2f") # "924.66"',
  },
  {
    keywords: ['syntax error', 'runtime error', 'logic error', 'خطأ', 'أخطاء'],
    chapter: 1,
    provenance: 'course_supported',
    en: 'From Chapter 1.8:\n1. **Syntax Error**: Violates Python grammar (e.g., missing quote, colon, or bad indentation).\n2. **Runtime Error**: Valid syntax, but fails during execution (e.g., `1 / 0` `ZeroDivisionError`, `TypeError`, `NameError`).\n3. **Logic Error**: Runs without crashing, but produces the wrong answer (e.g., `5 / 9 * 35 - 32` missing parentheses).',
    ar: 'من الفصل 1.8:\n1. **Syntax Error (خطأ نحوي)**: مخالفة قواعد كتابة بايثون (نسيان قوس أو نقطتين أو مسافة بادئة خاطئة).\n2. **Runtime Error (خطأ أثناء التشغيل)**: يحدث عند تنفيذ عملية مستحيلة مثل القسمة على صفر `1 / 0`.\n3. **Logic Error (خطأ منطقي)**: يعمل البرنامج لكنه يعطي ناتجًا خاطئًا بسبب خطأ في المعادلة أو الشرط.',
  },
  {
    keywords: ['if', 'elif', 'else', 'dangling', 'precedence', 'not', 'and', 'or', 'أولوية'],
    chapter: 4,
    provenance: 'course_supported',
    en: 'In Chapter 4.7–4.15, an `elif`/`else` branch only executes when all preceding conditions in the same chain are `False`. Remember **operator precedence** (high to low): `()` → `**` → `* / // %` → `+ -` → `< <= > >= == !=` → `not` → `and` → `or` → `=`. So `True or True and False` evaluates `True and False` first (`False`), giving `True`.',
    ar: 'في الفصل 4.7–4.15: لا يُنفَّذ فرع `elif` أو `else` إلا إذا كانت جميع الشروط السابقة له في نفس السلسلة `False`. وتذكّر **الأولوية**: `**` ← `* / // %` ← `+ -` ← المقارنات ← `not` ← `and` ← `or` ← `=`. لذلك `True or True and False` تُقيَّم كـ `True or (True and False)` والنتيجة `True`.',
    code: 'print(True or True and False)  # True\nprint((True or True) and False) # False',
  },
  {
    keywords: ['parameter', 'argument', 'positional', 'keyword', 'default', 'معامل'],
    chapter: 6,
    provenance: 'course_supported',
    en: 'In Chapter 6.5 & 6.10:\n- **Positional arguments** match parameters by order.\n- **Keyword arguments** match by name (`func(b=2, a=1)`), and **must come after** all positional arguments.\n- **Default parameters** (`def f(x=1):`) are optional when calling, and **must be placed after** all required (non-default) parameters in `def`.',
    ar: 'في الفصل 6.5 و6.10:\n- **الوسائط الموضعية (Positional)** تُطابَق حسب الترتيب.\n- **الوسائط المسمّاة (Keyword)** تُطابَق بالاسم ويجب أن تأتي **بعد** الموضعية.\n- **المعاملات الافتراضية (Default)** يجب وضعها في نهاية تعريف الدالة `def` **بعد** المعاملات الإلزامية.',
  },
  {
    keywords: ['swap', 'simultaneous', 'identifier', 'keyword', 'تبديل', 'معرف'],
    chapter: 2,
    provenance: 'course_supported',
    en: 'In Chapter 2.4 & 2.6:\n- **Identifiers** must start with a letter or `_`, contain only letters/digits/`_`, are case-sensitive, and cannot be Python keywords (`if`, `def`, `for`, etc.).\n- **Simultaneous assignment** (`x, y = y, x`) evaluates the entire right side before assigning to the left, swapping values without a temporary variable.',
    ar: 'في الفصل 2.4 و2.6:\n- **المعرفات (Identifiers)** تبدأ بحرف أو `_` فقط، حساسة لحالة الأحرف، ولا يجوز أن تكون كلمة محجوزة.\n- **الإسناد المتزامن** `x, y = y, x` يقيّم الطرف الأيمن كاملًا أولاً ثم يُسند القيم، فيبدل المتغيرين دون متغير مؤقت.',
  },
];

export function generateLocalTutorReply(question: string, preferredLang: 'en' | 'ar'): TutorMessage {
  const q = question.toLowerCase();
  const hasArabic = /[\u0600-\u06FF]/.test(question);
  const useAr = hasArabic || preferredLang === 'ar';

  let best: LocalEntry | null = null;
  let bestScore = 0;

  for (const entry of LOCAL_ENTRIES) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (q.includes(kw.toLowerCase())) {
        score += kw.length > 3 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }

  if (best && bestScore > 0) {
    const text = useAr ? `${best.ar}\n\n---\n${best.en}` : `${best.en}\n\n---\n${best.ar}`;
    return {
      id: `tutor-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: 'assistant',
      content: text,
      provenance: best.provenance,
      mode: 'local_fallback',
      code: best.code,
      timestamp: new Date().toISOString(),
    };
  }

  const fallbackEn =
    'The live AI service is currently unavailable, so the **Local Course Study Assistant** responded using verified Chapters 1–6 notes. Try asking about a specific topic such as:\n- `/` vs `//` or `round()` banker\'s rounding (Ch 2–3)\n- `format()` alignment specifiers (Ch 3.6)\n- `randint()` vs `randrange()` vs `random()` (Ch 4.3)\n- `=` vs `==` or `and`/`or`/`not` precedence (Ch 4)\n- `range()`, nested loops, `break` vs `continue` (Ch 5)\n- `print()` vs `return`, local vs global scope, default/keyword arguments (Ch 6)\n- Syntax vs Runtime vs Logic errors (Ch 1.8)';
  const fallbackAr =
    'خدمة الذكاء الاصطناعي المباشرة غير متاحة حاليًا، لذلك يرد **المساعد المحلي للمقرر** من ملخصات الفصول 1–6 الموثقة. جرّب السؤال عن:\n- الفرق بين `/` و`//` أو التقريب المصرفي `round()`\n- تنسيق الأرقام والنصوص باستخدام `format()`\n- الفرق بين `randint()` و`randrange()` و`random()`\n- الفرق بين `=` و`==` وأولوية العمليات المنطقية\n- الدالة `range()` والحلقات المتداخلة و`break` مقابل `continue`\n- الفرق بين `print()` و`return` والنطاق المحلي مقابل العام\n- أخطاء Syntax وRuntime وLogic';

  return {
    id: `tutor-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    role: 'assistant',
    content: useAr ? `${fallbackAr}\n\n---\n${fallbackEn}` : `${fallbackEn}\n\n---\n${fallbackAr}`,
    provenance: 'explanatory',
    mode: 'local_fallback',
    timestamp: new Date().toISOString(),
  };
}
