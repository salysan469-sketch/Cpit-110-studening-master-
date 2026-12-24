import type { Question } from '../../types/index.ts';

// Verified verbatim from Chapter1_MCQ_c94e85ce.pdf (4 questions, Solutions table p. 7: 1:B, 2:C, 3:C, 4:D)
export const chapter1OriginalQuestions: Question[] = [
  {
    id: 'orig-ch1-q1',
    chapter: 1,
    topicId: 'ch1-getting-started',
    topicTitle: 'Getting Started & Anatomy of Python',
    section: '1.6',
    source: 'ORIGINAL_UNIVERSITY',
    originalNumber: 1,
    difficulty: 'Easy',
    type: 'Syntax',
    prompt: 'Which of the following code is correct?',
    options: [
      {
        letter: 'A',
        text: 'print("Programming is fun")\n  print("Python is fun")',
        isCode: true,
      },
      {
        letter: 'B',
        text: 'print("Programming is fun")\nprint("Python is fun")',
        isCode: true,
      },
      {
        letter: 'C',
        text: 'print("Programming is fun)\nprint("Python is fun")',
        isCode: true,
      },
      {
        letter: 'D',
        text: 'print("Programming is fun)\nprint("Python is fun")',
        isCode: true,
      },
    ],
    correctAnswer: 'B',
    conceptTested: 'Indentation and matching quotation marks in Python statements',
    conceptTestedAr: 'المسافات البادئة (Indentation) وإغلاق علامات التنصيص في أوامر بايثون',
    explanation:
      'Option B has both print statements starting at column 1 with properly paired opening and closing double quotation marks.',
    explanationAr:
      'الخيار B صحيح لأن كلتا الجملتين تبدآن من العمود الأول بدون مسافة بادئة خاطئة، وعلامات التنصيص المزدوجة مفتوحة ومغلقة بشكل سليم.',
    optionExplanations: {
      A: 'Incorrect: The second print statement has unexpected leading indentation, causing an IndentationError in Python.',
      B: 'Correct: Both top-level statements are aligned at column 1 and have properly closed string literals.',
      C: 'Incorrect: The first string is missing its closing double quotation mark, causing a SyntaxError.',
      D: 'Incorrect: Same typo as Option C in the original university PDF — the first string is missing its closing double quotation mark.',
    },
    needsReview: true,
    reviewNote:
      'In the original Chapter 1 MCQ PDF (slide 3), options (c) and (d) are printed identically with the missing closing quote on line 1. Official answer key B is preserved.',
  },
  {
    id: 'orig-ch1-q2',
    chapter: 1,
    topicId: 'ch1-style-docs',
    topicTitle: 'Programming Style and Documentation',
    section: '1.7',
    source: 'ORIGINAL_UNIVERSITY',
    originalNumber: 2,
    difficulty: 'Easy',
    type: 'Syntax',
    prompt: 'Which of the following code is correct?',
    options: [
      { letter: 'A', text: '// Comment', isCode: true },
      { letter: 'B', text: '/* Comment', isCode: true },
      { letter: 'C', text: '#  Comment', isCode: true },
      { letter: 'D', text: '$$ Comment', isCode: true },
    ],
    correctAnswer: 'C',
    conceptTested: 'Single-line comment syntax in Python',
    conceptTestedAr: 'صيغة التعليق لسطر واحد في لغة بايثون',
    explanation:
      'In Python, a single-line comment begins with the pound/hash symbol (#). The interpreter ignores everything after # on that line.',
    explanationAr:
      'في لغة بايثون يبدأ التعليق لسطر واحد برمز المربع (#)، ويتجاهل المفسّر كل ما يأتي بعده في نفس السطر.',
    optionExplanations: {
      A: 'Incorrect: // is used for comments in C/Java/C++, not Python. In Python, // is the integer (floor) division operator.',
      B: 'Incorrect: /* is the start of a block comment in C/Java, not valid Python comment syntax.',
      C: 'Correct: # introduces a line comment in Python.',
      D: 'Incorrect: $$ is not a comment symbol in Python and causes a SyntaxError.',
    },
  },
  {
    id: 'orig-ch1-q3',
    chapter: 1,
    topicId: 'ch1-style-docs',
    topicTitle: 'Programming Style and Documentation',
    section: '1.7',
    source: 'ORIGINAL_UNIVERSITY',
    originalNumber: 3,
    difficulty: 'Easy',
    type: 'Syntax',
    prompt: 'Which of the following code is correct?',
    options: [
      { letter: 'A', text: '// comments //', isCode: true },
      { letter: 'B', text: '/* comments */', isCode: true },
      { letter: 'C', text: "''' comments '''", isCode: true },
      { letter: 'D', text: '/# comments #/', isCode: true },
    ],
    correctAnswer: 'C',
    conceptTested: 'Paragraph (multi-line) comment syntax in Python',
    conceptTestedAr: 'صيغة التعليق متعدد الأسطر (Paragraph Comment) في بايثون',
    explanation:
      "In Python, paragraph comments are enclosed between three consecutive single quotation marks (''' ... ''').",
    explanationAr:
      "تُحاط التعليقات متعددة الأسطر في بايثون بثلاث علامات تنصيص مفردة متتالية (''' ... ''').",
    optionExplanations: {
      A: 'Incorrect: // is not a comment marker in Python.',
      B: 'Incorrect: /* ... */ is C/Java block comment syntax and is a SyntaxError in Python.',
      C: "Correct: ''' ... ''' is the paragraph comment syntax taught in Chapter 1 (Table 1.2).",
      D: 'Incorrect: /# ... #/ is not valid Python syntax.',
    },
  },
  {
    id: 'orig-ch1-q4',
    chapter: 1,
    topicId: 'ch1-errors',
    topicTitle: 'Programming Errors',
    section: '1.8',
    source: 'ORIGINAL_UNIVERSITY',
    originalNumber: 4,
    difficulty: 'Easy',
    type: 'Error Identification',
    prompt: 'Which of the following code is correct?',
    options: [
      {
        letter: 'A',
        text: 'print("Programming is fun")\n  print("Python")\nprint("Computer Science")',
        isCode: true,
      },
      {
        letter: 'B',
        text: 'print("Programming is fun")\n  print("Python")\n    print("Computer Science")',
        isCode: true,
      },
      {
        letter: 'C',
        text: '  print("Programming is fun")\nprint("Python")\nprint("Computer Science")',
        isCode: true,
      },
      {
        letter: 'D',
        text: 'print("Programming is fun")\nprint("Python")\nprint("Computer Science")',
        isCode: true,
      },
    ],
    correctAnswer: 'D',
    conceptTested: 'Consistent top-level indentation rules in Python',
    conceptTestedAr: 'قواعد المسافات البادئة المتناسقة للجمل البرمجية في بايثون',
    explanation:
      'All three print statements are top-level statements and must begin at the first column with no extra leading spaces.',
    explanationAr:
      'جميع جمل print الثلاث هي أوامر رئيسية في نفس المستوى ويجب أن تبدأ جميعها من العمود الأول دون مسافات بادئة إضافية.',
    optionExplanations: {
      A: 'Incorrect: Line 2 is unexpectedly indented, causing an IndentationError.',
      B: 'Incorrect: Lines 2 and 3 have unexpected indentation levels.',
      C: 'Incorrect: Line 1 starts with leading spaces (unexpected indent).',
      D: 'Correct: Every statement begins cleanly in column 1 with valid strings and parentheses.',
    },
  },
];
