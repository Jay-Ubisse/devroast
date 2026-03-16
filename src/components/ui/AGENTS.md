# Padrão de Componentes UI

## Visão Geral

Este projeto segue um padrão de biblioteca de componentes inspirado no shadcn/ui, construído sobre Tailwind CSS v4 e Radix UI.

## Princípios Fundamentais

### 1. Exportações Nomeadas
Nunca usar export default. Todos os componentes devem ser exportados por nome.

```typescript
// Bom
export { Button };
export { buttonVariants };
export type { ButtonProps };

// Mau
export default Button;
```

### 2. Localização dos Componentes
Todos os componentes reutilizáveis devem estar em `src/components/ui/`.

```
src/components/ui/
├── button.tsx
├── badge.tsx
├── card.tsx
├── textarea.tsx
└── ...
```

### 3. Padrão de Variantes
Usar `class-variance-authority` (cva) para definir variantes de componentes.

```typescript
import { cva, type VariantProps } from 'class-variance-authority';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:opacity-90',
        destructive: 'bg-destructive text-destructive-foreground hover:opacity-90',
        outline: 'border border-border bg-transparent hover:bg-secondary hover:text-secondary-foreground',
        secondary: 'bg-secondary text-secondary-foreground hover:opacity-80',
        ghost: 'hover:bg-secondary hover:text-secondary-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-6 py-2.5',
        sm: 'h-9 rounded-md px-3',
        lg: 'h-11 rounded-lg px-8',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);
```

### 4. Extensão de Props
Sempre estender as props nativas do elemento HTML usando tipos de interseção.

```typescript
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}
```

### 5. Radix UI
Usar Radix UI para componentes que requerem accessibility e comportamento complexo.

```typescript
import { Slot } from '@radix-ui/react-slot';

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return <Comp className={cn(buttonVariants({ className }))} ref={ref} {...props} />;
  }
);
```

### 6. Função Utility
Usar `cn()` utility para mesclar classes Tailwind (de `clsx` + `tailwind-merge`).

```typescript
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### 7. Forward Ref
Usar `React.forwardRef` para encaminhamento correto de refs.

```typescript
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
```

## Tema do Projeto

O tema é definido em `src/app/globals.css` baseado no Component Library do Pencil.

### Cores Principais

| Variável | Valor | Uso |
|----------|-------|-----|
| `--primary` | #10b981 | Cor principal da marca (verde) |
| `--primary-foreground` | #0a0a0a | Texto sobre cor primária |
| `--background` | #0a0a0a | Fundo da página |
| `--foreground` | #fafafa | Texto principal |
| `--card` | #111111 | Fundo de cartões |
| `--card-foreground` | #fafafa | Texto em cartões |
| `--secondary` | #2a2a2a | Fundo secundário |
| `--secondary-foreground` | #fafafa | Texto secundário |
| `--muted` | #2a2a2a | Fundo muted |
| `--muted-foreground` | #6b7280 | Texto muted |
| `--accent` | #10b981 | Cor de destaque |
| `--accent-foreground` | #0a0a0a | Texte sobre accent |
| `--destructive` | #ef4444 | Ações destruivas |
| `--destructive-foreground` | #ffffff | Texto sobre destructive |
| `--border` | #2a2a2a | Bordas |
| `--input` | #2a2a2a | Inputs |
| `--ring` | #10b981 | Anel de focus |

### Cores de Feedback

| Variável | Valor | Uso |
|----------|-------|-----|
| `--success` | #0a1a0f | Fundo success (verde escuro) |
| `--success-foreground` | #10b981 | Texto success |
| `--warning` | #1a1a0a | Fundo warning (âmbar escuro) |
| `--warning-foreground` | #f59e0b | Texto warning |
| `--error` | #1a0a0a | Fundo error (vermelho escuro) |
| `--error-foreground` | #ef4444 | Texto error |
| `--info` | #0a0a1a | Fundo info (azul escuro) |
| `--info-foreground` | #60a5fa | Texto info |

### Cores de Accent

| Variável | Valor |
|----------|-------|
| `--amber-accent` | #f59e0b |
| `--blue-accent` | #3b82f6 |
| `--green-accent` | #10b981 |
| `--orange-accent` | #f97316 |
| `--red-accent` | #ef4444 |
| `--cyan-accent` | #06b6d4 |

### Cores de Background

| Variável | Valor |
|----------|-------|
| `--bg-page` | #0a0a0a |
| `--bg-surface` | #0f0f0f |
| `--bg-elevated` | #111111 |
| `--bg-input` | #111111 |

### Cores de Texto

| Variável | Valor |
|----------|-------|
| `--text-primary` | #fafafa |
| `--text-secondary` | #6b7280 |
| `--text-tertiary` | #4b5563 |

### Cores de Diff

| Variável | Valor |
|----------|-------|
| `--diff-added` | #0a1a0f |
| `--diff-removed` | #1a0a0a |
| `--diff-context` | #111111 |

### Tipografia

- **Fonte Monospace**: JetBrains Mono (para código, texto técnico)
- **Fonte Padrão**: Sistema (system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto)

Para usar fonte monospace: `<code className="font-mono">...</code>`

### Border Radius

| Variável | Valor |
|----------|-------|
| `--radius-sm` | 0.25rem |
| `--radius-md` | 0.5rem |
| `--radius-lg` | 0.75rem |
| `--radius-xl` | 1rem |
| `--radius-full` | 9999px |

### Espaçamento

| Variável | Valor |
|----------|-------|
| `--spacing-xs` | 4px |
| `--spacing-sm` | 8px |
| `--spacing-md` | 16px |
| `--spacing-lg` | 24px |
| `--spacing-xl` | 40px |

## Componentes Disponíveis

### Button
Botão com variantes e tamanhos. Suporta `asChild` para composição com Radix UI.

```typescript
import { Button } from '@/components/ui/button';

