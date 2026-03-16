'use client';

import { useEffect, useRef, useState } from 'react';

interface CodeEditorInputProps {
  value: string;
  onChange: (value: string) => void;
  minHeight?: string;
}

export function CodeEditorInput({
  value,
  onChange,
  minHeight = '320px',
}: CodeEditorInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [lineCount, setLineCount] = useState(1);

  useEffect(() => {
    const lines = value.split('\n').length;
    setLineCount(lines > 0 ? lines : 1);
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter') {
      setLineCount((prev) => prev + 1);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    const newLines = newValue.split('\n').length;
    setLineCount(newLines > 0 ? newLines : 1);
    onChange(newValue);
  };

  return (
    <div
      className="flex flex-col rounded-lg border border-border-primary bg-bg-input overflow-hidden"
      style={{ minHeight, width: 780 }}
    >
      {/* Window Header */}
      <div className="h-10 px-4 flex items-center border-b border-border-primary bg-secondary">
        <span className="flex gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500/50" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/50" />
          <span className="w-3 h-3 rounded-full bg-green-500/50" />
        </span>
      </div>

      {/* Code Body */}
      <div className="flex flex-1 overflow-auto relative">
        {/* Line Numbers */}
        <div className="w-12 flex-shrink-0 border-r border-border-primary bg-bg-surface px-4 py-4 text-right">
          {Array.from({ length: lineCount }, (_, i) => (
            <div
              // eslint-disable-next-line react/no-array-index-key
              key={i}
              className="font-mono text-sm text-text-tertiary leading-[1.5]"
            >
              {i + 1}
            </div>
          ))}
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="// paste your code here..."
          className="flex-1 p-4 bg-transparent text-text-primary font-mono text-sm leading-[1.5] resize-none focus:outline-none"
          style={{ minHeight: 320 }}
        />
      </div>
    </div>
  );
}
