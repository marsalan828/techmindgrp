import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-2.5", className)}
      aria-label="Tech Mind Group — home"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-[#05070d] shadow-[0_0_20px_-4px_var(--color-accent)]">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
          <rect x="7" y="7" width="10" height="10" rx="2" />
          <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-bold tracking-tight text-foreground">
          Tech Mind
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-faint">
          Group
        </span>
      </span>
    </Link>
  );
}
