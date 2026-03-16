# AGENT.md - Documentação para Agentes IA

## Visão Geral do Projeto

DevRoast - Aplicação web para avaliar e "assar" código de forma humourística.

## Stack Tecnológico

- **Framework**: Next.js 16 (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS v4
- **Componentes**: shadcn/ui pattern
- **Syntax Highlighting**: Shiki (tema Vesper)
- **Gestão de Packages**: pnpm
- **Lint/Format**: Biome

## Estrutura de Pastas

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Theme e estilos globais
│   └── components/         # Página de documentação
│       └── page.tsx
└── components/
    └── ui/                # Componentes reutilizáveis
        ├── button.tsx
        ├── badge.tsx
        ├── card.tsx
        ├── textarea.tsx
        ├── toggle.tsx
        ├── code-block.tsx      # Server Component
        ├── code-editor.tsx    # Server Component
        ├── code-editor-input.tsx  # Client Component
        └── navbar.tsx
```

## Padrões de Componentes

### Exportações Nomeadas
Nunca usar `export default`.

```typescript
// Bom
export { Button };
export type { ButtonProps };

// Mau
export default Button;
```

### Props
Sempre estender props nativas do elemento HTML.

```typescript
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {}
```

### Server vs Client Components
- **Server**: Componentes async para renderização no servidor (CodeBlock, CodeEditor)
- **Client**: Componentes com estado interativo (CodeEditorInput)

## Comandos

```bash
# Desenvolvimento
pnpm dev

# Lint
pnpm lint
```

## Tema

O tema está definido em `src/app/globals.css` com cores dark baseadas no design do Pencil.

## Design System

Ver `src/components/ui/AGENTS.md` para documentação completa dos componentes.
