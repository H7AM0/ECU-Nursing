import confetti from "canvas-confetti";

/** True when the student asked the operating system for less motion. */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * One small completion celebration. It is deliberately lighter on
 * phones, never runs for reduced-motion users, and uses a fixed canvas
 * overlay so it cannot shift the page or delay the result.
 */
export function celebrateSmall(): void {
  if (prefersReducedMotion()) return;

  const mobile = window.innerWidth < 640;
  confetti({
    particleCount: mobile ? 34 : 52,
    spread: 58,
    startVelocity: 28,
    gravity: 0.9,
    scalar: 0.82,
    ticks: 120,
    origin: { y: 0.72 },
    disableForReducedMotion: true,
  });
}
