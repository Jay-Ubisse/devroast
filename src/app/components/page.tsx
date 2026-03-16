'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { CodeBlock } from '@/components/ui/code-block';
import { CodeEditor } from '@/components/ui/code-editor';

export default function ComponentsPage() {
  const [toggleOn, setToggleOn] = useState(false);

  return (
    <main className="container mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold mb-4">UI Components</h1>
      <p className="text-muted-foreground mb-12">
        Documentation for all reusable UI components in this project.
      </p>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Button</h2>
        <p className="text-muted-foreground mb-6">
          A clickable button component with multiple variants and sizes.
        </p>

        <div className="border rounded-lg p-6 space-y-8">
          <div>
            <h3 className="text-sm font-medium mb-4">Variants</h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="default">Default</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-4">Sizes</h3>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon" aria-label="Icon button">
                +
              </Button>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium mb-4">With Icon</h3>
            <div className="flex flex-wrap gap-4">
              <Button>
                <span>$</span> roast_my_code
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-medium mb-2">Import</h3>
          <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
            <code className="text-sm">
              {`import { Button } from '@/components/ui/button';`}
            </code>
          </pre>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Toggle</h2>
        <p className="text-muted-foreground mb-6">
          A two-state toggle button. Uses inline state for simplicity.
        </p>

        <div className="border rounded-lg p-6 space-y-6">
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => setToggleOn(false)}
              className="inline-flex items-center gap-3 transition-all focus-visible:outline-none"
            >
              <span
                className="relative h-[22px] w-10 rounded-full transition-colors duration-200"
                style={{ backgroundColor: !toggleOn ? '#2a2a2a' : '#2a2a2a' }}
              >
                <span
                  className="absolute top-[3px] h-4 w-4 rounded-full transition-transform duration-200"
                  style={{
                    backgroundColor: '#0a0a0a',
                    left: !toggleOn ? '3px' : 'auto',
                    right: !toggleOn ? 'auto' : '3px',
                  }}
                />
              </span>
              <span
                className="font-mono text-xs"
                style={{ color: !toggleOn ? '#6b7280' : '#6b7280' }}
              >
                Off
              </span>
            </button>

            <button
              type="button"
              onClick={() => setToggleOn(true)}
              className="inline-flex items-center gap-3 transition-all focus-visible:outline-none"
            >
              <span
                className="relative h-[22px] w-10 rounded-full transition-colors duration-200"
                style={{ backgroundColor: toggleOn ? '#10b981' : '#2a2a2a' }}
              >
                <span
                  className="absolute top-[3px] h-4 w-4 rounded-full transition-transform duration-200"
                  style={{
                    backgroundColor: '#0a0a0a',
                    left: toggleOn ? 'auto' : '3px',
                    right: toggleOn ? '3px' : 'auto',
                  }}
                />
              </span>
              <span
                className="font-mono text-xs"
                style={{ color: toggleOn ? '#10b981' : '#6b7280' }}
              >
                On
              </span>
            </button>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-medium mb-2">Implementation</h3>
          <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
            <code className="text-sm">
              {`// Inline toggle implementation
<button onClick={() => setOn(!on)}>
  <span style={{ backgroundColor: on ? '#10b981' : '#2a2a2a' }}>
    <span style={{ 
      left: on ? 'auto' : '3px', 
      right: on ? '3px' : 'auto' 
    }} />
  </span>
  <span style={{ color: on ? '#10b981' : '#6b7280' }}>
    {label}
  </span>
</button>`}
            </code>
          </pre>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">CodeBlock</h2>
        <p className="text-muted-foreground mb-6">
          Server component for syntax highlighting with Shiki (theme: vesper).
        </p>

        <div className="border rounded-lg p-6 space-y-6">
          <CodeBlock
            code={`function calculateTotal(items) {
  return items.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);
}`}
            lang="javascript"
          />
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-medium mb-2">Import</h3>
          <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
            <code className="text-sm">
              {`import { CodeBlock } from '@/components/ui/code-block';`}
            </code>
          </pre>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">CodeEditor</h2>
        <p className="text-muted-foreground mb-6">
          Code editor with line numbers and syntax highlighting. Server
          Component.
        </p>

        <div className="border rounded-lg p-6 space-y-6">
          <CodeEditor
            code={`function calculateTotal(items) {
  return items.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);
}`}
            lang="javascript"
          />
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-medium mb-2">Import</h3>
          <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
            <code className="text-sm">
              {`import { CodeEditor } from '@/components/ui/code-editor';`}
            </code>
          </pre>
        </div>
      </section>
    </main>
  );
}
