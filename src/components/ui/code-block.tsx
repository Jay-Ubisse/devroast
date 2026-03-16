import { codeToHtml } from 'shiki';

interface CodeBlockProps {
  code: string;
  lang?: string;
}

export async function CodeBlock({ code, lang = 'javascript' }: CodeBlockProps) {
  const html = await codeToHtml(code, {
    lang,
    theme: 'vesper',
  });

  return (
    <div
      className="rounded-lg border border-border overflow-hidden"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
