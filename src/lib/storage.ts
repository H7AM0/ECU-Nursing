/**
 * Safe wrapper around localStorage.
 *
 * Some environments (sandboxed iframes, strict privacy settings) throw a
 * SecurityError when localStorage is touched. Reading it unguarded during
 * the first render used to crash the whole app into a blank page, so every
 * access goes through here: failures fall back to an in-memory map, which
 * keeps the site working for the current session.
 */

const memoryFallback = new Map<string, string>();

export const storage = {
  getItem(key: string): string | null {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return memoryFallback.get(key) ?? null;
    }
  },

  setItem(key: string, value: string): void {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      memoryFallback.set(key, value);
    }
  },

  removeItem(key: string): void {
    try {
      window.localStorage.removeItem(key);
    } catch {
      memoryFallback.delete(key);
    }
  },
};
