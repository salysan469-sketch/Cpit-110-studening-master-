import type { ChapterData } from '../types/index.ts';

export const CHAPTERS_4_6: ChapterData[] = [
  {
    number: 4,
    title: 'Selections & Conditional Logic',
    titleAr: 'الاختيارات والمنطق الشرطي',
    overviewEn:
      'Boolean expressions and relational operators, random number functions (randint, randrange, random), if / if-else / if-elif-else statements, nested if and dangling-else, logical operators (not, and, or), conditional expressions, and full operator precedence.',
    overviewAr:
      'التعبيرات المنطقية ومعاملات المقارنة، ودوال الأرقام العشوائية، وجمل if و if-else و if-elif-else، والجمل المتداخلة، والمعاملات المنطقية not و and و or، والتعبير الشرطي المختصر، وجدول الأولوية الكامل.',
    objectives: [
      'Evaluate compound boolean expressions using exact precedence rules.',
      'Differentiate random.randint(), random.randrange(), and random.random().',
      'Trace if-elif-else chains, nested ifs, and ternary conditional expressions.',
      'Avoid = vs ==, dangling-else, and float equality traps.',
    ],
    objectivesAr: [
      'تقييم التعبيرات المنطقية المركبة حسب الأولوية الدقيقة.',
      'التمييز بين randint() و randrange() و random().',
      'تتبّع سلاسل if-elif-else والشروط المتداخلة والتعبير الشرطي.',
      'تجنّب أخطاء = مقابل == وتعلّق else ومقارنة الأعداد العشرية.',
    ],
    originalMcqCount: 34,
    lessons: [
      {
        id: 'ch4-l1',
        chapter: 4,
        section: '4.2–4.3',
        title: 'Booleans, Relational Operators & random Module',
        titleAr: 'القيم المنطقية والمقارنات ووحدة random',
        readingMinutes: 6,
        examWeight: 'High',
        objectives: [
          'Evaluate ==, !=, <, <=, >, >= and bool() truthiness.',
          'Contrast randint(a, b), randrange(a, b), and random().',
        ],
        objectivesAr: [
          'حساب معاملات المقارنة وقيم الحقيقة bool().',
          'التمييز الدقيق بين randint و randrange و random.',
        ],
        terminology: [
          {
            term: 'randint(a, b) vs randrange(a, b)',
            termAr: 'randint مقابل randrange',
            definitionEn: 'randint includes b [a, b]; randrange excludes b [a, b).',
            definitionAr: 'randint تشمل النهاية b؛ randrange لا تشملها.',
          },
          {
            term: 'random.random()',
            termAr: 'الدالة random()',
            definitionEn: 'Returns a float in [0.0, 1.0) — never equals 1.0.',
            definitionAr: 'ترجع عدداً عشرياً بين 0.0 (مشمول) و1.0 (غير مشمول).',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'تُرجع معاملات المقارنة (==, !=, <, <=, >, >=) قيماً من نوع bool (True أو False). القيم 0 و 0.0 و "" و None تُعد False منطقياً، وما عداها True. في وحدة random: الدالة randint(a, b) تشمل الطرفين، وrandrange(a, b) لا تشمل b، وrandom() ترجع عدداً عشرياً ضمن ‎[0.0, 1.0)‎.',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'Boolean expressions evaluate to True or False (with capitalized initials in Python). Non-zero numbers and non-empty strings are truthy. The random module provides three heavily examined functions: randint(a, b) returns an integer in [a, b] inclusive; randrange(a, b) returns an integer in [a, b) exclusive of b; random() returns a float in [0.0, 1.0).',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'احفظها بسرعة: randint فيها حرف t يعني "توصل" للنهاية b وتشملها! أما randrange فهي مثل range تتوقف قبل b بخطوة واحدة.',
        },
        examples: [
          {
            title: 'Random Bounds Check',
            titleAr: 'حدود دوال العشوائية',
            code: 'import random\n# 0, 1, or 2 (inclusive):\na = random.randint(0, 2)\n# 0 or 1 (2 excluded):\nb = random.randrange(0, 2)\n# float in [0.0, 1.0):\nc = random.random()',
            walkthroughEn: 'Exam favorite: only randint(0, 2) can ever produce 2.',
            walkthroughAr: 'فخ امتحاني: randint(0, 2) وحدها يمكن أن تنتج الرقم 2.',
          },
        ],
        commonMistakes: [
          {
            en: 'Writing true or false lowercase (NameError—must be True/False).',
            ar: 'كتابة true أو false بأحرف صغيرة في بايثون.',
          },
        ],
        examNotes: [
          {
            en: 'Chapter 4 has 34 original MCQs—the largest exam bank in CPIT 110!',
            ar: 'يضم الفصل الرابع 34 سؤالاً أصلياً، وهو أكبر بنك أسئلة في المقرر.',
          },
        ],
      },
      {
        id: 'ch4-l2',
        chapter: 4,
        section: '4.4–4.8',
        title: 'if, if-else, if-elif-else & Nested Selection',
        titleAr: 'جمل if و elif و else والتداخل الشرطي',
        readingMinutes: 7,
        examWeight: 'High',
        objectives: [
          'Trace mutually exclusive if-elif-else chains vs separate if statements.',
          'Resolve dangling-else strictly using indentation level.',
        ],
        objectivesAr: [
          'تتبّع سلسلة if-elif-else مقابل جمل if المستقلة.',
          'تحديد لأي if تتبع else عبر الإزاحة.',
        ],
        terminology: [
          {
            term: 'Mutually Exclusive Branches',
            termAr: 'الفروع المتبادلة',
            definitionEn: 'In if-elif-else, Python stops checking once the first True condition runs.',
            definitionAr: 'في if-elif-else يتوقف الفحص فور تنفيذ أول شرط صحيح.',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'في سلسلة if-elif-else تُنفَّذ كتلة واحدة على الأكثر، حتى لو تحققت عدة شروط لاحقاً. أما إذا كُتبت جمل if منفصلة فتُفحص كل واحدة على حدة. في الشروط المتداخلة (nested if)، ترتبط كل else بأقرب if سابقة على نفس مستوى الإزاحة (indentation).',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'Python requires a colon (:) after every if, elif, and else header and uses indentation to bind statements to each branch. Multi-way selection (if-elif-else) tests conditions top-down and executes only the first matching block. Unlike brace-delimited languages, Python eliminates dangling-else ambiguity visually via indentation level.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'سلسلة if-elif-else مثل قطار يدخل أول محطة بابها مفتوح ويتوقف تماماً ولا يكمل لباقي المحطات. أما جمل if المستقلة فكل واحدة بوابة منفصلة يمر عليها البرنامج واحدة تلو الأخرى.',
        },
        examples: [
          {
            title: 'if-elif vs Separate if',
            titleAr: 'مقارنة elif مع if المستقلة',
            code: 'x = 10\nif x > 5:\n    print("A")\nelif x > 8:\n    print("B")  # Skipped!',
            output: 'A',
            walkthroughEn: 'Even though 10 > 8 is True, elif is skipped because x > 5 already matched.',
            walkthroughAr: 'رغم صحة 10 > 8، يتجاهل المفسّر elif لأن الشرط الأول تحقق.',
          },
        ],
        commonMistakes: [
          {
            en: 'Forgetting the trailing colon (:) or mixing = instead of == inside if.',
            ar: 'نسيان النقطتين (:) أو كتابة = بدلاً من == في الشرط.',
          },
        ],
        examNotes: [
          {
            en: 'Watch out for misleading indentation in nested if MCQs—always trace column alignment carefully.',
            ar: 'دقّق في محاذاة الأعمدة عند تتبّع else داخل if المتداخلة.',
          },
        ],
        traceExerciseId: 'trace-ch4-cond',
      },
      {
        id: 'ch4-l3',
        chapter: 4,
        section: '4.10–4.14',
        title: 'Logical Operators, Precedence & Conditional Expressions',
        titleAr: 'المعاملات المنطقية والأولوية والتعبير الشرطي',
        readingMinutes: 7,
        examWeight: 'High',
        objectives: [
          'Evaluate compound expressions with not, and, or and relational operators.',
          'Trace Python ternary expressions: a if cond else b.',
          'Recall full operator precedence order from ** down to assignment.',
        ],
        objectivesAr: [
          'تقييم التعبيرات المركبة باستخدام not و and و or.',
          'تتبّع التعبير الشرطي المختصر.',
          'تذكّر الترتيب الكامل لأولوية العمليات.',
        ],
        terminology: [
          {
            term: 'Short-Circuit Evaluation',
            termAr: 'التقييم المختصر',
            definitionEn: 'In A and B, B is skipped if A is False; in A or B, B is skipped if A is True.',
            definitionAr: 'في and يتوقف الفحص عند False، وفي or يتوقف عند True.',
          },
          {
            term: 'Conditional Expression',
            termAr: 'التعبير الشرطي المختصر',
            definitionEn: 'Single-line selection: expr1 if condition else expr2.',
            definitionAr: 'صيغة من سطر واحد: القيمة الأولى if الشرط else القيمة الثانية.',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'ترتيب الأولوية الكامل (من الأعلى للأدنى): الأقواس () ← الأس ** ← الإشارات الأحادية ← الضرب والقسمة والباقي ← الجمع والطرح ← المقارنات (==, !=, <, <=, >, >=) ← not ← and ← or ← الإسناد. كما تدعم بايثون المقارنات المتسلسلة مثل ‎1 <= x <= 10‎.',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'Logical operators bind looser than relational operators: x > 5 and not y == 10 parses as (x > 5) and (not (y == 10)). Among logical operators, not has highest precedence, followed by and, then or. Both and and or short-circuit. Conditional expressions (valA if cond else valB) evaluate cond first and return only one branch.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'احفظ أولوية المنطق بكلمة قصيرة: N-A-O (not ثم and ثم or). ومع المقارنات: احسب الأرقام والمقارنات أولاً حتى يتحول السطر كله إلى True و False، ثم طبّق not ثم and ثم or.',
        },
        examples: [
          {
            title: 'Precedence & Ternary',
            titleAr: 'الأولوية والتعبير الشرطي',
            code: 'print(True or False and False)  # True\nprint(10 if 4 > 2 else 20)      # 10',
            output: 'True\n10',
            walkthroughEn: 'and binds tighter than or: True or (False and False) = True.',
            walkthroughAr: 'and أقوى من or، لذلك تُحسب أولاً.',
          },
        ],
        commonMistakes: [
          {
            en: 'Evaluating or left-to-right before and (e.g., True or False and False → wrongly giving False).',
            ar: 'تقييم or قبل and من اليسار لليمين بالخطأ.',
          },
        ],
        examNotes: [
          {
            en: 'Remember De Morgan laws: not(A and B) == (not A) or (not B); not(A or B) == (not A) and (not B).',
            ar: 'تذكّر قوانين دي مورغان عند نفي الأقواس المنطقية.',
          },
        ],
        traceExerciseId: 'trace-ch4-bool',
      },
    ],
  },
  {
    number: 5,
    title: 'Loops & Iteration',
    titleAr: 'الحلقات والتكرار',
    overviewEn:
      'Condition-controlled while loops, sentinel values, count-controlled for loops with range(start, stop, step), nested loops and output patterns, break vs continue, and common accumulator / infinite-loop exam traps.',
    overviewAr:
      'حلقات while المعتمدة على شرط، والقيم الحارسة، وحلقات for مع range()، والحلقات المتداخلة وأنماط الطباعة، والفرق بين break و continue، وفخاخ الحلقات اللانهائية.',
    objectives: [
      'Trace while loops including final loop-variable value and unindented-update infinite loops.',
      'Evaluate range(start, stop, step) including negative steps and float TypeError.',
      'Trace nested loops to predict iteration counts and exact printed patterns.',
      'Distinguish break vs continue inside both for and while loops.',
    ],
    objectivesAr: [
      'تتبّع حلقات while وقيمة العداد النهائية وأخطاء الحلقات اللانهائية.',
      'حساب range() مع الخطوة الموجبة والسالبة.',
      'تتبّع الحلقات المتداخلة وتوقّع الأنماط المطبوعة.',
      'التمييز الدقيق بين break و continue.',
    ],
    originalMcqCount: 31,
    lessons: [
      {
        id: 'ch5-l1',
        chapter: 5,
        section: '5.2',
        title: 'The while Loop & Sentinel Values',
        titleAr: 'حلقة while والقيم الحارسة',
        readingMinutes: 6,
        examWeight: 'High',
        objectives: [
          'Trace counter-controlled and sentinel-controlled while loops.',
          'Spot off-by-one and infinite loop bugs caused by wrong indentation or missing updates.',
        ],
        objectivesAr: [
          'تتبّع حلقات while بالعداد وبالقيمة الحارسة.',
          'اكتشاف أخطاء الحلقة اللانهائية وفرق الدورة الواحدة.',
        ],
        terminology: [
          {
            term: 'Sentinel Value',
            termAr: 'القيمة الحارسة',
            definitionEn: 'Special value (e.g., 0 or -1) indicating the end of loop input.',
            definitionAr: 'قيمة خاصة تدل على انتهاء الإدخال وتوقف الحلقة.',
          },
          {
            term: 'Infinite Loop',
            termAr: 'حلقة لانهائية',
            definitionEn: 'A loop whose continuation condition never becomes False.',
            definitionAr: 'حلقة لا يصبح شرطها False أبداً فتدور بلا توقف.',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'تُستخدم while للتكرار المعتمد على شرط (condition-controlled). إذا كان الشرط False منذ البداية فلن يُنفَّذ جسم الحلقة ولا مرة. القيمة الحارسة (sentinel value) تنهي الحلقة عند إدخالها. انتبه من فخ الامتحان: إذا كانت جملة تحديث العداد (مثل n -= 1) خارج إزاحة while، تصبح الحلقة لانهائية!',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'A while loop checks its boolean condition before every iteration (pre-test loop). Thus the body may execute zero times. Every terminating counter loop requires initialization, a continuation test, and an indented update that moves toward termination. After exiting, the loop variable holds the first value that falsified the condition.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'while مثل حارس على الباب: يسألك قبل كل دورة "هل الشرط ما زال صحيحاً؟" إذا نعم تدخل، وإذا لا يغلق الباب فوراً. وإذا نسيت تغيير العداد داخل الغرفة، ستظل تدخل وتخرج للأبد!',
        },
        examples: [
          {
            title: 'Counter Loop Trace',
            titleAr: 'تتبّع حلقة عدّاد',
            code: 'n = 1\ntotal = 0\nwhile n <= 4:\n    total += n\n    n += 1\nprint(total, n)',
            output: '10 5',
            walkthroughEn: 'After the 4th iteration, n becomes 5 and terminates the loop.',
            walkthroughAr: 'بعد الدورة الرابعة تصبح n = 5 فيتوقف التكرار.',
          },
        ],
        commonMistakes: [
          {
            en: 'Assuming n stops at 4 instead of 5 after while n <= 4.',
            ar: 'الاعتقاد أن قيمة n بعد الخروج هي 4؛ الصحيح أنها 5.',
          },
        ],
        examNotes: [
          {
            en: 'Always verify whether n -= 1 is indented inside the while body on exam paper!',
            ar: 'افحص دائماً هل جملة التحديث مزاحة داخل جسم الحلقة أم لا.',
          },
        ],
        traceExerciseId: 'trace-ch5-while',
      },
      {
        id: 'ch5-l2',
        chapter: 5,
        section: '5.3',
        title: 'The for Loop & range()',
        titleAr: 'حلقة for ودالة range()',
        readingMinutes: 6,
        examWeight: 'High',
        objectives: [
          'Expand range(stop), range(start, stop), and range(start, stop, step).',
          'Handle negative step values and reject float arguments.',
        ],
        objectivesAr: [
          'تفكيك صيغ range الثلاث.',
          'تطبيق الخطوة السالبة ومعرفة أن الأعداد العشرية ترفع TypeError.',
        ],
        terminology: [
          {
            term: 'range(start, stop, step)',
            termAr: 'دالة المدى range()',
            definitionEn: 'Produces integers starting at start (inclusive), stepping by step, stopping BEFORE stop (exclusive).',
            definitionAr: 'تولد أعداداً صحيحة من start (شامل) وتتوقف قبل stop (غير شامل).',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'حلقة for تكرار محدد بعدد (count-controlled). في range(start, stop, step): القيمة start شاملة وstop غير شاملة، وتقبل أعداداً صحيحة فقط (الأعداد العشرية ترفع TypeError). مع الخطوة السالبة يجب أن يكون start > stop وإلا لا تتكرر الحلقة أبداً.',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'The for loop iterates over any sequence, commonly produced by range(). Single-argument range(n) yields 0..n-1. Two-argument range(a, b) yields a..b-1. Three-argument range(a, b, s) advances by integer step s; when s < 0, iteration proceeds downward only if a > b. Passing float values raises TypeError.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'فكّر في range(1, 5) كأنك تعدّ من 1 وتقف عند باب الرقم 5 دون دخوله: فتكون الأرقام 1، 2، 3، 4 فقط!',
        },
        examples: [
          {
            title: 'Positive & Negative Steps',
            titleAr: 'الخطوة الموجبة والسالبة',
            code: 'for i in range(2, 10, 3):\n    print(i, end=" ")\nprint()\nfor j in range(5, 1, -1):\n    print(j, end=" ")',
            output: '2 5 8 \n5 4 3 2 ',
            walkthroughEn: 'First loop visits 2, 5, 8; second counts down 5, 4, 3, 2.',
            walkthroughAr: 'الأولى تطبع 2 5 8، والثانية تعد تنازلياً 5 4 3 2.',
          },
        ],
        commonMistakes: [
          {
            en: 'Including the stop value in your trace table.',
            ar: 'إدخال قيمة stop ضمن الدورات في جدول التتبّع.',
          },
        ],
        examNotes: [
          {
            en: 'range(1, 5, -1) produces 0 iterations (empty), NOT an error.',
            ar: 'الكتابة ‎range(1, 5, -1)‎ لا تسبب خطأ بل لا تنفذ أي دورة.',
          },
        ],
      },
      {
        id: 'ch5-l3',
        chapter: 5,
        section: '5.5–5.7',
        title: 'Nested Loops, break & continue',
        titleAr: 'الحلقات المتداخلة وأمرا break و continue',
        readingMinutes: 8,
        examWeight: 'High',
        objectives: [
          'Trace nested loops and predict number/star patterns accurately.',
          'Contrast break (exit loop) with continue (skip iteration) and its while-loop trap.',
        ],
        objectivesAr: [
          'تتبّع الحلقات المتداخلة وتوقّع أنماط الطباعة.',
          'التمييز بين break و continue وتجنب فخ while.',
        ],
        terminology: [
          {
            term: 'break vs continue',
            termAr: 'break مقابل continue',
            definitionEn: 'break exits the innermost loop; continue skips only the current iteration.',
            definitionAr: 'break تنهي الحلقة الداخلية فوراً؛ continue تتخطى بقية الدورة الحالية فقط.',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'في الحلقات المتداخلة (Nested Loops)، لكل دورة واحدة من الحلقة الخارجية تدور الحلقة الداخلية كاملةً من البداية للنهاية. الأمر break ينهي الحلقة الداخلية التي يقع فيها فقط (ولا يكسر الخارجية). الأمر continue يتخطى بقية السطور في الدورة الحالية فقط. احذر وضع continue قبل تحديث العداد داخل while لأنه يسبب حلقة لانهائية!',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'Nested loops execute the inner loop completely on each outer iteration: M × N total passes for independent bounds, or the sum of inner lengths for dependent bounds (e.g., range(1, row + 1)). Both break and continue govern only the innermost enclosing loop. In while loops, placing continue prior to the counter increment prevents termination.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'الحلقات المتداخلة مثل عقارب الساعة: عقرب الساعات (الخارجي) يتحرك خطوة واحدة، فيدور عقرب الدقائق (الداخلي) دورة كاملة 60 مرة! وbreak مثل مغادرة الحصة نهائياً، بينما continue مثل تخطي سؤال واحد والانتقال للسؤال التالي.',
        },
        examples: [
          {
            title: 'Dependent Inner Pattern',
            titleAr: 'نمط المثلث الرقمي',
            code: 'for row in range(1, 4):\n    for col in range(1, row + 1):\n        print(col, end=" ")\n    print()',
            output: '1 \n1 2 \n1 2 3 ',
            walkthroughEn: 'Total inner print calls: 1 + 2 + 3 = 6.',
            walkthroughAr: 'إجمالي طباعات الحلقة الداخلية: 1 + 2 + 3 = 6.',
          },
        ],
        commonMistakes: [
          {
            en: 'Thinking break exits ALL nested loops instead of only the innermost one.',
            ar: 'الاعتقاد أن break تخرج من جميع الحلقات المتداخلة معاً.',
          },
        ],
        examNotes: [
          {
            en: 'Check Pattern A–D style questions carefully: pay attention to end=" " and where print() is indented.',
            ar: 'في أسئلة الأنماط دقّق في معامل end=" " ومكان إزاحة print().',
          },
        ],
        traceExerciseId: 'trace-ch5-nested',
      },
    ],
  },
  {
    number: 6,
    title: 'Functions & Scope',
    titleAr: 'الدوال ونطاق المتغيرات',
    overviewEn:
      'Defining and calling functions, void vs value-returning functions (None vs return), positional vs keyword arguments, default vs required parameters, pass-by-object-reference for immutable types, local vs global scope, the global keyword, UnboundLocalError, and multiple return values.',
    overviewAr:
      'تعريف واستدعاء الدوال، والدوال الإجرائية مقابل المرجعة لقيمة، والوسائط الموضعية والمسماة، والمعاملات الافتراضية، والتمرير بالمرجع للقيم الثابتة، والنطاق المحلي والعام، والكلمة المفتاحية global، وخطأ UnboundLocalError، وإرجاع أكثر من قيمة.',
    objectives: [
      'Distinguish print() inside a function (returns None) from return.',
      'Apply ordering rules for default parameters and positional/keyword arguments.',
      'Trace local shadowing, global reassignment, and UnboundLocalError.',
      'Predict outputs of multi-value tuple returns and nested function calls.',
    ],
    objectivesAr: [
      'التمييز بين print() (التي تعيد None) و return.',
      'تطبيق قواعد ترتيب المعاملات الافتراضية والوسائط المسماة.',
      'تتبّع التغطية المحلية والتعديل العام وخطأ UnboundLocalError.',
      'توقّع مخرجات إرجاع عدة قيم واستدعاءات الدوال المتداخلة.',
    ],
    originalMcqCount: 30,
    lessons: [
      {
        id: 'ch6-l1',
        chapter: 6,
        section: '6.2–6.4',
        title: 'Defining Functions, Void vs Value-Returning',
        titleAr: 'تعريف الدوال: الإجرائية مقابل المرجعة لقيمة',
        readingMinutes: 6,
        examWeight: 'High',
        objectives: [
          'Distinguish function definition (header/body) from function call.',
          'Contrast print() output with return value and recognize implicit None.',
        ],
        objectivesAr: [
          'الفرق بين تعريف الدالة واستدعائها.',
          'الفرق بين print() و return وإرجاع None ضمنياً.',
        ],
        terminology: [
          {
            term: 'Void Function',
            termAr: 'دالة إجرائية (بدون إرجاع)',
            definitionEn: 'Performs an action (e.g., printing) and implicitly returns None.',
            definitionAr: 'تنفذ مهمة بدون return وتُرجع تلقائياً القيمة None.',
          },
          {
            term: 'return Statement',
            termAr: 'جملة return',
            definitionEn: 'Sends a value back to the caller and immediately terminates the function.',
            definitionAr: 'ترجع قيمة لمكان الاستدعاء وتنهي الدالة فوراً.',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'لا يُنفَّذ جسم الدالة (def) حتى يتم استدعاؤها باسمها. الدالة التي لا تحتوي return (أو تحتوي return فارغة) هي void function وتُرجع القيمة None تلقائياً. أما جملة return فتعيد القيمة وتوقف تنفيذ الدالة فوراً (أي كود بعدها في نفس الكتلة لا يُنفَّذ). ويمكن إرجاع عدة قيم مثل return a, b فتصل على شكل tuple.',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'A function header declares def name(parameters):. Formal parameters live only during the call. Calling print(void_func()) displays any output printed inside void_func first, then prints None because no value was returned. A return statement immediately exits the current activation frame. Returning comma-separated expressions packs them into a tuple that can be unpacked by the caller.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'print() مثل شخص يعرض النتيجة على شاشة ثم يعود ويداه فارغتان (None). أما return فمثل شخص يسلّمك النتيجة في يدك لتستخدمها في عملية أخرى، ثم يغادر الغرفة فوراً!',
        },
        examples: [
          {
            title: 'Implicit None Trap',
            titleAr: 'فخ طباعة دالة لا تُرجع قيمة',
            code: 'def greet():\n    print("Hi")\nprint(greet())',
            output: 'Hi\nNone',
            walkthroughEn: 'greet() prints Hi, then returns None, which the outer print displays.',
            walkthroughAr: 'تطبع greet() كلمة Hi ثم ترجع None فتُطبع في السطر الثاني.',
          },
        ],
        commonMistakes: [
          {
            en: 'Doing x = void_func() + 5 (raises TypeError: unsupported operand type(s) for +: NoneType and int).',
            ar: 'جمع ناتج دالة لا تحتوي return مع رقم (TypeError).',
          },
        ],
        examNotes: [
          {
            en: 'Code placed after return in the same block is unreachable dead code.',
            ar: 'أي سطر بعد return في نفس الكتلة لا يُنفَّذ أبداً.',
          },
        ],
        traceExerciseId: 'trace-ch6-return',
      },
      {
        id: 'ch6-l2',
        chapter: 6,
        section: '6.5–6.6',
        title: 'Positional, Keyword & Default Parameters',
        titleAr: 'الوسائط الموضعية والمسماة والمعاملات الافتراضية',
        readingMinutes: 6,
        examWeight: 'High',
        objectives: [
          'Enforce parameter ordering in def headers (required before default).',
          'Enforce argument ordering in calls (positional before keyword).',
          'Trace immutable pass-by-object-reference (int/str do not mutate caller).',
        ],
        objectivesAr: [
          'تطبيق قاعدة ترتيب المعاملات في التعريف (المطلوبة قبل الافتراضية).',
          'تطبيق قاعدة ترتيب الوسائط في الاستدعاء (الموضعية قبل المسماة).',
          'فهم أن تمرير الأرقام والنصوص لا يعدل المتغير الأصلي.',
        ],
        terminology: [
          {
            term: 'Default Parameter',
            termAr: 'معامل افتراضي',
            definitionEn: 'Parameter with a fallback value in def header; must follow all required parameters.',
            definitionAr: 'معامل له قيمة افتراضية عند عدم تمريره، ويوضع بعد المطلوبة.',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'قاعدتان أساسيتان للامتحان: (1) في تعريف الدالة def، يجب وضع المعاملات المطلوبة (بدون =) قبل الافتراضية (مع =). (2) في الاستدعاء، يجب وضع الوسائط الموضعية (بدون اسم) قبل المسماة (مثل c=5). وبما أن int و float و str و bool غير قابلة للتعديل (immutable)، فإن تعديل المعامل داخل الدالة لا يغيّر المتغير الأصلي خارجها.',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'Python binds actual arguments to formal parameters by position first, then by keyword name; supplying a positional argument after a keyword argument is a SyntaxError. Likewise, defining a non-default parameter after a default parameter fails syntax checks. Because primitive scalar types are immutable, rebinding a parameter inside a function never alters the caller\'s variable.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'فكّر فيها كصف طلاب: المعاملات المطلوبة تحجز المقاعد الأولى دائماً، والمعاملات الافتراضية تجلس في الخلف! وعند تمرير رقم أو نص لدالة فإنك تعطيها نسخة لا تؤثر على متغيرك الأصلي.',
        },
        examples: [
          {
            title: 'Mixing Positional & Keyword Args',
            titleAr: 'دمج الوسائط الموضعية والمسماة',
            code: 'def f(a, b=3, c=2):\n    return a * b + c\nprint(f(4), f(4, c=5))',
            output: '14 17',
            walkthroughEn: 'f(4) uses b=3, c=2; f(4, c=5) keeps b=3 and overrides c=5.',
            walkthroughAr: 'الاستدعاء الأول يستخدم b=3 و c=2؛ الثاني يعدل c فقط.',
          },
        ],
        commonMistakes: [
          {
            en: 'Writing def f(a=1, b): or calling f(a=1, 2) (both SyntaxError).',
            ar: 'كتابة معامل افتراضي قبل مطلوب أو وسيط مسمى قبل موضعي.',
          },
        ],
        examNotes: [
          {
            en: 'Passing the same parameter both positionally and by keyword raises TypeError (multiple values for argument).',
            ar: 'إرسال نفس المعامل موضعياً وبالاسم في نفس الاستدعاء يرفع TypeError.',
          },
        ],
        traceExerciseId: 'trace-ch6-calls',
      },
      {
        id: 'ch6-l3',
        chapter: 6,
        section: '6.7–6.9',
        title: 'Local Scope, Global Scope & UnboundLocalError',
        titleAr: 'النطاق المحلي والعام وخطأ UnboundLocalError',
        readingMinutes: 7,
        examWeight: 'High',
        objectives: [
          'Distinguish local variable creation from global reassignment.',
          'Predict when UnboundLocalError is raised.',
          'Trace multi-function programs reading and mutating global variables.',
        ],
        objectivesAr: [
          'التمييز بين إنشاء متغير محلي وتعديل المتغير العام.',
          'توقع متى يظهر الخطأ UnboundLocalError.',
          'تتبّع عدة دوال تتعامل مع متغيرات عامة.',
        ],
        terminology: [
          {
            term: 'global Keyword',
            termAr: 'الكلمة المفتاحية global',
            definitionEn: 'Declares that assignments inside a function bind to the module-level variable.',
            definitionAr: 'تصرح بأن تعديل المتغير داخل الدالة يطال المتغير العام نفسه.',
          },
          {
            term: 'UnboundLocalError',
            termAr: 'خطأ UnboundLocalError',
            definitionEn: 'Raised when a function reads a variable it also assigns without declaring it global.',
            definitionAr: 'يحدث عند قراءة متغير ثم تعديله داخل الدالة دون التصريح global.',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'المتغير المعرَّف داخل الدالة هو Local ولا يُرى خارجها. المتغير المعرَّف خارج الدوال هو Global ويمكن قراءته داخل الدالة بدون global. لكن عند محاولة تعديله أو إعادة إسناده داخل الدالة بدون global x، تنشئ بايثون متغيراً محلياً جديداً (shadowing) أو ترفع UnboundLocalError إذا قرأته قبل الإسناد مثل x += 1.',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'Python determines variable scope at compile time for each function body. Any variable assigned inside a function (including via +=) is classified as local throughout that function unless explicitly declared global. Consequently, reading a global variable is allowed directly, creating a shadowed local name leaves the global unchanged, and executing x += 1 without global x raises UnboundLocalError.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'تخيّل أن لكل دالة غرفتها الخاصة: تستطيع النظر من النافذة لقراءة السبورة العامة (global) لكن لا تستطيع الكتابة عليها! إذا كتبت ‎x = 10‎ فإنك تكتب على ورقتك المحلية فقط. ولكي تعدّل السبورة العامة يجب أن تقول أولاً: ‎global x‎.',
        },
        examples: [
          {
            title: 'Shadowing vs global',
            titleAr: 'التغطية المحلية مقابل global',
            code: 'x = 1\ndef f():\n    x = 10\ndef g():\n    global x\n    x += 5\nf()\nprint(x)\ng()\nprint(x)',
            output: '1\n6',
            walkthroughEn: 'f() only changes its local x; g() updates global x from 1 to 6.',
            walkthroughAr: 'الدالة f تعدل المحلي فقط، بينما g تعدل العام ليصبح 6.',
          },
        ],
        commonMistakes: [
          {
            en: 'Assuming reading a global variable requires the global keyword (it does not!).',
            ar: 'الاعتقاد أن مجرد قراءة المتغير العام داخل الدالة يحتاج global.',
          },
        ],
        examNotes: [
          {
            en: 'Classic exam trap: x = 5 at top, then def f(): x += 1 → UnboundLocalError!',
            ar: 'فخ امتحاني متكرر: استخدام ‎x += 1‎ داخل الدالة بدون global يرفع UnboundLocalError.',
          },
        ],
        traceExerciseId: 'trace-ch6-scope',
      },
    ],
  },
];
