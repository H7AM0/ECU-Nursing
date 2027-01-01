import { storage } from "./storage";

/**
 * Per-lecture answered-question tracking, persisted locally.
 * Keys: ecu_answered_<lectureId> = JSON array of answered MCQ ids.
 * Legacy keys ecu_mcq_done_<id> / ecu_mcq_score_<id> are still written
 * when a lecture's MCQ set is completed (home page reads them too).
 */

const answeredKey = (lectureId: number) => `ecu_answered_${lectureId}`;

export function getAnsweredIds(lectureId: number): string[] {
  try {
    const raw = storage.getItem(answeredKey(lectureId));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(x => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function recordAnswered(lectureId: number, questionId: string): void {
  const ids = getAnsweredIds(lectureId);
  if (!ids.includes(questionId)) {
    ids.push(questionId);
    storage.setItem(answeredKey(lectureId), JSON.stringify(ids));
  }
  window.dispatchEvent(new CustomEvent("mcq_progress_update"));
}

/** Answered count for one lecture (falls back to full if legacy done flag). */
export function lectureAnsweredCount(lectureId: number, total: number): number {
  const n = getAnsweredIds(lectureId).length;
  if (n > 0) return Math.min(n, total);
  return storage.getItem(`ecu_mcq_done_${lectureId}`) ? total : 0;
}

export function lecturePercent(lectureId: number, total: number): number {
  return total === 0 ? 0 : Math.round((lectureAnsweredCount(lectureId, total) / total) * 100);
}
