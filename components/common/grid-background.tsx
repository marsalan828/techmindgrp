import { cn } from "@/lib/utils";

/**
 * Faint blueprint grid + radial fade. Purely decorative background layer.
 * Place inside a `relative` container; it fills and sits behind content.
 */
export function GridBackground({
  className,
  fade = true,
}: {
  className?: string;
  fade?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 bg-grid",
        fade &&
          "[mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]",
        className
      )}
    />
  );
}

/** Soft radial accent glow. Position with utility classes on the caller. */
export function Glow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute -z-10 rounded-full blur-3xl glow-accent",
        className
      )}
    />
  );
}
