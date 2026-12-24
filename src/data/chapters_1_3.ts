import type { ChapterData } from '../types/index.ts';

export const CHAPTERS_1_3: ChapterData[] = [
  {
    number: 1,
    title: 'Introduction to Computers, Programs, and Python',
    titleAr: 'مقدمة في الحاسوب والبرمجة ولغة بايثون',
    overviewEn:
      'Foundational computer architecture (CPU, memory, storage, bus, OS), programming language levels, Python execution modes, program anatomy, comments, indentation, style, and the three programming error categories.',
    overviewAr:
      'أساسيات بنية الحاسوب (المعالج، الذاكرة، التخزين، الناقل، نظام التشغيل)، ومستويات لغات البرمجة، وأوضاع تشغيل بايثون، وتشريح البرنامج، والتعليقات، والإزاحة، وأنواع الأخطاء البرمجية الثلاثة.',
    objectives: [
      'Distinguish hardware, software, CPU, volatile RAM, permanent storage, and the system bus.',
      'Compare machine, assembly, and high-level languages and contrast interpreters with compilers.',
      'Explain Python interactive vs script modes and basic program anatomy (statements, indentation, comments).',
      'Classify any error scenario as Syntax Error, Runtime Error, or Logic Error.',
    ],
    objectivesAr: [
      'التمييز بين العتاد والبرمجيات والمعالج والذاكرة المتطايرة والتخزين الدائم والناقل.',
      'المقارنة بين لغة الآلة والتجميع وعالية المستوى وبين المفسّر والمترجم.',
      'شرح الوضع التفاعلي ووضع الملف وتشريح برنامج بايثون (الجمل، الإزاحة، التعليقات).',
      'تصنيف أي خطأ إلى خطأ نحوي أو وقت تشغيل أو خطأ منطقي.',
    ],
    originalMcqCount: 4,
    lessons: [
      {
        id: 'ch1-l1',
        chapter: 1,
        section: '1.2',
        title: 'Computer Hardware, Memory & Storage',
        titleAr: 'عتاد الحاسوب والذاكرة ووحدات التخزين',
        readingMinutes: 6,
        examWeight: 'Core',
        objectives: [
          'Define CPU, Memory (RAM), Storage Devices, Input/Output, and Communication devices.',
          'Explain why memory is volatile while storage is permanent.',
          'Describe the role of the Bus on the motherboard.',
        ],
        objectivesAr: [
          'تعريف المعالج والذاكرة والتخزين وأجهزة الإدخال والإخراج والاتصال.',
          'تفسير لماذا الذاكرة متطايرة والتخزين دائم.',
          'شرح دور الناقل (Bus) في اللوحة الأم.',
        ],
        terminology: [
          {
            term: 'Hardware vs Software',
            termAr: 'العتاد مقابل البرمجيات',
            definitionEn: 'Hardware is the visible, physical elements; software is the invisible instructions controlling hardware.',
            definitionAr: 'العتاد هو المكونات المادية الملموسة، والبرمجيات هي التعليمات التي تشغله.',
          },
          {
            term: 'Volatile Memory (RAM)',
            termAr: 'الذاكرة المتطايرة',
            definitionEn: 'Ordered sequence of bytes (8 bits each) whose content is lost when power is off.',
            definitionAr: 'سلسلة بايتات (كل بايت 8 بت) تفقد محتواها عند إغلاق الجهاز.',
          },
          {
            term: 'Bus & Motherboard',
            termAr: 'الناقل واللوحة الأم',
            definitionEn: 'Subsystem of pathways connecting CPU, memory, storage, and I/O devices.',
            definitionAr: 'مجموعة مسارات تنقل البيانات والطاقة بين جميع أجزاء الحاسوب.',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'يتكون الحاسوب من Hardware (العتاد المادي) وSoftware (البرمجيات). تُعد CPU (Central Processing Unit) دماغ الحاسوب وتُقاس سرعتها بـ MHz. وترتبط المكونات عبر Bus (الناقل) داخل Motherboard. الذاكرة Memory (RAM) عبارة عن بايتات مرتبة (Byte = 8 bits)، وهي volatile (متطايرة) وتُفقد عند انقطاع الكهرباء. أما Storage Devices فدائمة ويُنقل البرنامج منها إلى الذاكرة قبل التنفيذ.',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'A computer is an electronic device that stores and processes data through coordinated hardware components linked by a system bus. Before the CPU can execute any instruction, both the program and its data must be loaded from non-volatile storage into volatile main memory (RAM). Writing a new value to a memory byte overwrites its previous contents. Input and output peripherals mediate communication between the user and the machine.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'تخيّل الحاسوب كمكتب دراسة: وحدة التخزين (Storage) مثل خزانة الكتب التي تحفظ كتبك دائماً، والذاكرة (RAM) مثل سطح المكتب الذي تضع عليه الكتاب المفتوح فقط لتقرأه—وإذا أُطفئ النور يُفرغ المكتب. أما المعالج (CPU) فهو دماغك الذي يقرأ وينفذ الخطوات، والناقل (Bus) هو الممرات التي تنقل الكتب بين الخزانة والمكتب.',
        },
        examples: [
          {
            title: 'Bit and Byte Conversion',
            titleAr: 'تحويل البت والبايت',
            code: '# 1 byte = 8 bits (each bit is 0 or 1)\n# 1 megahertz (MHz) = 1 million pulses per second',
            walkthroughEn: 'Exam conceptual facts directly from Section 1.2 lecture slides.',
            walkthroughAr: 'حقائق مفاهيمية مباشرة من شرائح القسم 1.2.',
          },
        ],
        commonMistakes: [
          {
            en: 'Confusing volatile RAM (loses data on power-off) with permanent storage devices.',
            ar: 'الخلط بين الذاكرة المتطايرة (RAM) والتخزين الدائم (Disk/SSD).',
          },
        ],
        examNotes: [
          {
            en: 'Programs and data MUST be brought into memory (RAM) before the CPU can execute them.',
            ar: 'يجب نقل البرنامج وبياناته إلى الذاكرة (RAM) قبل أن ينفذه المعالج.',
          },
        ],
      },
      {
        id: 'ch1-l2',
        chapter: 1,
        section: '1.3–1.5',
        title: 'Languages, OS & Python History',
        titleAr: 'لغات البرمجة ونظام التشغيل وتاريخ بايثون',
        readingMinutes: 6,
        examWeight: 'Core',
        objectives: [
          'Compare Machine, Assembly, and High-Level languages.',
          'Contrast Interpreter (Python) vs Compiler.',
          'Recall Python creator, open-source nature, and Python 2 vs Python 3 print difference.',
        ],
        objectivesAr: [
          'المقارنة بين لغة الآلة والتجميع وعالية المستوى.',
          'الفرق بين المفسّر والمترجم.',
          'تذكّر مخترع بايثون وطبيعتها مفتوحة المصدر والفرق بين بايثون 2 و3.',
        ],
        terminology: [
          {
            term: 'Interpreter',
            termAr: 'المفسّر',
            definitionEn: 'Reads, translates, and executes one source statement at a time.',
            definitionAr: 'يقرأ ويترجم وينفذ جملة واحدة في كل مرة.',
          },
          {
            term: 'Compiler',
            termAr: 'المترجم',
            definitionEn: 'Translates the entire source code into a machine-code file before execution.',
            definitionAr: 'يترجم البرنامج كاملاً إلى ملف لغة آلة قبل التشغيل.',
          },
          {
            term: 'Operating System (OS)',
            termAr: 'نظام التشغيل',
            definitionEn: 'Manages and controls computer activities; apps cannot run without it.',
            definitionAr: 'يدير أنشطة الحاسوب؛ ولا تعمل التطبيقات بدونه.',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'تُقسم لغات البرمجة إلى: Machine Language (ثنائية 0/1)، Assembly Language (رمزية وتحتاج Assembler)، وHigh-Level Languages (قريبة من الإنجليزية مثل Python). تُعد بايثون لغة general-purpose وinterpreted وobject-oriented، أنشأها Guido van Rossum عام 1990 وهي open source. Python 3 غير متوافقة للخلف مع Python 2 (ففي بايثون 3 يجب كتابة الأقواس في print("Hello")).',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'Computers execute only binary machine instructions. High-level source code must be translated using either an interpreter (which executes one statement immediately at a time) or a compiler (which produces a complete machine-code file first). An operating system sits between application programs and hardware to manage resources. Python 3 is not backward-compatible with Python 2.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'المفسّر (Interpreter) مثل مترجم فوري يترجم لك جملة واحدة ثم تنتقل للتالية، أما المترجم (Compiler) فمثل من يترجم الكتاب كله إلى ملف كامل ثم تقرؤه دفعة واحدة. ونظام التشغيل هو مدير المبنى الذي بدونه لا تستطيع التطبيقات العمل.',
        },
        examples: [
          {
            title: 'Python 2 vs Python 3 print',
            titleAr: 'الفرق في print بين بايثون 2 و3',
            code: '# Python 2 (INVALID in Python 3):\n# print "Hello World"\n\n# Python 3 (REQUIRED):\nprint("Hello World")',
            output: 'Hello World',
            walkthroughEn: 'Python 3 requires parentheses around print arguments.',
            walkthroughAr: 'تشترط بايثون 3 وضع الأقواس حول ما بداخل print.',
          },
        ],
        commonMistakes: [
          {
            en: 'Assuming Python is compiled into a standalone binary before execution like C.',
            ar: 'الاعتقاد أن بايثون تُترجم بالكامل قبل التنفيذ مثل C؛ بايثون مفسَّرة.',
          },
        ],
        examNotes: [
          {
            en: 'Remember: Guido van Rossum (1990, Netherlands), open-source, interpreted, OOP, Python 3 not backward compatible with Python 2.',
            ar: 'معلومات مهمة: مخترع بايثون هو Guido van Rossum عام 1990، ومفتوحة المصدر ومفسّرة.',
          },
        ],
      },
      {
        id: 'ch1-l3',
        chapter: 1,
        section: '1.6–1.7',
        title: 'Program Anatomy, Modes, Indentation & Comments',
        titleAr: 'تشريح البرنامج والأوضاع والإزاحة والتعليقات',
        readingMinutes: 6,
        examWeight: 'High',
        objectives: [
          'Compare interactive mode (>>>) vs script mode (.py).',
          'Apply Python indentation, case-sensitivity, and punctuation rules.',
          'Distinguish valid (# and \'\'\') vs invalid (//, /* */) comment syntax.',
        ],
        objectivesAr: [
          'المقارنة بين الوضع التفاعلي ووضع الملف.',
          'تطبيق قواعد الإزاحة وحساسية الأحرف وعلامات الترقيم.',
          'تمييز التعليقات الصحيحة (# و \'\'\') من الخاطئة (// و /* */).',
        ],
        terminology: [
          {
            term: 'Indentation',
            termAr: 'المسافة البادئة (الإزاحة)',
            definitionEn: 'Leading whitespace that defines Python code blocks; unexpected indents raise IndentationError.',
            definitionAr: 'المسافات في بداية السطر التي تحدد الكتل البرمجية؛ الخطأ فيها يسبب خطأ.',
          },
          {
            term: 'Line & Paragraph Comments',
            termAr: 'التعليقات',
            definitionEn: 'Ignored by the interpreter: # for line comments and \'\'\' ... \'\'\' for paragraph comments.',
            definitionAr: 'تجاهلها المفسّر: # للسطر الواحد و \'\'\' للفقرة متعددة الأسطر.',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'في Interactive Mode (الرمز >>>) يُنفَّذ الأمر فوراً ولا يُعدَّل، بينما في Script Mode يُحفظ الكود بملف .py. في بايثون: (1) المسافة البادئة Indentation جزء من قواعد اللغة؛ فأي مسافة غير متوقعة في السطر الأول تسبب خطأ. (2) لا تُوضع نقطة أو فاصلة منقوطة بنهاية الجملة. (3) اللغة case-sensitive فـ Print خطأ وprint صحيح. (4) التعليقات تُكتب بـ # أو \'\'\' ... \'\'\'.',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'A Python program consists of statements, comments, and structured indentation. Unlike C or Java, Python uses indentation (conventionally four spaces per block) instead of braces to delimit blocks, and top-level statements must start at column 1. Comments beginning with # or enclosed in triple single quotes (\'\'\') are ignored by the interpreter. Python is strictly case-sensitive.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'تخيّل الإزاحة في بايثون مثل الترتيب الهرمي لقائمة نقاط: كل جملة رئيسية تبدأ من نفس العمود، وأي مسافة زائدة بلا سبب تُربك بايثون. أما التعليقات (#) فهي ملاحظات تكتبها لنفسك بقلم رصاص في الهامش، ولا يقرؤها الحاسوب.',
        },
        examples: [
          {
            title: 'Valid vs Invalid Comments & Indentation',
            titleAr: 'التعليقات والإزاحة الصحيحة والخاطئة',
            code: '# Valid line comment\n\'\'\' Valid paragraph\ncomment \'\'\'\nprint("Programming is fun")\nprint("Python is fun")',
            output: 'Programming is fun\nPython is fun',
            walkthroughEn: 'Both print statements start at column 1 with matching quotes and parentheses.',
            walkthroughAr: 'كلا السطرين يبدآن من العمود الأول مع إغلاق الأقواس وعلامات التنصيص.',
          },
        ],
        commonMistakes: [
          {
            en: 'Using //, /* */, or /# #/ as comments in Python (all invalid syntax).',
            ar: 'استخدام // أو /* */ للتعليق في بايثون؛ كلها أخطاء نحوية.',
          },
          {
            en: 'Missing a closing quotation mark inside print("text).',
            ar: 'نسيان إغلاق علامة التنصيص في نهاية النص.',
          },
        ],
        examNotes: [
          {
            en: 'All 4 original Chapter 1 MCQs directly test indentation, matching quotes, # line comments, and \'\'\' paragraph comments!',
            ar: 'الأسئلة الأصلية الأربعة للفصل الأول تختبر الإزاحة وإغلاق علامات التنصيص والتعليقات # و \'\'\'.',
          },
        ],
      },
      {
        id: 'ch1-l4',
        chapter: 1,
        section: '1.8',
        title: 'Syntax, Runtime & Logic Errors',
        titleAr: 'الأخطاء النحوية ووقت التشغيل والمنطقية',
        readingMinutes: 5,
        examWeight: 'High',
        objectives: [
          'Distinguish Syntax Errors, Runtime Errors, and Logic Errors.',
          'Identify why Logic Errors are hardest to detect.',
        ],
        objectivesAr: [
          'التمييز بين الخطأ النحوي وخطأ وقت التشغيل والخطأ المنطقي.',
          'فهم لماذا الأخطاء المنطقية هي الأصعب في الاكتشاف.',
        ],
        terminology: [
          {
            term: 'Syntax Error',
            termAr: 'خطأ نحوي',
            definitionEn: 'Error in code construction (typo, missing quote/parenthesis, wrong indent).',
            definitionAr: 'مخالفة قواعد كتابة لغة بايثون.',
          },
          {
            term: 'Runtime Error',
            termAr: 'خطأ وقت التشغيل',
            definitionEn: 'Aborts a running program due to an impossible operation (e.g., 1/0, TypeError on bad input).',
            definitionAr: 'يوقف البرنامج فجأة أثناء التنفيذ لعملية مستحيلة.',
          },
          {
            term: 'Logic Error',
            termAr: 'خطأ منطقي',
            definitionEn: 'Program runs cleanly without crashing, yet produces incorrect/unintended output.',
            definitionAr: 'يعمل البرنامج للنهاية ولكن يعطي نتيجة خاطئة.',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'تنقسم الأخطاء في بايثون إلى 3 أنواع: Syntax Errors (خطأ في بناء الكود مثل نسيان قوس أو تنصيص أو إزاحة خاطئة)، Runtime Errors (أخطاء تسبب توقف البرنامج أثناء التنفيذ مثل 1/0 أو إدخال نص مكان رقم)، وLogic Errors (يعمل البرنامج للنهاية بدون رسالة خطأ لكن الناتج خاطئ مثل نسيان الأقواس في معادلة تحويل الحرارة).',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'Syntax errors violate language grammar rules. Runtime errors occur dynamically when an operation cannot be executed, such as division by zero or concatenating a string with an integer. Logic errors are semantic mistakes in the algorithm or formula; because Python executes them without halting, they are typically the most challenging to diagnose.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'Syntax Error مثل خطأ إملائي يجعل الجملة غير مفهومة أصلاً. Runtime Error مثل شخص يفهم الطلب لكنه يحاول القسمة على صفر فيتوقف. Logic Error مثل وصفة طبخ صحيحة لغوياً لكنك وضعت ملحاً بدل السكر—تكتمل الطبخة لكن الطعم خطأ!',
        },
        examples: [
          {
            title: 'Fahrenheit to Celsius Logic Bug',
            titleAr: 'الخطأ المنطقي في تحويل الحرارة',
            code: 'print(5 / 9 * 35 - 32)    # Wrong: -12.555...\nprint(5 / 9 * (35 - 32))  # Correct: 1.666...',
            output: '-12.555555555555554\n1.6666666666666665',
            walkthroughEn: 'Without parentheses, Python multiplies before subtracting.',
            walkthroughAr: 'بدون الأقواس تنفذ بايثون الضرب قبل الطرح.',
          },
        ],
        commonMistakes: [
          {
            en: 'Labeling division by zero as a Syntax Error (it is a Runtime Error).',
            ar: 'تصنيف القسمة على صفر كخطأ نحوي؛ هي خطأ وقت تشغيل (Runtime Error).',
          },
        ],
        examNotes: [
          {
            en: 'Python detects syntax errors when executed by the interpreter, and logic errors are the hardest to find.',
            ar: 'الأخطاء المنطقية هي الأصعب في الاكتشاف لأن المفسّر لا يعرض موقعها.',
          },
        ],
        traceExerciseId: 'trace-ch1-errors',
      },
    ],
  },
  {
    number: 2,
    title: 'Elementary Programming',
    titleAr: 'البرمجة الأساسية',
    overviewEn:
      'Variables, data types, input() and eval(), identifiers and keywords, simultaneous assignment, named constants, numeric operators (/, //, %, **), precedence, augmented assignment, type conversion & rounding, time.time(), and the software development process.',
    overviewAr:
      'المتغيرات وأنواع البيانات وinput وeval والمعرّفات والكلمات المحجوزة والإسناد المتزامن والثوابت والمعاملات الحسابية وأولوية العمليات والإسناد المركب والتحويل والتقريب وtime.time() ومراحل تطوير البرمجيات.',
    objectives: [
      'Validate Python identifiers and distinguish them from reserved keywords.',
      'Evaluate complex expressions using exact precedence rules and /, //, %, **.',
      'Compare int(), round() (banker\'s rounding), eval(), and str() conversions.',
      'Trace variable reassignments, simultaneous swaps, and UNIX epoch time math.',
    ],
    objectivesAr: [
      'التحقق من صلاحية المعرّفات وتمييزها عن الكلمات المحجوزة.',
      'حساب التعبيرات الحسابية المعقدة بدقة حسب الأولوية و / و // و % و **.',
      'المقارنة بين int() و round() و eval() و str().',
      'تتبّع إعادة الإسناد والتبديل المتزامن وحسابات الوقت UNIX epoch.',
    ],
    originalMcqCount: 32,
    lessons: [
      {
        id: 'ch2-l1',
        chapter: 2,
        section: '2.2–2.4',
        title: 'Variables, input(), eval() & Identifiers',
        titleAr: 'المتغيرات والإدخال والمعرّفات والكلمات المحجوزة',
        readingMinutes: 7,
        examWeight: 'High',
        objectives: [
          'Remember that input() always returns a str.',
          'Validate legal vs illegal identifiers and recognize Python keywords.',
          'Use line continuation (\\) vs implicit parenthesis joining.',
        ],
        objectivesAr: [
          'تذكّر أن input() ترجع نصاً دائماً.',
          'تمييز المعرّفات الصحيحة والخاطئة والكلمات المحجوزة.',
          'استخدام رمز استكمال السطر (\\).',
        ],
        terminology: [
          {
            term: 'Identifier',
            termAr: 'المعرّف',
            definitionEn: 'Letters, digits, and _; must start with a letter or _; cannot be a keyword.',
            definitionAr: 'يتكون من حروف وأرقام و_، ويبدأ بحرف أو _، ولا يكون كلمة محجوزة.',
          },
          {
            term: 'eval()',
            termAr: 'الدالة eval()',
            definitionEn: 'Evaluates a numeric string or arithmetic expression (e.g., eval("3 + 4") → 7).',
            definitionAr: 'تقيّم النص الرقمي أو التعبير الحسابي وتحوله إلى رقم.',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'الدالة input() ترجع دائماً str حتى لو أُدخل رقم؛ لذلك نستخدم eval() أو int() للتحويل. شروط Identifier: حروف وأرقام و_ فقط، لا يبدأ برقم، ولا يطابق Keyword (مثل if, for, in, import). تذكّر أن Python حساسة لحالة الأحرف، فـ If و IN معرّفات صالحة بينما if و in كلمات محجوزة.',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'Variables bind names to typed values dynamically (int, float, str, bool). Console input via input() always yields a string, so adding two raw inputs concatenates text unless converted. Identifiers must contain only alphanumeric characters or underscores, begin with a letter or underscore, and avoid reserved keywords. Statements may span lines implicitly inside parentheses or explicitly via a trailing backslash (\\).',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'فكّر في input() كصندوق بريد يستلم كل شيء مكتوباً على ورقة (نص)! حتى لو كتبت 20 و30 يقرؤها "2030". ولكي يجمعها رياضياً تحتاج لتحويلها إلى أرقام بـ int() أو eval().',
        },
        examples: [
          {
            title: 'String Concatenation vs Addition',
            titleAr: 'دمج النصوص مقابل جمع الأرقام',
            code: 'print("20" + "30")   # 2030\nprint(20 + 30)       # 50\n# "20" + 30 -> TypeError',
            output: '2030\n50',
            walkthroughEn: 'Both operands must match: str+str concatenates, num+num adds, mixing raises TypeError.',
            walkthroughAr: 'يجب تطابق النوعين: نص+نص يدمج، رقم+رقم يجمع، والخلط يرفع TypeError.',
          },
        ],
        commonMistakes: [
          {
            en: 'Forgetting that "20" + 30 raises TypeError instead of printing 50.',
            ar: 'نسيان أن ‎"20" + 30‎ ترفع خطأ TypeError.',
          },
        ],
        examNotes: [
          {
            en: 'Valid: _2, area, If, IN. Invalid: 2A, a+b, $4, #44, if, in.',
            ar: 'أمثلة شائعة: _2 و If صحيحة، بينما 2A و $4 و if غير صحيحة.',
          },
        ],
      },
      {
        id: 'ch2-l2',
        chapter: 2,
        section: '2.5–2.7',
        title: 'Assignment, Swapping & Named Constants',
        titleAr: 'الإسناد والتبديل المتزامن والثوابت المسماة',
        readingMinutes: 6,
        examWeight: 'High',
        objectives: [
          'Trace variable reassignment and NameError when referencing undefined variables.',
          'Trace simultaneous assignment a, b = b, a + b correctly.',
          'Apply uppercase naming convention for constants.',
        ],
        objectivesAr: [
          'تتبّع إعادة الإسناد وخطأ NameError.',
          'تتبّع الإسناد المتزامن وتبديل القيم.',
          'تطبيق اتفاقية تسمية الثوابت بالأحرف الكبيرة.',
        ],
        terminology: [
          {
            term: 'Simultaneous Assignment',
            termAr: 'الإسناد المتزامن',
            definitionEn: 'Evaluates all right-side expressions first, then assigns each to the corresponding left-side variable.',
            definitionAr: 'يحسب كل قيم الطرف الأيمن أولاً ثم يسندها معاً للطرف الأيسر.',
          },
          {
            term: 'Named Constant',
            termAr: 'الثابت المسمى',
            definitionEn: 'Identifier representing a permanent value; written in ALL_CAPS by convention.',
            definitionAr: 'متغير يُكتب بأحرف كبيرة لتمثيل قيمة ثابتة اتفاقياً.',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'في بايثون العلامة = تُعد assignment operator وليست مساواة رياضية؛ لذلك x = x + 1 صالحة إذا كانت x معرّفة مسبقاً (وإلا NameError). الإسناد المتزامن مثل a, b = b, a يبدّل القيم بدون متغير temp لأن الطرف الأيمن يُحسب كاملاً أولاً. الثوابت تُسمى بأحرف كبيرة مثل PI و MAX_VALUE.',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'Assignment evaluates the right-hand expression and binds the result to the left-hand variable name. Chained assignment (i = j = k = 1) assigns right-to-left, while simultaneous assignment (v1, v2 = e1, e2) snapshots all right-hand values before rebinding targets. Python has no compiler-enforced constants; uppercase identifiers communicate immutability by convention.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'تخيّل أن معك كوب عصير وكوب ماء وتريد التبديل بينهما بيديك معاً: هذا هو الإسناد المتزامن ‎a, b = b, a‎. بايثون تمسك القيمتين القديمتين أولاً ثم تبدّلهما في خطوة واحدة.',
        },
        examples: [
          {
            title: 'Chained & Simultaneous Assignment',
            titleAr: 'الإسناد المتسلسل والمتزامن',
            code: 'a, b = 10, 20\na, b = b, a + b\nprint(a, b)',
            output: '20 30',
            walkthroughEn: 'RHS evaluates to (20, 30) before a is overwritten.',
            walkthroughAr: 'يُحسب الطرف الأيمن (20, 30) قبل تعديل a.',
          },
        ],
        commonMistakes: [
          {
            en: 'Updating a before computing a + b in simultaneous assignment.',
            ar: 'تعديل a ذهنياً قبل حساب a + b أثناء تتبّع الإسناد المتزامن.',
          },
        ],
        examNotes: [
          {
            en: 'A variable must be defined before it appears on the right side of =, otherwise NameError occurs.',
            ar: 'استخدام متغير قبل تعريفه يرفع NameError.',
          },
        ],
        traceExerciseId: 'trace-ch2-swap',
      },
      {
        id: 'ch2-l3',
        chapter: 2,
        section: '2.8–2.10',
        title: 'Numeric Operators, Precedence & Augmented Assignment',
        titleAr: 'المعاملات الحسابية والأولوية والإسناد المركب',
        readingMinutes: 8,
        examWeight: 'High',
        objectives: [
          'Evaluate +, -, *, /, //, %, ** on positive and negative numbers.',
          'Trace exact precedence and left-to-right associativity.',
          'Recognize augmented assignment syntax (no spaces) and evaluation order.',
        ],
        objectivesAr: [
          'حساب جميع المعاملات الحسابية مع الأعداد الموجبة والسالبة.',
          'تطبيق أولوية العمليات والتجميع من اليسار لليمين.',
          'إتقان الإسناد المركب وشرط عدم وجود مسافات.',
        ],
        terminology: [
          {
            term: 'Float vs Floor Division',
            termAr: 'القسمة العشرية مقابل الصحيحة',
            definitionEn: '/ always yields float; // yields floor quotient rounded down toward -∞.',
            definitionAr: '/ ترجع float دائماً؛ // تقرّب للأسفل باتجاه اللانهاية السالبة.',
          },
          {
            term: 'Modulo (%)',
            termAr: 'باقي القسمة',
            definitionEn: 'Returns the remainder after division; if left < right (positive), returns left.',
            definitionAr: 'يعطي الباقي؛ وعندما يكون المقسوم أصغر من المقسوم عليه (موجبين) يكون الناتج المقسوم نفسه.',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'الأولوية من الأعلى للأدنى: الأقواس () ← الأس ** ← الضرب والقسمة والباقي (*, /, //, %) من اليسار لليمين ← الجمع والطرح (+, -) من اليسار لليمين ← الإسناد. معاملات الإسناد المركب (+=, -=, *=, /=, //=, %=, **=) تُكتب بدون مسافات ويُحسب طرفها الأيمن كاملاً أولاً.',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'Binary numeric operators yield a float whenever either operand is a float—and true division (/) always yields a float. Floor division (//) truncates toward negative infinity (-7 // 2 == -4). Exponentiation (**) binds tighter than unary minus (-2 ** 2 == -4, whereas (-2) ** 2 == 4). Augmented assignments evaluate the full RHS before combining with the target variable.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'في القسمة الصحيحة (//) تخيّل خط الأعداد: النتيجة تنزل دائماً لليسار (الأصغر)! فـ ‎3.5‎ تنزل لـ ‎3‎، و ‎-3.5‎ تنزل لـ ‎-4‎. وفي الباقي (%) إذا حاولت توزيع 3 تفاحات على 7 أشخاص بالتساوي، تبقى التفاحات الـ 3 كاملةً!',
        },
        examples: [
          {
            title: 'Exam Favorite Operator Mix',
            titleAr: 'خليط معاملات امتحاني شائع',
            code: 'print(3 % 7)      # 3\nprint(-7 // 2)    # -4\nprint(10 / 2)     # 5.0\nprint(-2 ** 2)    # -4',
            output: '3\n-4\n5.0\n-4',
            walkthroughEn: 'Note unary minus has lower precedence than **, so -2 ** 2 is -(2 ** 2) = -4.',
            walkthroughAr: 'انتبه أن الإشارة السالبة الأحادية أضعف من الأس **.',
          },
        ],
        commonMistakes: [
          {
            en: 'Writing x + = 5 with a space (SyntaxError).',
            ar: 'كتابة مسافة بين علامة + و = في الإسناد المركب.',
          },
          {
            en: 'Forgetting that x *= 2 + 3 means x = x * (2 + 3).',
            ar: 'نسيان الأقواس الضمنية حول كامل الطرف الأيمن في الإسناد المركب.',
          },
        ],
        examNotes: [
          {
            en: 'OverflowError happens with huge floats (e.g., 245.0 ** 1000); underflow rounds tiny floats to 0.0.',
            ar: 'الأرقام العشرية الكبيرة جداً تسبب OverflowError، والصغيرة جداً تُقرَّب إلى صفر (underflow).',
          },
        ],
        traceExerciseId: 'trace-ch2-divmod',
      },
      {
        id: 'ch2-l4',
        chapter: 2,
        section: '2.11–2.13',
        title: 'Type Conversions, round(), time.time() & SDLC',
        titleAr: 'التحويل والتقريب ووقت النظام وتطوير البرمجيات',
        readingMinutes: 7,
        examWeight: 'High',
        objectives: [
          'Distinguish int() truncation from round() banker\'s rounding.',
          'Recall int("003") vs eval("003") and int("3.4").',
          'Compute current hour/minute/second from time.time() using // and %.',
        ],
        objectivesAr: [
          'التمييز بين قطع int() وتقريب round() إلى الزوجي.',
          'إتقان حالات int() و eval() مع الأصفار البادئة والنصوص العشرية.',
          'استخراج الساعة والدقيقة والثانية من time.time().',
        ],
        terminology: [
          {
            term: 'Banker\'s Rounding',
            termAr: 'التقريب إلى أقرب زوجي',
            definitionEn: 'Python round() rounds .5 ties to the nearest EVEN integer (5.5 → 6, 6.5 → 6).',
            definitionAr: 'عند انتهاء العدد بـ ‎.5‎ تقرّبه بايثون لأقرب عدد زوجي.',
          },
          {
            term: 'IPO & SDLC',
            termAr: 'دورة IPO وتطوير البرمجيات',
            definitionEn: 'Requirements → Analysis → Design (IPO: Input, Process, Output) → Implementation → Testing → Deployment → Maintenance.',
            definitionAr: 'المتطلبات ← التحليل ← التصميم (IPO) ← التنفيذ ← الاختبار ← النشر ← الصيانة.',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'الدالة int() تقصّ الجزء العشري ولا تغيّر المتغير الأصلي؛ int(5.6) = 5. الدالة round() تستخدم التقريب إلى أقرب عدد زوجي عند ‎.5‎ (round(5.5)=6 و round(6.5)=6). الدالة eval() تحسب التعبيرات لكنها تفشل مع الأصفار البادئة مثل eval("003") بينما int("003") = 3. أما time.time() فترجع الثواني منذ 1 يناير 1970 (UNIX epoch).',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'Neither int(), str(), nor round() mutates its argument; reassignment is required to store the converted value. Python\'s int() accepts leading zeros ("003" → 3) but rejects decimal strings ("3.4"). Conversely, eval() evaluates expressions and decimals but rejects leading zeros in Python 3. From epoch seconds, totalSeconds = int(time.time()); % 60 extracts current second and // 60 advances to total minutes.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'تخيّل int() كمقص يقص الفاصلة العشرية دون نقاش، وround() كحَكم عادل إذا وقع الرقم تماماً في المنتصف (.5) يختار الرقم الزوجي دائماً! ولا تنسَ: الدالتان تعطيان نتيجة جديدة ولا تغيّران المتغير إلا إذا أعدت إسناده.',
        },
        examples: [
          {
            title: 'Current GMT Time Formula',
            titleAr: 'معادلة استخراج الوقت من time.time()',
            code: 'total_sec = 1203183068\nsec = total_sec % 60\ntotal_min = total_sec // 60\nminute = total_min % 60\nhour = (total_min // 60) % 24\nprint(f"{hour}:{minute}:{sec}")',
            output: '17:31:8',
            walkthroughEn: 'Alternate % (extract current unit) and // (convert to larger unit).',
            walkthroughAr: 'بالتبادل: % تستخرج الوحدة الحالية، و // تحوّل للوحدة الأكبر.',
          },
        ],
        commonMistakes: [
          {
            en: 'Assuming int(x) permanently modifies x without writing x = int(x).',
            ar: 'الاعتقاد أن استدعاء ‎int(x)‎ يعدل المتغير x مباشرة دون إعادة الإسناد.',
          },
        ],
        examNotes: [
          {
            en: 'Remember the classic trap: round(2.5) == 2 and round(3.5) == 4.',
            ar: 'احفظ القاعدة: round(2.5) = 2 و round(3.5) = 4.',
          },
        ],
        traceExerciseId: 'trace-ch2-vars',
      },
    ],
  },
  {
    number: 3,
    title: 'Mathematical Functions, Strings, and Objects',
    titleAr: 'الدوال الرياضية والنصوص والكائنات',
    overviewEn:
      'Standard math module functions, Unicode/ASCII character codes (ord/chr), escape sequences and print(end=...), string indexing, slicing, immutability, concatenation/repetition, and format() specifiers.',
    overviewAr:
      'دوال وحدة math القياسية، ورموز ASCII/Unicode (ord/chr)، وتسلسلات الهروب وend في print، وفهرسة النصوص وتقطيعها وثباتها، ودالة التنسيق format().',
    objectives: [
      'Compute math.ceil, math.floor, math.sqrt, math.fabs, math.pow, and trig outputs.',
      'Convert between characters and numeric codes using ord() and chr().',
      'Trace string slicing with positive/negative indices and confirm immutability.',
      'Predict exact output spacing and alignment produced by format() specifiers.',
    ],
    objectivesAr: [
      'حساب نتائج دوال math مثل ceil و floor و sqrt و fabs و pow.',
      'التحويل بين الحروف والرموز العددية باستخدام ord() و chr().',
      'تتبّع تقطيع النصوص وفهم عدم قابلية النصوص للتعديل.',
      'توقّع المسافات والمحاذاة في دالة format().',
    ],
    originalMcqCount: 13,
    lessons: [
      {
        id: 'ch3-l1',
        chapter: 3,
        section: '3.2',
        title: 'Common Python & math Module Functions',
        titleAr: 'الدوال الرياضية الجاهزة ووحدة math',
        readingMinutes: 6,
        examWeight: 'High',
        objectives: [
          'Distinguish built-in functions (abs, min, max, pow, round) from math module functions.',
          'Trace math.ceil and math.floor on negative floats.',
        ],
        objectivesAr: [
          'التمييز بين الدوال المدمجة ودوال وحدة math.',
          'تتبّع ceil و floor على الأعداد السالبة.',
        ],
        terminology: [
          {
            term: 'math.ceil / math.floor',
            termAr: 'التقريب للأعلى وللأسفل',
            definitionEn: 'ceil(x) rounds up toward +∞; floor(x) rounds down toward -∞.',
            definitionAr: 'ceil تقرب لأعلى (نحو الموجب)، floor تقرب لأسفل (نحو السالب).',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'الدوال المدمجة مثل abs() و min() و max() و pow() لا تحتاج import. أما دوال مثل math.sqrt() و math.ceil() و math.floor() و math.fabs() فتحتاج import math. انتبه: math.sqrt(9) ترجع 3.0 (float)، وmath.ceil(-2.3) = -2، بينما math.floor(-2.3) = -3.',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'Python separates always-available built-ins from module-scoped functions imported via import math. Trigonometric functions (sin, cos, tan) expect radians, not degrees (use math.radians/math.degrees). Passing a negative value to math.sqrt raises a ValueError. Both math.fabs and math.pow return floating-point values.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'تخيّل السقف (ceil) والأرضية (floor) داخل مبنى تحت الأرض: إذا كنت عند الطابق ‎-2.3‎ فالسقف فوقك هو ‎-2‎ والأرضية تحتك هي ‎-3‎!',
        },
        examples: [
          {
            title: 'Negative ceil & floor',
            titleAr: 'دالتا ceil و floor مع السالب',
            code: 'import math\nprint(math.ceil(-2.3))   # -2\nprint(math.floor(-2.3))  # -3\nprint(math.sqrt(9))      # 3.0',
            output: '-2\n-3\n3.0',
            walkthroughEn: 'Both return int in Python 3; sqrt always returns float.',
            walkthroughAr: 'ترجع ceil و floor عدداً صحيحاً، بينما sqrt ترجع float.',
          },
        ],
        commonMistakes: [
          {
            en: 'Forgetting import math before calling math.sqrt().',
            ar: 'نسيان استيراد وحدة math قبل استخدام دوالها.',
          },
        ],
        examNotes: [
          {
            en: 'abs(-5) is 5 (int), whereas math.fabs(-5) is 5.0 (float).',
            ar: 'الدالة abs(-5) ترجع 5 (int) بينما math.fabs(-5) ترجع 5.0 (float).',
          },
        ],
      },
      {
        id: 'ch3-l2',
        chapter: 3,
        section: '3.3–3.5',
        title: 'ASCII/Unicode, Escape Sequences & Strings',
        titleAr: 'رموز ASCII وتسلسلات الهروب والنصوص',
        readingMinutes: 7,
        examWeight: 'High',
        objectives: [
          'Use ord() and chr() with key anchors ("0"=48, "A"=65, "a"=97).',
          'Predict string indexing, negative slicing, + concatenation, and * repetition.',
        ],
        objectivesAr: [
          'استخدام ord() و chr() مع القيم المرجعية الأساسية.',
          'توقع نتائج الفهرسة والتقطيع السالب والدمج والتكرار.',
        ],
        terminology: [
          {
            term: 'Immutability',
            termAr: 'عدم قابلية التعديل',
            definitionEn: 'Strings cannot be modified in place; s[0] = "A" raises TypeError.',
            definitionAr: 'لا يمكن تغيير حرف داخل نص مباشرةً؛ بل يُنشأ نص جديد.',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'لكل حرف رمز رقمي في Unicode/ASCII: "0" = 48، "A" = 65، "a" = 97. الدالة ord() تحول الحرف لرقم، وchr() تحول الرقم لحرف. النصوص غير قابلة للتعديل (immutable). في التقطيع s[start:stop] يكون start مشمولاً وstop غير مشمول.',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'Strings are immutable sequences of characters indexed from 0 (left) or -1 (right). Slicing s[start:stop:step] extracts a substring excluding stop. Escape sequences such as \\n, \\t, and \\" represent special characters inside string literals. The print() keyword argument end controls trailing output without emitting a newline.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'تخيّل النص كقطار عربات مرقّمة من 0 إلى النهاية (ومن ‎-1‎ بالعكس). عندما تقطع s[1:4] تأخذ العربات 1 و2 و3 فقط وتترك رقم 4 خارج القطار!',
        },
        examples: [
          {
            title: 'ord(), chr(), and Slicing',
            titleAr: 'أمثلة على ord و chr والتقطيع',
            code: 's = "CPIT110"\nprint(s[1:4], s[-3:])\nprint(chr(ord("A") + 2))',
            output: 'PIT 110\nC',
            walkthroughEn: 'ord("A")=65, 65+2=67, chr(67)="C".',
            walkthroughAr: '65 + 2 = 67 وهو رمز الحرف C.',
          },
        ],
        commonMistakes: [
          {
            en: 'Assuming "a" < "A" (False! 97 > 65 in ASCII).',
            ar: 'الاعتقاد أن الحرف الصغير "a" أصغر من الكبير "A" في المقارنة؛ الصحيح العكس.',
          },
        ],
        examNotes: [
          {
            en: 'len("Hello\\n") is 6 because \\n counts as ONE escape character.',
            ar: 'تسلسل الهروب \\n يُحسب كحرف واحد فقط في len().',
          },
        ],
        traceExerciseId: 'trace-ch3-slice',
      },
      {
        id: 'ch3-l3',
        chapter: 3,
        section: '3.6',
        title: 'Formatting Numbers & Strings with format()',
        titleAr: 'تنسيق الأرقام والنصوص بالدالة format()',
        readingMinutes: 6,
        examWeight: 'High',
        objectives: [
          'Read format specifiers with width, precision, type (d, f, s), and alignment (<, >).',
          'Predict default alignment for numbers vs strings.',
        ],
        objectivesAr: [
          'قراءة محددات format() مثل العرض والدقة والنوع والمحاذاة.',
          'تمييز المحاذاة الافتراضية للأرقام والنصوص.',
        ],
        terminology: [
          {
            term: 'Format Specifier',
            termAr: 'محدد التنسيق',
            definitionEn: 'String like "10.2f", "<10s", or "5d" controlling alignment, width, and decimal precision.',
            definitionAr: 'نص يحدد العرض والمحاذاة وعدد المنازل العشرية.',
          },
        ],
        layerA: {
          heading: 'المصطلحات الإنجليزية + الشرح العربي المفصل',
          content:
            'الدالة format(value, spec) ترجع نصاً منسّقاً. الأرقام (d و f) تُحاذى يميناً افتراضياً، بينما النصوص (s) تُحاذى يساراً افتراضياً. الرمز < للمحاذاة لليسار و > لليمين. وإذا كان النص أطول من العرض المحدد، يُطبع كاملاً ولا يُقتطع.',
        },
        layerB: {
          heading: 'Academic English Explanation',
          content:
            'format(item, format_spec) returns a formatted string without mutating item. Numeric types (d integer, f float, e scientific, % percentage) right-align by default within the specified field width; strings (s) left-align by default. When actual length exceeds the requested width, Python expands the field automatically.',
        },
        layerC: {
          heading: 'الشرح العربي المبسط',
          content:
            'تخيّل format() كجدول من مربعات ثابتة العرض: الأرقام تقف في يمين المربع لتترتب الخانات تحت بعضها، بينما الكلمات تبدأ من يسار المربع كما تقرأ الإنجليزية.',
        },
        examples: [
          {
            title: 'Alignment & Precision',
            titleAr: 'المحاذاة والدقة العشرية',
            code: 'print(format(42, "5d") + "|")\nprint(format("Py", "5s") + "|")\nprint(format(3.14159, ".2f"))',
            output: '   42|\nPy   |\n3.14',
            walkthroughEn: '42 gets 3 leading spaces; "Py" gets 3 trailing spaces.',
            walkthroughAr: 'الرقم 42 يسبق بـ 3 مسافات؛ والنص Py يتبع بـ 3 مسافات.',
          },
        ],
        commonMistakes: [
          {
            en: 'Forgetting format() returns a string (str), not a float.',
            ar: 'نسيان أن format() ترجع نصاً (str) وليس رقماً.',
          },
        ],
        examNotes: [
          {
            en: 'If format(0.25, "6.1%") is asked, Python multiplies by 100 and appends % → " 25.0%".',
            ar: 'معامل % في format يضرب الرقم في 100 ويضيف علامة %. ',
          },
        ],
        traceExerciseId: 'trace-ch3-format',
      },
    ],
  },
];
