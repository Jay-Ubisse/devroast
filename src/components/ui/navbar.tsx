import Link from 'next/link';

export function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 h-14 border-b border-border-primary bg-bg-page">
      <div className="flex items-center gap-2">
        <span className="text-accent-green font-mono font-bold text-xl">
          {'>'}
        </span>
        <span className="text-text-primary font-mono text-lg font-medium">
          devroast
        </span>
      </div>
      <Link
        href="#"
        className="text-text-secondary font-mono text-sm hover:text-text-primary transition-colors"
      >
        leaderboard
      </Link>
    </nav>
  );
}
