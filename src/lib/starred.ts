import { storage } from "./storage";

/**
 * Starred ("hard question") bookmarks. A full snapshot of the question is
 * stored so the review page works without loading every lecture's data.
 */

export interface StarredQuestion {
  /** Unique key, e.g. "lec3:q5" or "rev:a1-q7". */
  key: string;
  source: string;
  href: string;
  question: string;
  options: string[];
  correct: number;
  answer: string;
  explanation: string;
}

const KEY = "ecu_starred_questions";

export function getStarred(): StarredQuestion[] {
  try {
    const raw = storage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isStarred(key: string): boolean {
  return getStarred().some(q => q.key === key);
}

/** Toggle a star; returns the new starred state. */
export function toggleStarred(q: StarredQuestion): boolean {
  const list = getStarred();
  const exists = list.some(x => x.key === q.key);
  const next = exists ? list.filter(x => x.key !== q.key) : [...list, q];
  storage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent("starred_update"));
  return !exists;
}

export function removeStarred(key: string): void {
  storage.setItem(KEY, JSON.stringify(getStarred().filter(q => q.key !== key)));
  window.dispatchEvent(new CustomEvent("starred_update"));
}
