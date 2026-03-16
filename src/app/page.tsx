'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CodeEditorInput } from '@/components/ui/code-editor-input';

export default function Home() {
  const [code, setCode] = useState('');
  const [isRoastMode, setIsRoastMode] = useState(false);

  const isDisabled = code.trim() === '';

  return (
    <main className="min-h-screen bg-bg-page">
      <div className="flex flex-col items-center gap-8 px-10 pt-20">
        {/* Hero Title */}
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl font-mono font-bold text-text-primary">
              Roast
            </span>
            <span className="text-3xl font-mono font-bold text-accent-green">
              My
            </span>
            <span className="text-3xl font-mono font-bold text-text-primary">
              Code
            </span>
          </div>
          <p className="text-text-secondary font-mono text-sm">
            {
              "// drop your code below and we'll rate it — brutally honest or full roast mode"
            }
          </p>
        </div>

        {/* Code Input */}
        <CodeEditorInput value={code} onChange={setCode} />

        {/* Actions Bar */}
        <div className="w-[780px] flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsRoastMode(!isRoastMode)}
              className="inline-flex items-center gap-[10px] transition-all focus-visible:outline-none"
            >
              <span
                className="relative h-[22px] w-10 rounded-full transition-colors duration-200"
                style={{
                  backgroundColor: isRoastMode ? '#10b981' : '#2a2a2a',
                }}
              >
                <span
                  className="absolute top-[3px] h-4 w-4 rounded-full transition-transform duration-200"
                  style={{
                    backgroundColor: '#0a0a0a',
                    left: isRoastMode ? 'auto' : '3px',
                    right: isRoastMode ? '3px' : 'auto',
                  }}
                />
              </span>
              <span
                className="font-mono text-[13px] transition-colors duration-200"
                style={{
                  color: isRoastMode ? '#10b981' : '#6b7280',
                }}
              >
                roast mode
              </span>
            </button>
            <Button
              variant="ghost"
              size="sm"
              className="text-text-secondary font-mono"
            >
              <span className="text-accent-green">$</span> language
            </Button>
          </div>
          <Button
            className="font-mono text-[13px] font-medium gap-2"
            disabled={isDisabled}
          >
            <span>$</span> roast_my_code
          </Button>
        </div>

        {/* Footer Stats */}
        <div className="flex items-center gap-6 text-text-tertiary font-mono text-xs">
          <span>2,847 codes roasted</span>
          <span>·</span>
          <span>avg score: 4.2/10</span>
        </div>

        {/* Spacer */}
        <div className="h-[60px]" />

        {/* Leaderboard Preview */}
        <div className="w-[960px] flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <span className="text-text-primary font-mono text-lg font-semibold">
              Shame Leaderboard
            </span>
            <span className="text-accent-green font-mono text-sm">
              view all &gt;
            </span>
          </div>
          <p className="text-text-tertiary font-mono text-sm">
            {'// the worst code on the internet, ranked by shame'}
          </p>

          {/* Leaderboard Table */}
          <div className="rounded-lg border border-border-primary overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-primary">
                  <th className="text-left py-3 px-5 text-text-tertiary font-mono text-xs font-normal">
                    #
                  </th>
                  <th className="text-left py-3 px-5 text-text-tertiary font-mono text-xs font-normal">
                    score
                  </th>
                  <th className="text-left py-3 px-5 text-text-tertiary font-mono text-xs font-normal">
                    code
                  </th>
                  <th className="text-left py-3 px-5 text-text-tertiary font-mono text-xs font-normal">
                    lang
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border-primary/50 hover:bg-white/5">
                  <td className="py-3 px-5 text-text-secondary font-mono text-sm">
                    1
                  </td>
                  <td className="py-3 px-5">
                    <span className="text-red-accent font-mono text-sm">
                      1.2
                    </span>
                  </td>
                  <td className="py-3 px-5 text-text-primary font-mono text-sm truncate max-w-md">
                    var x = 1;
                  </td>
                  <td className="py-3 px-5 text-text-tertiary font-mono text-xs">
                    javascript
                  </td>
                </tr>
                <tr className="border-b border-border-primary/50 hover:bg-white/5">
                  <td className="py-3 px-5 text-text-secondary font-mono text-sm">
                    2
                  </td>
                  <td className="py-3 px-5">
                    <span className="text-red-accent font-mono text-sm">
                      2.1
                    </span>
                  </td>
                  <td className="py-3 px-5 text-text-primary font-mono text-sm truncate max-w-md">
                    function foo(){'{'}return 42{'}'}
                  </td>
                  <td className="py-3 px-5 text-text-tertiary font-mono text-xs">
                    javascript
                  </td>
                </tr>
                <tr className="border-b border-border-primary/50 hover:bg-white/5">
                  <td className="py-3 px-5 text-text-secondary font-mono text-sm">
                    3
                  </td>
                  <td className="py-3 px-5">
                    <span className="text-red-accent font-mono text-sm">
                      2.8
                    </span>
                  </td>
                  <td className="py-3 px-5 text-text-primary font-mono text-sm truncate max-w-md">
                    let x = Array(1000000).fill(0)
                  </td>
                  <td className="py-3 px-5 text-text-tertiary font-mono text-xs">
                    javascript
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="flex justify-center py-4 text-text-tertiary font-mono text-sm">
            ↑ scroll to see more
          </div>
        </div>

        <div className="h-[60px]" />
      </div>
    </main>
  );
}
