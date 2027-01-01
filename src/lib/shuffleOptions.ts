/* Deterministic option shuffle for TRAINING questions only.
   Audit 2027-01-01: correct answer sat at B in 63–76% of training
   questions, so students could guess by pattern. Seeding by question
   id keeps the order stable across visits. Doctor-revision questions
   are NEVER shuffled — they must match the doctor's file. */
export function shuffled<T extends { id: string; options: string[]; correct: number }>(q: T): T {
  if (q.options.length < 2 || q.correct < 0) return q;
  let h = 2166136261;
  for (const c of q.id) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  const idx = q.options.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
    const j = Math.abs(h) % (i + 1);
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return { ...q, options: idx.map(i => q.options[i]), correct: idx.indexOf(q.correct) };
}
export const shuffledAll = <T extends { id: string; options: string[]; correct: number }>(qs: T[]): T[] => qs.map(shuffled);
