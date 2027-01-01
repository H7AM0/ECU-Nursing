import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import confetti from "canvas-confetti";
import type { MatchQuestion } from "../data/lectureData";

/*
 * Dot-to-dot matching game (لعبة التوصيل): every term card has a dot
 * on its right edge, every definition card a dot on its left edge.
 * Tap a term, then tap its definition — an animated SVG line draws
 * itself between the two dots. Correct lines stay green and the pair
 * locks; wrong lines flash red, shake, and disappear.
 *
 * Mobile-first: two columns with a wide middle gutter for the lines,
 * big tap targets, no horizontal overflow at 375px. Line endpoints
 * are measured from the real buttons and recomputed on resize
 * (ResizeObserver), so lines always land exactly on the dots.
 * Score = pairs matched on the first try.
 */

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

type Pt = { x: number; y: number };

function curve(a: Pt, b: Pt): string {
  const dx = Math.max(24, Math.abs(b.x - a.x) / 2);
  return `M ${a.x} ${a.y} C ${a.x + dx} ${a.y}, ${b.x - dx} ${b.y}, ${b.x} ${b.y}`;
}

export default function MatchingGame({ q, title, onComplete }: {
  q: MatchQuestion;
  title: string;
  /** Called once, when every pair is matched. Score = first-try pairs. */
  onComplete?: (score: number, total: number) => void;
}) {
  const [round, setRound] = useState(0);
  const rights = useMemo(
    () => shuffle(q.pairs.map((p, i) => ({ text: p.right, image: p.rightImage, pair: i }))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q, round],
  );
  const [selected, setSelected] = useState<number | null>(null);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [wrong, setWrong] = useState<{ from: number; to: number; key: number } | null>(null);
  const [mistakes, setMistakes] = useState<Set<number>>(new Set());
  const reportedRef = useRef(false);
  const wrongTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const total = q.pairs.length;
  const done = matched.size === total;
  const score = total - mistakes.size;

  /* ---- dot positions, measured from the real buttons ---- */
  const boardRef = useRef<HTMLDivElement>(null);
  const leftRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rightRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const [board, setBoard] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [leftPts, setLeftPts] = useState<Pt[]>([]);
  const [rightPts, setRightPts] = useState<Map<number, Pt>>(new Map());

  const measure = useCallback(() => {
    const el = boardRef.current;
    if (!el) return;
    const base = el.getBoundingClientRect();
    setBoard({ w: base.width, h: base.height });
    setLeftPts(leftRefs.current.map(btn => {
      if (!btn) return { x: 0, y: 0 };
      const r = btn.getBoundingClientRect();
      return { x: r.right - base.left, y: r.top + r.height / 2 - base.top };
    }));
    const rp = new Map<number, Pt>();
    rightRefs.current.forEach((btn, pair) => {
      const r = btn.getBoundingClientRect();
      rp.set(pair, { x: r.left - base.left, y: r.top + r.height / 2 - base.top });
    });
    setRightPts(rp);
  }, []);

  useLayoutEffect(() => {
    measure();
    const el = boardRef.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    // Fonts can shift card heights after first paint — re-measure then.
    document.fonts?.ready.then(measure).catch(() => {});
    const t = setTimeout(measure, 350);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, [measure, rights, matched, selected]);

  function restart() {
    setSelected(null);
    setMatched(new Set());
    setWrong(null);
    setMistakes(new Set());
    setRound(r => r + 1);
  }

  function tapRight(pair: number) {
    if (selected === null || matched.has(pair)) return;
    if (pair === selected) {
      const next = new Set(matched).add(pair);
      setMatched(next);
      setSelected(null);
      setWrong(null);
      if (next.size === total) {
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          confetti({ particleCount: 70, spread: 65, origin: { y: 0.7 }, scalar: 0.85 });
        }
        if (!reportedRef.current) {
          reportedRef.current = true;
          onComplete?.(score, total);
        }
      }
    } else {
      setMistakes(m => new Set(m).add(selected));
      setWrong({ from: selected, to: pair, key: Date.now() });
      if (wrongTimer.current) clearTimeout(wrongTimer.current);
      wrongTimer.current = setTimeout(() => setWrong(null), 650);
    }
  }

  const btnBase =
    "relative overflow-visible w-full min-h-[48px] text-left text-[13px] leading-snug sm:text-sm rounded-xl border px-2.5 py-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-primary";
  const dotBase =
    "pointer-events-none absolute top-1/2 z-30 block h-4 w-4 -translate-y-1/2 rounded-full border-[3px] shadow-[0_0_0_3px_rgba(255,255,255,0.9),0_2px_8px_rgba(0,0,0,0.45)] transition-colors";

  function dotClass(state: "idle" | "selected" | "matched" | "wrong") {
    switch (state) {
      case "matched": return "border-green-500 bg-green-500";
      case "selected": return "match-dot-pulse border-primary bg-primary";
      case "wrong": return "border-red-500 bg-red-500";
      default: return "border-sky-400 bg-white";
    }
  }

  return (
    <div className="border border-border rounded-xl p-3 sm:p-4 bg-card overflow-visible">
      <div className="flex items-start justify-between gap-2 mb-1">
        <p className="font-semibold text-sm text-primary">🔗 {title}</p>
        <button onClick={restart}
          className="flex-shrink-0 text-xs font-bold px-2.5 py-1.5 rounded-lg bg-muted text-foreground hover:bg-border transition-colors"
          aria-label="إعادة اللعبة وخلط التعريفات">
          🔀 العب تاني
        </button>
      </div>
      <p className="arabic-text text-xs text-muted-foreground mb-3">
        {q.instructionAr ?? "اضغط على المصطلح وبعدين وصّله بتعريفه 👆"}
      </p>

      <div className="flex items-center gap-2 mb-4" aria-live="polite">
        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
          <div className="progress-fill h-full w-full bg-green-500 rounded-full"
            style={{ transform: `scaleX(${total === 0 ? 0 : matched.size / total})` }} />
        </div>
        <span className="text-xs font-bold text-foreground">{matched.size}/{total}</span>
      </div>

      {/* Board: two columns + SVG lines in the middle gutter */}
      <div ref={boardRef} className="relative">
        {board.w > 0 && (
          <svg className="pointer-events-none absolute inset-0 z-20 overflow-visible" style={{ overflow: "visible" }}
            width={board.w} height={board.h}
            viewBox={`0 0 ${board.w} ${board.h}`}
            aria-hidden="true">
            {[...matched].map(pair => {
              const a = leftPts[pair];
              const b = rightPts.get(pair);
              if (!a || !b) return null;
              return (
                <path key={`ok-${pair}`} d={curve(a, b)} fill="none"
                  stroke="#22c55e" strokeWidth={3.5} style={{ filter: "drop-shadow(0 0 4px rgba(34,197,94,0.8))" }} strokeLinecap="round"
                  pathLength={100} className="match-line-draw" />
              );
            })}
            {wrong && leftPts[wrong.from] && rightPts.get(wrong.to) && (
              <path key={`bad-${wrong.key}`}
                d={curve(leftPts[wrong.from], rightPts.get(wrong.to)!)}
                fill="none" stroke="#ef4444" strokeWidth={3.5}
                strokeLinecap="round" strokeDasharray="5 4"
                className="match-line-wrong" />
            )}
            {[...matched].flatMap(pair => {
              const a = leftPts[pair]; const b = rightPts.get(pair);
              if (!a || !b) return [];
              return [
                <circle key={`da-${pair}`} cx={a.x} cy={a.y} r={8} fill="#22c55e" stroke="#ffffff" strokeWidth={3} />,
                <circle key={`db-${pair}`} cx={b.x} cy={b.y} r={8} fill="#22c55e" stroke="#ffffff" strokeWidth={3} />,
              ];
            })}
          </svg>
        )}

        <div className="grid grid-cols-2 gap-12 sm:gap-24" style={{ columnGap: "clamp(3rem, 8vw, 6rem)" }}>
          <div className="space-y-2" role="group" aria-label="المصطلحات">
            {q.pairs.map((pair, i) => {
              const isMatched = matched.has(i);
              const isSelected = selected === i;
              const isWrongFrom = wrong?.from === i;
              return (
                <button key={i} type="button" disabled={isMatched}
                  ref={el => { leftRefs.current[i] = el; }}
                  aria-pressed={isSelected}
                  onClick={() => setSelected(isSelected ? null : i)}
                  className={`${btnBase} pr-5 font-semibold ${
                    isMatched
                      ? "border-green-400 bg-green-50 dark:bg-green-950 dark:border-green-700 text-green-800 dark:text-green-300 opacity-80"
                      : isSelected
                        ? "border-primary bg-primary/10 text-foreground ring-2 ring-primary/40"
                        : "border-border text-foreground hover:border-primary"
                  }`}>
                  {pair.leftImage && (
                    <img src={pair.leftImage} alt={pair.left} loading="lazy" onLoad={measure}
                      className="mb-1.5 h-20 w-full rounded-lg bg-white object-contain" />
                  )}
                  {pair.left} {isMatched && <span aria-label="صح">✅</span>}
                  <span aria-hidden="true" style={{ width: 16, height: 16, right: -9 }}
                    className={`${dotBase} -right-[9px] ${dotClass(
                      isMatched ? "matched" : isWrongFrom ? "wrong" : isSelected ? "selected" : "idle")}`} />
                </button>
              );
            })}
          </div>
          <div className="space-y-2" role="group" aria-label="التعريفات">
            {rights.map(r => {
              const isMatched = matched.has(r.pair);
              const isWrong = wrong?.to === r.pair;
              return (
                <button key={r.pair} type="button" disabled={isMatched || selected === null}
                  ref={el => {
                    if (el) rightRefs.current.set(r.pair, el);
                    else rightRefs.current.delete(r.pair);
                  }}
                  onClick={() => tapRight(r.pair)}
                  className={`${btnBase} pl-5 ${
                    isMatched
                      ? "border-green-400 bg-green-50 dark:bg-green-950 dark:border-green-700 text-green-800 dark:text-green-300 opacity-80"
                      : isWrong
                        ? "match-shake border-red-400 bg-red-50 dark:bg-red-950 dark:border-red-700 text-red-800 dark:text-red-300"
                        : "border-border text-foreground hover:border-primary disabled:opacity-70"
                  }`}>
                  <span aria-hidden="true" style={{ width: 16, height: 16, left: -9 }}
                    className={`${dotBase} -left-[9px] ${dotClass(
                      isMatched ? "matched" : isWrong ? "wrong" : "idle")}`} />
                  {r.image && (
                    <img src={r.image} alt={r.text} loading="lazy" onLoad={measure}
                      className="mb-1.5 h-20 w-full rounded-lg bg-white object-contain" />
                  )}
                  {r.text} {isMatched && <span aria-label="صح">✅</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {done && (
        <p className="arabic-text mt-4 text-center font-bold text-green-700 dark:text-green-400" aria-live="polite">
          🎉 خلصتها! نتيجتك {score}/{total} من أول محاولة
          {score === total ? " — كاملة، ما شاء الله 🏆" : " — العب تاني وحسّنها 💪"}
        </p>
      )}
    </div>
  );
}
