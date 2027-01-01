/** Internal navigation depth: Back returns to the previous point
 *  inside the site, never out to whatever site linked here. */
const KEY = "ecu_nav_depth";
export function navDepth(): number {
  try { return Number(sessionStorage.getItem(KEY) ?? 0) || 0; } catch { return 0; }
}
export function recordNav(back: boolean) {
  try {
    const d = back ? Math.max(0, navDepth() - 1) : navDepth() + 1;
    sessionStorage.setItem(KEY, String(d));
  } catch { /* private mode: depth stays unknown, fallback route used */ }
}
export function goBack(fallback: string, navigate: (to: string) => void) {
  if (navDepth() > 0) window.history.back();
  else navigate(fallback);
}