<Button variant="default" size="default">Click me</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
```

### Badge
Badge de status com variantes.

```typescript
import { Badge } from '@/components/ui/badge';

<Badge variant="default">Default</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="outline">Outline</Badge>
```

### Card
Componente de cartão com header, title, description, content e footer.

```typescript
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
  <CardFooter>Footer</CardFooter>
</Card>
```

### Textarea
Input de texto multi-linha para código.

```typescript
import { Textarea } from '@/components/ui/textarea';

<Textarea placeholder="Paste your code here..." />
```

### Toggle
Componente de toggle com estado. Usa implementação inline simples com useState.

```typescript
// Toggle inline implementation
const [on, setOn] = useState(false);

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
</button>
```

### CodeBlock
Componente de bloco de código com syntax highlighting usando Shiki. Tema: Vesper. Server Component - o código é renderizado no servidor.

```typescript
import { CodeBlock } from '@/components/ui/code-block';

<CodeBlock code="const hello = 'world';" lang="javascript" />
```

### CodeEditor
Editor de código completo com linha de números e syntax highlighting. Server Component com header estilo janela.

```typescript
import { CodeEditor } from '@/components/ui/code-editor';

<CodeEditor 
  code="function hello() { return 'world'; }" 
  lang="javascript"
  showLineNumbers={true}
/>
```

## Server Components vs Client Components

### Server Components
Componentes que renderizam no servidor. Não têm interatividade nem estado.

```typescript
// Server Component (async)
import { CodeBlock } from '@/components/ui/code-block';

export async function MyComponent() {
  return <CodeBlock code="..." />;
}
```

### Client Components
Componentes com interatividade. Usar 'use client' quando necessário.

```typescript
// Client Component
'use client';

import { Toggle } from '@/components/ui/toggle';

export function MyToggle() {
  return <Toggle>Click me</Toggle>;
}
```

## Criar Novos Componentes

1. Criar ficheiro em `src/components/ui/nome-do-componente.tsx`
2. Definir variantes usando `cva`
3. Definir interface de props estendendo props nativas do elemento
4. Implementar componente com `forwardRef`
5. Exportar componente, variantes e tipo de props
6. Adicionar à página de documentação de componentes
