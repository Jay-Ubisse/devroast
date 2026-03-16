import { codeToHtml } from 'shiki';

interface CodeEditorProps {
  code: string;
  lang?: string;
  showLineNumbers?: boolean;
  minHeight?: string;
}

export async function CodeEditor({
  code,
  lang = 'javascript',
  showLineNumbers = true,
  minHeight = '320px',
}: CodeEditorProps) {
  const html = await codeToHtml(code, {
    lang,
    theme: 'vesper',
  });

  const lines = code.split('\n');

  return (
    <div
      className="flex flex-col rounded-lg border border-border-primary bg-bg-input overflow-hidden"
      style={{ minHeight }}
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
      <div className="flex flex-1 overflow-auto">
        {/* Line Numbers */}
        {showLineNumbers && (
          <div className="w-12 flex-shrink-0 border-r border-border-primary bg-bg-surface px-4 py-4 text-right">
            {lines.map((line, index) => (
              <div
                key={line || `empty-${index}`}
                className="font-mono text-sm text-text-tertiary leading-[1.5]"
              >
                {index + 1}
              </div>
            ))}
          </div>
        )}

        {/* Code Content */}
        <div
          className="flex-1 p-4 overflow-auto"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
}
