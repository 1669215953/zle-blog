'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

export default function CodeBlock({ code, language = 'python', title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const getLanguageColor = (lang: string) => {
    const colors: Record<string, string> = {
      python: 'bg-yellow-100 text-yellow-700',
      javascript: 'bg-yellow-100 text-yellow-700',
      typescript: 'bg-blue-100 text-blue-700',
      java: 'bg-red-100 text-red-700',
      go: 'bg-cyan-100 text-cyan-700',
      rust: 'bg-orange-100 text-orange-700',
      bash: 'bg-gray-100 text-gray-700',
      sql: 'bg-blue-100 text-blue-700',
      json: 'bg-green-100 text-green-700',
      yaml: 'bg-red-100 text-red-700',
      xml: 'bg-orange-100 text-orange-700',
    };
    return colors[lang] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="rounded-xl overflow-hidden shadow-lg bg-gray-900 border border-gray-800">
      {(title || language) && (
        <div className="bg-gray-800 px-4 py-3 flex items-center justify-between border-b border-gray-700">
          <div className="flex items-center space-x-3">
            {title && <span className="text-white font-medium text-sm">{title}</span>}
            {language && (
              <span className={`text-xs font-medium px-2 py-1 rounded ${getLanguageColor(language)}`}>
                {language}
              </span>
            )}
          </div>
          <button
            onClick={copyToClipboard}
            className="flex items-center space-x-1 text-gray-400 hover:text-white transition-colors"
            title="复制代码"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                <span className="text-xs">已复制</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span className="text-xs">复制</span>
              </>
            )}
          </button>
        </div>
      )}
      <pre className="p-4 overflow-x-auto">
        <code className="text-sm text-gray-300 font-mono whitespace-pre">{code}</code>
      </pre>
    </div>
  );
}