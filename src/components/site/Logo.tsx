import { Link } from "@tanstack/react-router";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="LoopOwl home">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blush text-blush-foreground">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true" fill="none">
          <path
            d="M16 4c-5.5 0-9.5 3.8-9.5 9.4 0 6.6 4.2 12.6 9.5 14.6 5.3-2 9.5-8 9.5-14.6C25.5 7.8 21.5 4 16 4Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="13" r="2.6" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="20" cy="13" r="2.6" stroke="currentColor" strokeWidth="1.6" />
          <path d="M16 15.5 14.6 18h2.8L16 15.5Z" fill="currentColor" />
          <path d="M8 7.5 10.8 10M24 7.5 21.2 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </span>
      {!compact && (
        <span className="font-display text-xl leading-none tracking-tight">
          Loop<span className="text-primary">Owl</span>
        </span>
      )}
    </Link>
  );
}
