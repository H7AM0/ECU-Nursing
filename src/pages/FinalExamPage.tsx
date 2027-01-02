import { useState, useCallback, useEffect, useRef } from "react";
import SubjectBreadcrumb from "../components/SubjectBreadcrumb";
import StarButton from "../components/StarButton";
import MatchingGame from "../components/MatchingGame";
import ExamProgress from "../components/ExamProgress";
import { celebrateSmall } from "../lib/motion";
import { finalExamMCQs as rawFinalExamMCQs, finalExamFills, finalExamMatching } from "../data/finalExamData";
import { shuffledAll } from "../lib/shuffleOptions";
const finalExamMCQs = shuffledAll(rawFinalExamMCQs);
import type { MCQuestion, FillQuestion, MatchQuestion } from "../data/lectureData";

function ExamMCQ({ q, idx, onAnswer }: { q: MCQuestion; idx: number; onAnswer: (correct: boolean) => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;

  function choose(oi: number) {
    if (answered) return;
    setSelected(oi);
    onAnswer(oi === q.correct);
  }

  return (
    <div className="border border-border rounded-xl p-4 bg-card">
      <div className="flex items-start justify-between gap-2 mb-3">
        <p className="font-medium text-sm">
          <span className="text-primary font-bold mr-1">Q{idx + 1}.</span>
          {q.question}
        </p>
        <StarButton item={{
          key: `exam:${q.id}`, source: "Final Exam MCQ", href: "/exam",
          question: q.question, options: q.options, correct: q.correct,
          answer: q.options[q.correct] ?? "", explanation: q.explanationAr ? `${q.explanation}\n${q.explanationAr}` : q.explanation,
        }} />
      </div>
      <div className="space-y-2">
        {q.options.map((opt, oi) => {
          let cls = "border rounded-lg px-4 py-2.5 text-sm cursor-pointer card-lift ";
          if (!answered) cls += "border-border hover:border-primary hover:bg-primary/5";
          else if (oi === q.correct) cls += "border-green-400 bg-green-50 dark:bg-green-950 dark:border-green-700 text-green-800 dark:text-green-300 font-medium";
          else if (oi === selected) cls += "border-red-400 bg-red-50 dark:bg-red-950 dark:border-red-700 text-red-800 dark:text-red-300";
          else cls += "border-border text-muted-foreground";
          return (
            <div key={oi} className={cls} onClick={() => choose(oi)}>
              <span className="font-bold mr-2">{String.fromCharCode(65 + oi)}.</span>
              {opt}
              {answered && oi === q.correct && <span className="ml-2">✅</span>}
              {answered && oi === selected && oi !== q.correct && <span className="ml-2">❌</span>}
            </div>
          );
        })}
      </div>
      {answered && (
        <div className={`mt-3 p-3 rounded-lg text-sm ${selected === q.correct ? "bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-700 text-green-800 dark:text-green-300" : "bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-700 text-red-800 dark:text-red-300"}`}>
          {selected === q.correct ? "✅ Correct! " : `❌ Correct answer: ${String.fromCharCode(65 + q.correct)}. `}
          <span className="font-medium">{q.explanation}</span>
        </div>
      )}
    </div>
  );
}

function ExamFill({ q, idx, onAnswer }: { q: FillQuestion; idx: number; onAnswer: (correct: boolean) => void }) {
  const [val, setVal] = useState("");
  const [checked, setChecked] = useState(false);
  const isCorrect = val.trim().toLowerCase() === q.answer.toLowerCase();
  const parts = q.sentence.split("________");

  function check() {
    if (checked || !val.trim()) return;
    setChecked(true);
    onAnswer(isCorrect);
  }

  return (
    <div className="border border-border rounded-xl p-4 bg-card">
      <p className="font-medium text-sm mb-2">
        <span className="text-primary font-bold mr-1">F{idx + 1}.</span>
        {parts[0]}
        <input
          disabled={checked}
          value={val}
          onChange={e => setVal(e.target.value)}
          onKeyDown={e => e.key === "Enter" && check()}
          placeholder={q.hint ? `hint: ${q.hint}…` : "your answer…"}
          className={`inline-block w-32 mx-1 px-2 py-0.5 border-b-2 text-sm bg-transparent focus:outline-none ${
            checked ? (isCorrect ? "border-green-500 text-green-700 dark:text-green-400" : "border-red-500 text-red-700 dark:text-red-400") : "border-primary text-foreground"
          }`}
        />
        {parts[1]}
      </p>
      {!checked && val.trim() && (
        <button onClick={check} className="px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs font-semibold hover:bg-primary/90 transition-colors">
          Check
        </button>
      )}
      {checked && (
        <div className={`mt-2 p-2 rounded-lg text-sm ${isCorrect ? "bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-700 text-green-800 dark:text-green-300" : "bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-700 text-red-800 dark:text-red-300"}`}>
          {isCorrect ? "✅ Correct!" : `❌ Answer: "${q.answer}"`}
        </div>
      )}
    </div>
  );
}

function ScoreBanner({ correct, total, answered }: { correct: number; total: number; answered: number }) {
  const pct = total === 0 ? 0 : Math.round((correct / total) * 100);
  const grade = pct >= 90 ? "🏆 Excellent!" : pct >= 75 ? "✅ Good!" : pct >= 60 ? "📚 Pass — keep studying" : "❌ Needs more revision";
  const color = pct >= 90 ? "bg-green-500" : pct >= 75 ? "bg-blue-500" : pct >= 60 ? "bg-amber-500" : "bg-red-500";
  return (
    <div className="sticky top-16 z-30 bg-card border-b border-border shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-2 flex items-center gap-3">
        <div className="flex-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
            <span>Score: {correct}/{total} correct</span>
            <span className="font-bold text-foreground">{pct}% {grade}</span>
          </div>
          <ExamProgress answered={answered} total={total} label="تقدمك في التدريب" fillClassName={color} />
        </div>
      </div>
    </div>
  );
}


/** Timed exam: 50 MCQ against the clock, no feedback until submission. */
function TimedExam() {
  const [durationMin, setDurationMin] = useState(60);
  const [phase, setPhase] = useState<"setup" | "running" | "done">("setup");
  const [answers, setAnswers] = useState<(number | null)[]>(Array(finalExamMCQs.length).fill(null));
  const [secondsLeft, setSecondsLeft] = useState(0);
  const submittedRef = useRef(false);
  const celebratedRef = useRef(false);

  function start() {
    setAnswers(Array(finalExamMCQs.length).fill(null));
    setSecondsLeft(durationMin * 60);
    submittedRef.current = false;
    celebratedRef.current = false;
    setPhase("running");
    window.scrollTo(0, 0);
  }

  function submit() {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setPhase("done");
    window.scrollTo(0, 0);
  }

  useEffect(() => {
    if (phase !== "running") return;
    const t = setInterval(() => setSecondsLeft(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== "done" || celebratedRef.current) return;
    celebratedRef.current = true;
    celebrateSmall();
  }, [phase]);

  useEffect(() => {
    if (phase === "running" && secondsLeft === 0) submit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, phase]);

  const answeredCount = answers.filter(a => a !== null).length;
  const correctCount = finalExamMCQs.filter((q, i) => answers[i] === q.correct).length;
  const mistakes = finalExamMCQs
    .map((q, i) => ({ q, i, chosen: answers[i] }))
    .filter(m => m.chosen !== m.q.correct);
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");
  const lowTime = secondsLeft <= 300;

  if (phase === "setup") {
    return (
      <div className="border-2 border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950 rounded-2xl p-6 text-center">
        <div className="text-4xl mb-2">⏱️</div>
        <h2 className="font-extrabold text-lg text-foreground">Timed Exam — امتحان بمؤقت</h2>
        <p className="arabic-text text-sm text-muted-foreground mt-1 max-w-md mx-auto">
          {finalExamMCQs.length} سؤال MCQ زي الامتحان الحقيقي: مفيش تصحيح فوري،
          والنتيجة وتقرير أخطائك بيظهروا بعد التسليم أو لما الوقت يخلص.
        </p>
        <div className="flex gap-2 justify-center mt-4">
          {[30, 45, 60, 90].map(m => (
            <button key={m} onClick={() => setDurationMin(m)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${durationMin === m ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground border border-border"}`}>
              {m} دقيقة
            </button>
          ))}
        </div>
        <button onClick={start}
          className="mt-5 px-8 py-3 bg-rose-600 text-white rounded-xl font-extrabold hover:bg-rose-500 transition-colors">
          🚀 ابدأ الامتحان
        </button>
      </div>
    );
  }

  if (phase === "done") {
    const pct = Math.round((correctCount / finalExamMCQs.length) * 100);
    return (
      <div>
        <div className="celebration-pop border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl p-6 text-center mb-6">
          <div className="text-5xl mb-2">{pct >= 85 ? "🏆" : pct >= 65 ? "💪" : "📚"}</div>
          <div className="text-3xl font-extrabold text-primary">{correctCount}/{finalExamMCQs.length} — {pct}%</div>
          <p className="arabic-text text-sm text-muted-foreground mt-1">
            {pct >= 85 ? "ممتاز! انت جاهز للامتحان" : pct >= 65 ? "كويس، راجع أخطائك تحت وهتبقى جاهز" : "راجع أخطائك تحت وارجع لمراجعة الدكتور"}
            {" • "}جاوبت {answeredCount} من {finalExamMCQs.length}
          </p>
          <button onClick={() => setPhase("setup")}
            className="mt-4 px-6 py-2.5 bg-primary text-primary-foreground rounded-xl font-bold text-sm hover:bg-primary/90 transition-colors">
            🔁 امتحان جديد
          </button>
        </div>

        <h2 className="font-extrabold text-lg text-foreground mb-3">
          📋 تقرير الأخطاء ({mistakes.length})
        </h2>
        {mistakes.length === 0 ? (
          <p className="arabic-text text-green-700 dark:text-green-400 font-bold">🎉 مفيش أخطاء، كل الإجابات صح!</p>
        ) : (
          <div className="space-y-4">
            {mistakes.map(({ q, i, chosen }) => (
              <div key={q.id} className="border border-red-300 dark:border-red-700 rounded-xl p-4 bg-card">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <p className="font-medium text-sm">
                    <span className="text-primary font-bold mr-1">Q{i + 1}.</span>{q.question}
                  </p>
                  <StarButton item={{
                    key: `exam:${q.id}`, source: "Final Exam MCQ", href: "/exam",
                    question: q.question, options: q.options, correct: q.correct,
                    answer: q.options[q.correct] ?? "", explanation: q.explanationAr ? `${q.explanation}\n${q.explanationAr}` : q.explanation,
                  }} />
                </div>
                <p className="text-sm text-red-600 dark:text-red-400">
                  ❌ إجابتك: {chosen === null ? "ما جاوبتش" : `${String.fromCharCode(65 + chosen)}. ${q.options[chosen]}`}
                </p>
                <p className="text-sm text-green-700 dark:text-green-400 font-semibold mt-1">
                  ✅ الصح: {String.fromCharCode(65 + q.correct)}. {q.options[q.correct]}
                </p>
                <p className="text-sm text-muted-foreground mt-2">{q.explanation}</p>
                {q.explanationAr && <p className="arabic-text text-sm mt-1.5 leading-relaxed">{q.explanationAr}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className={`sticky top-16 z-30 rounded-2xl border-2 px-4 py-3 mb-4 shadow-sm ${lowTime ? "bg-red-50 dark:bg-red-950 border-red-400" : "bg-card border-border"}`}>
        <div className="flex items-center justify-between gap-3">
          <span className={`text-2xl font-extrabold tabular-nums ${lowTime ? "text-red-600 dark:text-red-400" : "text-primary"}`}>
            ⏱️ {mm}:{ss}
          </span>
          <span className="text-sm text-muted-foreground">جاوبت {answeredCount}/{finalExamMCQs.length}</span>
          <button onClick={submit}
            className="px-5 py-2 bg-rose-600 text-white rounded-xl font-bold text-sm hover:bg-rose-500 transition-colors">
            سلّم الامتحان
          </button>
        </div>
        <ExamProgress answered={answeredCount} total={finalExamMCQs.length} label="تقدمك في الامتحان" className="mt-2" />
      </div>
      <div className="space-y-4">
        {finalExamMCQs.map((q, i) => (
          <div key={q.id} className="border border-border rounded-xl p-4 bg-card">
            <p className="font-medium text-sm mb-3">
              <span className="text-primary font-bold mr-1">Q{i + 1}.</span>{q.question}
            </p>
            <div className="space-y-2">
              {q.options.map((opt, oi) => (
                <div key={oi}
                  onClick={() => setAnswers(a => { const n = [...a]; n[i] = oi; return n; })}
                  className={`border rounded-lg px-4 py-2.5 text-sm cursor-pointer card-lift ${answers[i] === oi ? "border-primary bg-primary/10 font-semibold" : "border-border hover:border-primary hover:bg-primary/5"}`}>
                  <span className="font-bold mr-2">{String.fromCharCode(65 + oi)}.</span>{opt}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button onClick={submit}
        className="w-full mt-6 py-3.5 bg-rose-600 text-white rounded-xl font-extrabold hover:bg-rose-500 transition-colors">
        سلّم الامتحان وشوف نتيجتك ({answeredCount}/{finalExamMCQs.length})
      </button>
    </div>
  );
}

export default function FinalExamPage() {
  const [mcqScores, setMcqScores] = useState<(boolean | null)[]>(Array(finalExamMCQs.length).fill(null));
  const [fillScores, setFillScores] = useState<(boolean | null)[]>(Array(finalExamFills.length).fill(null));
  const [matchScores, setMatchScores] = useState<{ correct: number; total: number }[]>(
    finalExamMatching.map(m => ({ correct: 0, total: m.pairs.length }))
  );
  const [matchAnswered, setMatchAnswered] = useState<number[]>(finalExamMatching.map(() => 0));
  const [tab, setTab] = useState<"mcq" | "fill" | "match">("mcq");
  const [mode, setMode] = useState<"practice" | "timed">("practice");

  function answerMCQ(idx: number, correct: boolean) {
    setMcqScores(s => { const n = [...s]; n[idx] = correct; return n; });
  }
  function answerFill(idx: number, correct: boolean) {
    setFillScores(s => { const n = [...s]; n[idx] = correct; return n; });
  }
  function answerMatch(idx: number, correct: number, total: number) {
    setMatchScores(s => { const n = [...s]; n[idx] = { correct, total }; return n; });
    setMatchAnswered(s => { const n = [...s]; n[idx] = total; return n; });
  }

  const mcqCorrect = mcqScores.filter(s => s === true).length;
  const mcqAnswered = mcqScores.filter(s => s !== null).length;
  const fillCorrect = fillScores.filter(s => s === true).length;
  const fillAnswered = fillScores.filter(s => s !== null).length;
  const matchCorrect = matchScores.reduce((sum, m) => sum + m.correct, 0);
  const matchTotal = matchScores.reduce((sum, m) => sum + m.total, 0);
  const totalCorrect = mcqCorrect + fillCorrect + matchCorrect;
  const totalAnswered = mcqAnswered + fillAnswered + matchAnswered.reduce((sum, n) => sum + n, 0);
  const totalPossible = finalExamMCQs.length + finalExamFills.length + matchTotal;

  const tabs = [
    { key: "mcq" as const, arabic: "📝 أسئلة متعددة", label: `MCQ (${finalExamMCQs.length})`, sub: `${mcqCorrect}/${mcqAnswered} correct` },
    { key: "fill" as const, arabic: "✏️ اكمل الجملة", label: `Fill-in-Blank (${finalExamFills.length})`, sub: `${fillCorrect}/${fillAnswered} correct` },
    { key: "match" as const, arabic: "🔗 التوصيل", label: `Matching (${finalExamMatching.length} sets)`, sub: `${matchCorrect}/${matchTotal} correct` },
  ];

  return (
    <div className="pb-8">
      <div className="py-6">
      <SubjectBreadcrumb subjectName="Applied Nutrition" subjectHref="/applied-nutrition" current="الامتحان التدريبي" />
      <div className="text-center">
        <div className="text-4xl mb-2">📝</div>
        <h1 className="arabic-text text-3xl font-extrabold text-primary mb-1">الامتحان النهائي</h1>
        <p className="text-muted-foreground text-sm">Final Exam — Applied Nutrition</p>
        <p className="text-sm text-muted-foreground mt-2">
          {finalExamMCQs.length} MCQ • {finalExamFills.length} Fill-in-Blank • {finalExamMatching.length} Matching Sets
        </p>
        <p className="text-xs text-muted-foreground mt-1">Covers the numbered lectures and supplementary materials • Instant feedback on every answer</p>
      </div>

      <div className="flex gap-1 my-4 bg-muted p-1 rounded-xl max-w-md mx-auto">
        <button onClick={() => setMode("practice")}
          className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-colors ${mode === "practice" ? "bg-card text-primary shadow-sm" : "text-muted-foreground"}`}>
          📝 تدريب بتصحيح فوري
        </button>
        <button onClick={() => setMode("timed")}
          className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-colors ${mode === "timed" ? "bg-card text-rose-600 dark:text-rose-400 shadow-sm" : "text-muted-foreground"}`}>
          ⏱️ امتحان بمؤقت
        </button>
      </div>

      {mode === "timed" ? <div key="timed" className="tab-panel"><TimedExam /></div> : (<div key="practice" className="tab-panel">
      <ScoreBanner correct={totalCorrect} total={totalPossible} answered={totalAnswered} />

      <div className="grid grid-cols-3 gap-1 my-4 bg-muted p-1 rounded-xl" role="tablist" aria-label="أقسام الامتحان التدريبي">
        {tabs.map(t => (
          <button key={t.key}
            onClick={() => setTab(t.key)}
            className={`min-h-11 py-2.5 px-2 rounded-lg text-xs font-medium transition-colors ${
              tab === t.key ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className="arabic-text text-sm font-extrabold leading-tight">{t.arabic}</div>
            <div className="opacity-75 text-[11px] leading-tight">{t.label}</div>
            <div className="opacity-70 text-xs">{t.sub}</div>
          </button>
        ))}
      </div>

      {tab === "mcq" && (
        <div key="mcq" className="tab-panel space-y-4">
          {finalExamMCQs.map((q, i) => (
            <ExamMCQ key={q.id} q={q} idx={i} onAnswer={correct => answerMCQ(i, correct)} />
          ))}
        </div>
      )}
      {tab === "fill" && (
        <div key="fill" className="tab-panel space-y-4">
          {finalExamFills.map((q, i) => (
            <ExamFill key={q.id} q={q} idx={i} onAnswer={correct => answerFill(i, correct)} />
          ))}
        </div>
      )}
      {tab === "match" && (
        <div key="match" className="tab-panel space-y-4">
          {finalExamMatching.map((q, i) => (
            <MatchingGame key={q.id} q={q} title={`Matching Set ${i + 1} — وصّل كل مصطلح بتعريفه`} onComplete={(correct, total) => answerMatch(i, correct, total)} />
          ))}
        </div>
      )}

      </div>)}

      <div className="mt-8 text-center bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20 rounded-2xl p-6">
        <p className="font-bold text-foreground mb-1">📱 Prepared by ECU Nursing</p>
        <a href="https://t.me/ecu_nursing" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#0077b5] text-white rounded-xl font-semibold hover:bg-[#00669c] transition-colors">
          Join → t.me/ecu_nursing
        </a>
      </div>
      </div>
    </div>
  );
}
