import { type ClassValue, clsx } from 'clsx';
import * as React from 'react';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ToggleProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}

const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  ({ className, label, pressed, onClick, ...props }, ref) => {
    const [isPressed, setIsPressed] = React.useState(pressed ?? false);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      setIsPressed(!isPressed);
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        type="button"
        className={cn(
          'inline-flex items-center gap-3 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981] disabled:pointer-events-none disabled:opacity-50',
          className,
        )}
        onClick={handleClick}
        {...props}
      >
        <span
          className={cn(
            'relative h-[22px] w-10 rounded-full transition-colors duration-200',
          )}
          style={{
            backgroundColor: isPressed ? '#10b981' : '#2a2a2a',
          }}
        >
          <span
            className={cn(
              'absolute top-[3px] h-4 w-4 rounded-full transition-transform duration-200',
            )}
            style={{
              backgroundColor: '#0a0a0a',
              left: isPressed ? 'auto' : '3px',
              right: isPressed ? '3px' : 'auto',
            }}
          />
        </span>
        {label && (
          <span
            className={cn('font-mono text-xs transition-colors duration-200')}
            style={{
              color: isPressed ? '#10b981' : '#6b7280',
            }}
          >
            {label}
          </span>
        )}
      </button>
    );
  },
);
Toggle.displayName = 'Toggle';

export type { ToggleProps };
export { cn, Toggle };
