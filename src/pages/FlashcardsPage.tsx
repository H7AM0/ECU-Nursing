import { useMemo, useState } from "react";
import SubjectBreadcrumb from "../components/SubjectBreadcrumb";
import { revisionQuestions, mustKnowNumbers } from "../data/revisionQuestions";
import { storage } from "../lib/storage";

interface Card {
  id: string;
  front: string;
  frontSub?: string;
  back: string;
  backSub?: string;
  tag: string;
}

const KNOWN_KEY = "ecu_flashcards_known";

function loadKnown(): Record<string, boolean> {
  try {
    const raw = storage.getItem(KNOWN_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function buildCards(): Card[] {
  const numbers: Card[] = mustKnowNumbers.map((n, i) => ({
    id: `num-${i}`,
    front: n.en.split("—")[0].trim(),
    frontSub: "🔢 رقم لازم يتحفظ — فاكر قيمته؟",
    back: n.en,
    backSub: n.ar,
    tag: "Must-Know Numbers",
  }));
  const memorization: Card[] = revisionQuestions
    .filter(q => q.memorization || q.starred)
    .map(q => ({
      id: `rev-${q.id}`,
      front: q.question,
      frontSub: q.starred ? "★ الدكتورة ركّزت عليه" : "بصمجة",
      back: q.answer,
      backSub: q.explanation,
      tag: q.section,
    }));
  return [...numbers, ...memorization];
}

export default function FlashcardsPage() {
  const allCards = useMemo(buildCards, []);
  const [order, setOrder] = useState<number[]>(() => allCards.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<Record<string, boolean>>(loadKnown);
  const [onlyUnknown, setOnlyUnknown] = useState(false);

  const deck = useMemo(
    () => order.map(i => allCards[i]).filter(c => !onlyUnknown || !known[c.id]),
    [order, allCards, onlyUnknown, known]
  );
  const card = deck[Math.min(pos, Math.max(deck.length - 1, 0))];
  const knownCount = allCards.filter(c => known[c.id]).length;

  function go(delta: number) {
    setFlipped(false);
    setPos(p => (deck.length === 0 ? 0 : (p + delta + deck.length) % deck.length));
  }

  function shuffle() {
    const idx = allCards.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    setOrder(idx);
    setPos(0);
    setFlipped(false);
  }

  function mark(isKnown: boolean) {
    if (!card) return;
    const next = { ...known, [card.id]: isKnown };
    setKnown(next);
    storage.setItem(KNOWN_KEY, JSON.stringify(next));
    go(1);
  }

  return (
    <div className="py-6 max-w-2xl mx-auto">
      <SubjectBreadcrumb subjectName="Applied Nutrition" subjectHref="/applied-nutrition" current="فلاش كاردز" />
      <div className="text-center mb-6">
        <div className="text-4xl mb-2">🃏</div>
        <h1 className="text-2xl font-extrabold text-primary mb-1">Flashcards</h1>
        <p className="arabic-text text-muted-foreground text-sm">
          فلاش كاردز للأرقام والبصمجة — دوس على الكارت يقلب وتشوف الإجابة
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          عارف {knownCount} من {allCards.length} كارت ✅
        </p>
        <div className="h-2 bg-muted rounded-full overflow-hidden mt-2 max-w-sm mx-auto">
          <div className="progress-fill h-full w-full bg-green-600 rounded-full"
            style={{ transform: `scaleX(${allCards.length ? knownCount / allCards.length : 0})` }} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 justify-center mb-4">
        <button onClick={shuffle}
          className="px-4 py-2 rounded-xl bg-muted text-foreground text-sm font-semibold hover:bg-border transition-colors">
          🔀 Shuffle — خلّط
        </button>
        <button onClick={() => { setOnlyUnknown(v => !v); setPos(0); setFlipped(false); }}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${onlyUnknown ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-border"}`}>
          🎯 اللي لسه مش عارفه بس
        </button>
      </div>

      {!card ? (
        <div className="text-center border border-border rounded-2xl p-8 bg-card">
          <div className="text-4xl mb-2">🏆</div>
          <p className="arabic-text font-bold text-foreground">خلصت كل الكروت اللي مش عارفها!</p>
          <p className="arabic-text text-sm text-muted-foreground mt-1">شيل فلتر «اللي لسه مش عارفه» عشان تراجع الكل من تاني</p>
        </div>
      ) : (
        <>
          <p className="text-center text-xs text-muted-foreground mb-2">
            كارت {Math.min(pos + 1, deck.length)} من {deck.length} • {card.tag}
            {known[card.id] ? " • ✅ عارفه" : ""}
          </p>
          <button
            onClick={() => setFlipped(f => !f)}
            className="flip-card block w-full text-center cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            aria-label="Flip flashcard — اضغط على الكارت"
            aria-pressed={flipped}
          >
            <span className={`flip-inner block ${flipped ? "flipped" : ""}`}>
              <span className="flip-face flashcard-face flex min-h-[260px] flex-col items-center justify-center rounded-3xl border-2 border-primary/30 bg-card p-6">
                <span className="text-lg font-extrabold text-foreground leading-relaxed">{card.front}</span>
                {card.frontSub && <span className="arabic-text block text-sm text-muted-foreground mt-3">{card.frontSub}</span>}
                <span className="arabic-text flip-hint block text-xs text-primary mt-6 font-semibold">اضغط على الكارت عشان تشوف الإجابة 👆</span>
              </span>
              <span className="flip-face flip-back flashcard-face flex min-h-[260px] flex-col items-center justify-center rounded-3xl border-2 border-green-600/40 bg-card p-6" aria-hidden={!flipped}>
                <span className="text-xl font-extrabold text-green-700 dark:text-green-400 leading-relaxed">{card.back}</span>
                {card.backSub && <span className="arabic-text block text-sm text-muted-foreground mt-3 leading-relaxed">{card.backSub}</span>}
                <span className="arabic-text block text-xs text-primary mt-6 font-semibold">اضغط على الكارت عشان ترجع للسؤال</span>
              </span>
            </span>
          </button>

          <div className="flex gap-2 mt-4">
            <button onClick={() => mark(false)}
              className="flex-1 py-3 rounded-xl bg-red-50 dark:bg-red-950 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 font-bold text-sm">
              ❌ لسه مش عارفه
            </button>
            <button onClick={() => mark(true)}
              className="flex-1 py-3 rounded-xl bg-green-50 dark:bg-green-950 border border-green-300 dark:border-green-700 text-green-700 dark:text-green-300 font-bold text-sm">
              ✅ عارفه
            </button>
          </div>
          <div className="flex gap-2 mt-2">
            <button onClick={() => go(-1)}
              className="flex-1 py-2.5 rounded-xl bg-muted text-foreground font-semibold text-sm hover:bg-border transition-colors">
              ← السابق
            </button>
            <button onClick={() => go(1)}
              className="flex-1 py-2.5 rounded-xl bg-muted text-foreground font-semibold text-sm hover:bg-border transition-colors">
              اللي بعده →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
