import React, { useState } from 'react';
import { CopyIcon, CheckIcon } from '../icons';

interface CodeSnippetProps {
  code: string;
}

const highlightSyntax = (code: string) => {
  // Define tokens with named capture groups for a single-pass tokenizer
  const tokenPatterns = [
    `(?<comment>\\/\\/.*|\\/\\*[\\s\\S]*?\\*\\/)`, // Comments (block and line)
    `(?<string>'.*?'|".*?"|\`.*?\`)`, // Strings (single, double, template literal)
    `(?<keyword>\\b(?:function|const|let|var|return|if|else|for|of|in|while|break|case|switch|import|export|from|as|new|this|class|extends|super|true|false|null|async|await|try|catch|finally)\\b)`, // Keywords
    `(?<function>\\b\\w+\\s*(?=\\())`, // Function calls
    `(?<number>\\b\\d+\\b)`, // Numbers
    `(?<punctuation>[{}()[\\].,;=+\\-*\\/%&|<>!~?:-]|=>)`, // Punctuation and operators
  ];

  const tokenRegex = new RegExp(tokenPatterns.join('|'), 'g');

  // Helper to escape HTML characters to prevent rendering issues and XSS
  const escapeHtml = (str: string) => 
    str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  let result = '';
  let lastIndex = 0;

  // Use matchAll for a robust, single-pass tokenization
  for (const match of code.matchAll(tokenRegex)) {
    const { groups, index } = match;

    if (index === undefined) continue;

    // Append any text between the last token and this one, making sure it's escaped
    result += escapeHtml(code.slice(lastIndex, index));
    
    // Escape the token's content itself before wrapping in a span
    const text = escapeHtml(match[0]);
    
    // Determine the token type from the named capture group and apply the correct class
    if (groups?.comment) {
      result += `<span class="text-gray-500">${text}</span>`;
    } else if (groups?.string) {
      result += `<span class="text-green-400">${text}</span>`;
    } else if (groups?.keyword) {
      result += `<span class="text-purple-400">${text}</span>`;
    } else if (groups?.function) {
      result += `<span class="text-blue-400">${text}</span>`;
    } else if (groups?.number) {
      result += `<span class="text-amber-400">${text}</span>`;
    } else if (groups?.punctuation) {
      result += `<span class="text-gray-400">${text}</span>`;
    } else {
      result += text; // Fallback for safety
    }
    
    lastIndex = index + match[0].length;
  }

  // Append any remaining text after the last token
  result += escapeHtml(code.slice(lastIndex));

  return result;
};


export const CodeSnippet: React.FC<CodeSnippetProps> = ({ code }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }).catch(err => {
      console.error('Failed to copy code: ', err);
    });
  };

  return (
    <div className="bg-gray-900 p-3 rounded-lg font-mono text-sm border-l-4 border-blue-500 relative group">
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 p-1.5 bg-gray-700/50 rounded-md text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100"
        aria-label="Copy code"
      >
        {isCopied ? <CheckIcon /> : <CopyIcon />}
      </button>
      <pre className="overflow-x-auto">
        <code dangerouslySetInnerHTML={{ __html: highlightSyntax(code) }} />
      </pre>
    </div>
  );
};
