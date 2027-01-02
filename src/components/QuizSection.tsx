import { useState, useCallback, useEffect } from "react";
import type { MCQuestion, MatchQuestion, FillQuestion } from "../data/lectureData";
import { storage } from "../lib/storage";
import StarButton from "./StarButton";
import { recordAnswered } from "../lib/progress";
import MatchingGame from "./MatchingGame";
import { shuffledAll } from "../lib/shuffleOptions";

function saveMcqProgress(lectureId: number, correct: number, total: number) {
  try {
    storage.setItem(`ecu_mcq_done_${lectureId}`, "1");
    storage.setItem(`ecu_mcq_score_${lectureId}`, `${correct}/${total}`);
    window.dispatchEvent(new CustomEvent("mcq_progress_update"));
  } catch {}
}

function MCQBlock({
  q, idx, onAnswer, lectureId,
}: {
  q: MCQuestion;
  idx: number;
  onAnswer?: (isCorrect: boolean) => void;
  lectureId?: number;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;

  function handleSelect(oi: number) {
    if (answered) return;
    setSelected(oi);
    onAnswer?.(oi === q.correct);
  }

  return (
    <div className="border border-border rounded-xl p-4 bg-card">
      <div className="flex items-start justify-between gap-2 mb-3">
        <p className="font-medium text-sm">
          <span className="text-primary font-bold mr-2">Q{idx + 1}.</span>
          {q.question}
        </p>
        <StarButton item={{
          key: lectureId ? `lec${lectureId}:${q.id}` : `quiz:${q.id}`,
          source: lectureId ? `Lecture ${lectureId} MCQ` : "Quiz",
          href: lectureId ? `/lecture/${lectureId}` : "/exam",
          question: q.question, options: q.options, correct: q.correct,
          answer: q.options[q.correct] ?? "", explanation: q.explanationAr ? `${q.explanation}\n${q.explanationAr}` : q.explanation,
        }} />
      </div>
      <div className="space-y-2">
        {q.options.map((opt, oi) => {
          let cls = "border rounded-lg px-4 py-2.5 text-sm cursor-pointer card-lift ";
          if (!answered) {
            cls += "border-border hover:border-primary hover:bg-primary/5";
          } else if (oi === q.correct) {
            cls += "border-green-400 bg-green-50 dark:bg-green-950 dark:border-green-700 text-green-800 dark:text-green-300 font-medium";
          } else if (oi === selected) {
            cls += "border-red-400 bg-red-50 dark:bg-red-950 dark:border-red-700 text-red-800 dark:text-red-300";
          } else {
            cls += "border-border text-muted-foreground";
          }
          return (
            <div key={oi} className={cls} onClick={() => handleSelect(oi)}>
              <span className="font-bold mr-2">{String.fromCharCode(65 + oi)}.</span>
              {opt}
              {answered && oi === q.correct && <span className="ml-2">✅</span>}
              {answered && oi === selected && oi !== q.correct && <span className="ml-2">❌</span>}
            </div>
          );
        })}
      </div>
      {answered && (
        <div className={`mt-3 p-3 rounded-lg text-sm ${selected === q.correct
          ? "bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-700 text-green-800 dark:text-green-300"
          : "bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-700 text-red-800 dark:text-red-300"}`}>
          {selected === q.correct ? "✅ Correct! " : `❌ Incorrect. Correct answer: ${String.fromCharCode(65 + q.correct)}. `}
          <span className="font-medium">{q.explanation}</span>
          {q.explanationAr && (
            <span className="arabic-text block mt-2 leading-relaxed font-medium">{q.explanationAr}</span>
          )}
        </div>
      )}
    </div>
  );
}

function MCQSet({ mcqs: rawMcqs, lectureId }: { mcqs: MCQuestion[]; lectureId?: number }) {
  const mcqs = shuffledAll(rawMcqs);
  const [answeredMap, setAnsweredMap] = useState<Map<string, boolean>>(new Map());
  const [completed, setCompleted] = useState(false);

  function handleAnswer(qid: string, isCorrect: boolean) {
    if (lectureId) recordAnswered(lectureId, qid);
    setAnsweredMap(prev => {
      if (prev.has(qid)) return prev;
      const next = new Map(prev);
      next.set(qid, isCorrect);
      if (lectureId && next.size >= mcqs.length && !completed) {
        setCompleted(true);
        const correctCount = Array.from(next.values()).filter(Boolean).length;
        saveMcqProgress(lectureId, correctCount, mcqs.length);
      }
      return next;
    });
  }

  const answeredCount = answeredMap.size;
  const correctCount = Array.from(answeredMap.values()).filter(Boolean).length;

  return (
    <div className="space-y-4">
      {/* Live score bar */}
      {answeredCount > 0 && (
        <div className="bg-card border border-border rounded-xl px-4 py-2.5 flex items-center justify-between text-sm">
          <div className="flex items-center gap-3">
            <span className="text-muted-foreground">Progress:</span>
            <div className="w-28 h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="progress-fill h-full w-full bg-primary rounded-full"
                style={{ transform: `scaleX(${mcqs.length ? answeredCount / mcqs.length : 0})` }}
              />
            </div>
            <span className="text-xs text-muted-foreground">{answeredCount}/{mcqs.length}</span>
          </div>
          <div className="flex items-center gap-1 font-semibold">
            <span className="text-green-700 dark:text-green-400">{correctCount} ✅</span>
            <span className="text-muted-foreground mx-1">|</span>
            <span className="text-red-700 dark:text-red-400">{answeredCount - correctCount} ❌</span>
          </div>
        </div>
      )}

      {mcqs.map((q, i) => (
        <MCQBlock key={q.id} q={q} idx={i} lectureId={lectureId} onAnswer={(ok) => handleAnswer(q.id, ok)} />
      ))}

      {completed && (
        <div className="bg-green-50 dark:bg-green-950 border border-green-300 dark:border-green-700 rounded-xl p-4 text-center">
          <div className="text-3xl mb-1">🎉</div>
          <p className="font-bold text-green-700 dark:text-green-400 text-lg">
            {correctCount}/{mcqs.length} صح!
          </p>
          <p className="text-sm text-green-600 dark:text-green-500 mt-1">
            {correctCount === mcqs.length
              ? "ممتاز! كل الإجابات صح 🏆"
              : correctCount >= mcqs.length * 0.8
              ? "أداء ممتاز! راجع الأسئلة الغلط 💪"
              : "راجع المحاضرة وحاول تاني 📖"}
          </p>
          <p className="arabic-text text-xs text-green-600/70 dark:text-green-500/70 mt-1">اتسجل تلقائياً في تقدمك</p>
        </div>
      )}
    </div>
  );
}

function FillBlock({ q, idx, onAnswer }: { q: FillQuestion; idx: number; onAnswer?: (isCorrect: boolean) => void }) {
  const [val, setVal] = useState("");
  const [checked, setChecked] = useState(false);
  const isCorrect = val.trim().toLowerCase() === q.answer.toLowerCase();
  const parts = q.sentence.split("________");

  function check() {
    if (checked || !val.trim()) return;
    setChecked(true);
    onAnswer?.(isCorrect);
  }

  return (
    <div className="border border-border rounded-xl p-4 bg-card">
      <p className="font-medium text-sm mb-3">
        <span className="text-primary font-bold mr-2">Fill {idx + 1}.</span>
        {parts[0]}
        <input
          disabled={checked}
          value={val}
          onChange={e => setVal(e.target.value)}
          placeholder={q.hint ? `hint: ${q.hint}…` : "type answer…"}
          className={`inline-block w-32 mx-1 px-2 py-0.5 border-b-2 text-sm bg-transparent focus:outline-none ${
            checked
              ? isCorrect
                ? "border-green-500 text-green-700 dark:text-green-400"
                : "border-red-500 text-red-700 dark:text-red-400"
              : "border-primary text-foreground"
          }`}
          onKeyDown={e => e.key === "Enter" && check()}
        />
        {parts[1]}
      </p>
      {!checked && val.trim() && (
        <button onClick={check}
          className="px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-semibold hover:bg-primary/90 transition-colors">
          Check
        </button>
      )}
      {checked && (
        <div className={`mt-2 p-2 rounded-lg text-sm ${isCorrect
          ? "bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-700 text-green-800 dark:text-green-300"
          : "bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-700 text-red-800 dark:text-red-300"}`}>
          {isCorrect ? "✅ Correct!" : `❌ The correct answer is: "${q.answer}"`}
        </div>
      )}
    </div>
  );
}

export default function QuizSection({
  mcqs, matching, fills, lectureId, defaultTab, onMcqComplete, onFillComplete,
}: {
  mcqs: MCQuestion[];
  matching: MatchQuestion[];
  fills: FillQuestion[];
  lectureId?: number;
  defaultTab?: "mcq" | "match" | "fill";
  onMcqComplete?: () => void;
  onFillComplete?: () => void;
}) {
  const [tab, setTab] = useState<"mcq" | "match" | "fill">(defaultTab ?? "mcq");
  const [checkedFills, setCheckedFills] = useState<Set<string>>(new Set());

  function handleFillAnswer(qid: string) {
    if (checkedFills.has(qid)) return;
    const next = new Set(checkedFills).add(qid);
    setCheckedFills(next);
    if (fills.length > 0 && next.size >= fills.length) onFillComplete?.();
  }

  useEffect(() => {
    if (defaultTab) setTab(defaultTab);
  }, [defaultTab]);

  const tabs = [
    { key: "mcq" as const, arabic: "أسئلة متعددة", label: `MCQ (${mcqs.length})`, icon: "📝", show: mcqs.length > 0 },
    { key: "match" as const, arabic: "التوصيل", label: `Matching (${matching.length})`, icon: "🔗", show: matching.length > 0 },
    { key: "fill" as const, arabic: "اكمل الجملة", label: `Fill-in-Blank (${fills.length})`, icon: "✏️", show: fills.length > 0 },
  ].filter(t => t.show);

  if (tabs.length === 0) return null;

  return (
    <div>
      {tabs.length > 1 && (
        <div className="flex gap-1 mb-4 bg-muted p-1 rounded-xl">
          {tabs.map(t => (
            <button key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex-1 min-h-11 py-2 px-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                tab === t.key ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span className="arabic-text block text-sm font-extrabold leading-tight">{t.icon} {t.arabic}</span>
              <span className="block text-[11px] opacity-75 leading-tight">{t.label}</span>
            </button>
          ))}
        </div>
      )}
      <div key={tab} className="tab-panel">
        {tab === "mcq" && mcqs.length > 0 && <MCQSet mcqs={mcqs} lectureId={lectureId} />}
        {tab === "match" && <div className="space-y-4">{matching.map(q => <MatchingGame key={q.id} q={q} title="وصّل كل مصطلح بتعريفه — Matching" />)}</div>}
        {tab === "fill" && <div className="space-y-4">{fills.map((q, i) => <FillBlock key={q.id} q={q} idx={i} onAnswer={() => handleFillAnswer(q.id)} />)}</div>}
      </div>
    </div>
  );
}
