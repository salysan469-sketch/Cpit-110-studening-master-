import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  title?: string;
  showLineNumbers?: boolean;
  activeLine?: number;
  copyable?: boolean;
  compact?: boolean;
  className?: string;
}

const PYTHON_KEYWORDS = new Set([
  'False',
  'None',
  'True',
  'and',
  'as',
  'assert',
  'async',
  'await',
  'break',
  'class',
  'continue',
  'def',
  'del',
  'elif',
  'else',
  'except',
  'finally',
  'for',
  'from',
  'global',
  'if',
  'import',
  'in',
  'is',
  'lambda',
  'nonlocal',
  'not',
  'or',
  'pass',
  'raise',
  'return',
  'try',
  'while',
  'with',
  'yield',
]);

const PYTHON_BUILTINS = new Set([
  'abs',
  'bool',
  'chr',
  'dict',
  'eval',
  'float',
  'format',
  'input',
  'int',
  'len',
  'list',
  'max',
  'min',
  'ord',
  'pow',
  'print',
  'range',
  'round',
  'set',
  'str',
  'sum',
  'tuple',
  'type',
]);

interface Token {
  text: string;
  kind: 'comment' | 'string' | 'number' | 'keyword' | 'builtin' | 'operator' | 'plain';
}

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < line.length) {
    const ch = line[i];

    // Comment
    if (ch === '#') {
      tokens.push({ text: line.slice(i), kind: 'comment' });
      break;
    }

    // String literals (triple or single/double)
    if (ch === '"' || ch === "'") {
      const triple = line.slice(i, i + 3);
      if (triple === '"""' || triple === "'''") {
        let j = i + 3;
        const end = line.indexOf(triple, j);
        if (end !== -1) {
          j = end + 3;
        } else {
          j = line.length;
        }
        tokens.push({ text: line.slice(i, j), kind: 'string' });
        i = j;
        continue;
      }
      const quote = ch;
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === '\\' && j + 1 < line.length) {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j += 1;
          break;
        }
        j += 1;
      }
      tokens.push({ text: line.slice(i, j), kind: 'string' });
      i = j;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch)) {
      let j = i + 1;
      while (j < line.length && /[0-9._eE]/.test(line[j])) {
        if ((line[j] === 'e' || line[j] === 'E') && (line[j + 1] === '+' || line[j + 1] === '-')) {
          j += 2;
        } else {
          j += 1;
        }
      }
      tokens.push({ text: line.slice(i, j), kind: 'number' });
      i = j;
      continue;
    }

    // Identifiers / keywords / builtins
    if (/[A-Za-z_]/.test(ch)) {
      let j = i + 1;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) {
        j += 1;
      }
      const word = line.slice(i, j);
      if (PYTHON_KEYWORDS.has(word)) {
        tokens.push({ text: word, kind: 'keyword' });
      } else if (PYTHON_BUILTINS.has(word)) {
        tokens.push({ text: word, kind: 'builtin' });
      } else {
        tokens.push({ text: word, kind: 'plain' });
      }
      i = j;
      continue;
    }

    // Operators
    if (/[+\-*/%=<>!&|^~:]/.test(ch)) {
      let j = i + 1;
      while (j < line.length && /[=/*<>]/.test(line[j]) && j - i < 3) {
        j += 1;
      }
      tokens.push({ text: line.slice(i, j), kind: 'operator' });
      i = j;
      continue;
    }

    // Whitespace & punctuation
    let j = i + 1;
    while (j < line.length && !/[#"'0-9A-Za-z_+\-*/%=<>!&|^~:]/.test(line[j])) {
      j += 1;
    }
    tokens.push({ text: line.slice(i, j), kind: 'plain' });
    i = j;
  }

  return tokens;
}

function tokenClassName(kind: Token['kind']): string {
  switch (kind) {
    case 'comment':
      return 'text-[#737B8C] dark:text-[#7D8799] italic';
    case 'string':
      return 'text-[#0E7454] dark:text-[#6AD4AC]';
    case 'number':
      return 'text-[#9A5B00] dark:text-[#F0B45A]';
    case 'keyword':
      return 'text-[#4456B5] dark:text-[#98A6F7] font-medium';
    case 'builtin':
      return 'text-[#6A4C9C] dark:text-[#C5B3F0]';
    case 'operator':
      return 'text-[#A13D3E] dark:text-[#EB9090]';
    default:
      return '';
  }
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  title,
  showLineNumbers = false,
  activeLine,
  copyable = true,
  compact = false,
  className = '',
}) => {
  const [copied, setCopied] = useState(false);
  const lines = code.replace(/\r\n/g, '\n').split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard may be unavailable inside restricted iframes.
    }
  };

  return (
    <div
      dir="ltr"
      className={`rounded-lg border border-light-outline dark:border-dark-outline bg-light-code-bg dark:bg-dark-code-bg overflow-hidden ${className}`}
    >
      {(title || copyable) && (
        <div className="flex items-center justify-between gap-2 px-3 py-1.5 border-b border-light-outline dark:border-dark-outline bg-light-code-gutter dark:bg-dark-code-gutter">
          <span className="font-code text-code-sm text-light-on-surface-muted dark:text-dark-on-surface-muted truncate">
            {title || 'Python 3'}
          </span>
          {copyable && (
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-label-sm text-light-on-surface-muted dark:text-dark-on-surface-muted hover:text-light-on-surface dark:hover:text-dark-on-surface hover:bg-light-surface dark:hover:bg-dark-surface transition-colors duration-state-change"
              aria-label="Copy code"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          )}
        </div>
      )}
      <div className="overflow-x-auto">
        <pre
          className={`font-code ${compact ? 'text-code-sm py-2.5 px-3' : 'text-code-md py-3 px-3.5'} text-light-on-surface dark:text-dark-on-surface leading-[1.6] m-0`}
        >
          <code>
            {lines.map((line, index) => {
              const lineNumber = index + 1;
              const isActive = activeLine === lineNumber;
              const tokens = tokenizeLine(line);
              return (
                <div
                  key={lineNumber}
                  className={`flex items-start rounded px-1.5 -mx-1.5 ${
                    isActive
                      ? 'bg-accent/18 dark:bg-accent/25 ring-1 ring-inset ring-accent/40'
                      : ''
                  }`}
                >
                  {showLineNumbers && (
                    <span
                      className={`w-7 shrink-0 select-none text-end pe-3 tabular-nums ${
                        isActive
                          ? 'text-light-primary dark:text-dark-primary font-semibold'
                          : 'text-light-secondary-text dark:text-dark-secondary-text'
                      }`}
                    >
                      {lineNumber}
                    </span>
                  )}
                  <span className="whitespace-pre flex-1">
                    {tokens.length === 0 ? ' ' : tokens.map((tok, tIdx) => (
                      <span key={tIdx} className={tokenClassName(tok.kind)}>
                        {tok.text}
                      </span>
                    ))}
                  </span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
};
