import { useEffect, useMemo, useRef, useState } from "react";
import ExamProgress from "./ExamProgress";
import { healthAssessmentDoctorRevision } from "../data/healthAssessmentDoctorRevision";
import { healthAssessmentExamForms, healthAssessmentVerifiedQuestionIds } from "../data/healthAssessmentExamForms";
import { celebrateSmall } from "../lib/motion";

const STORAGE_KEY = "ecu_health_assessment_exam_attempts_completed";

const questionsById = new Map(
  healthAssessmentDoctorRevision
    .flatMap(section => section.questions)
    .filter(q => q.kind === "MCQ")
    .map(q => [q.id, q]),
);
const trainingQuestions = healthAssessmentVerifiedQuestionIds.map(id => questionsById.get(id)!).filter(Boolean);

function completedAttempts() {
  try {
    const value = Number(localStorage.getItem(STORAGE_KEY));
    return Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
  } catch {
    return 0;
  }
}

function SourceBadges({ id, source, answerGiven, showAnswerState = false }: {
  id: string; source: string; answerGiven: boolean; showAnswerState?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-2">
      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">{id}</span>
      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{source}</span>
      {showAnswerState && (
        <span className={`arabic-text text-xs font-bold px-2 py-0.5 rounded-full ${answerGiven ? "bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300" : "bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300"}`}>
          {answerGiven ? "الإجابة من ملف بنك الأسئلة" : "الإجابة والشرح متتحققين من ملف المحاضرة"}
        </span>
      )}
    </div>
  );
}

function Training() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const q = trainingQuestions[index];
  if (!q) return null;
  const answered = selected !== null;
  const isCorrect = selected === q.correct;

  return (
    <div className="mt-5">
      <div className="bg-card border border-border rounded-2xl px-5 py-5">
        <p className="arabic-text text-sm font-bold text-muted-foreground">تدريب من غير وقت · سؤال {index + 1} من {trainingQuestions.length}</p>
        <div className="mt-3"><SourceBadges id={q.id} source={q.source} answerGiven={q.answerGiven} showAnswerState={answered} /></div>
        <p className="font-bold text-lg">{q.question}</p>
        <div className="grid gap-2 mt-4">
          {q.options.map((op, oi) => {
            const cls = answered
              ? oi === q.correct ? "border-green-500 bg-green-50 dark:bg-green-950" : oi === selected ? "border-red-500 bg-red-50 dark:bg-red-950" : "border-border"
              : "border-border hover:border-primary";
            return (
              <button key={oi} disabled={answered} onClick={() => setSelected(oi)}
                className={`text-left border rounded-xl px-4 py-3 transition-colors ${cls}`}>{op}</button>
            );
          })}
        </div>
        {answered && (
          <div className={`mt-4 rounded-xl border px-4 py-3 text-sm ${isCorrect ? "border-green-300 bg-green-50 dark:bg-green-950" : "border-red-300 bg-red-50 dark:bg-red-950"}`}>
            <p className="arabic-text font-extrabold">{isCorrect ? "✅ إجابتك صح" : "❌ إجابتك غلط"}</p>
            {!isCorrect && <p className="arabic-text mt-1">اختيارك: <span dir="ltr">{q.options[selected]}</span></p>}
            <p className="arabic-text mt-1">الإجابة الصحيحة: <span dir="ltr" className="font-bold">{q.options[q.correct]}</span></p>
            <p className="mt-2">{q.explanation}</p>
            {q.explanationAr && <p className="arabic-text text-muted-foreground mt-1 leading-relaxed">{q.explanationAr}</p>}
          </div>
        )}
        <button
          disabled={!answered}
          onClick={() => { setIndex(i => (i + 1) % trainingQuestions.length); setSelected(null); }}
          className="arabic-text w-full mt-4 py-3 rounded-xl font-bold bg-primary text-primary-foreground disabled:opacity-40"
        >
          السؤال اللي بعده
        </button>
      </div>
    </div>
  );
}

export default function HealthAssessmentTimedExam() {
  const [mode, setMode] = useState<"choose" | "training" | "exam">("choose");
  const [attempt, setAttempt] = useState(() => completedAttempts() + 1);
  const [durationInput, setDurationInput] = useState("");
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [left, setLeft] = useState(0);
  const timer = useRef<number | null>(null);
  const celebratedRef = useRef(false);
  const recordedAttemptRef = useRef<number | null>(null);

  const formIndex = (attempt - 1) % healthAssessmentExamForms.length;
  const questions = useMemo(
    () => healthAssessmentExamForms[formIndex].map(id => questionsById.get(id)!).filter(Boolean),
    [formIndex],
  );
  const score = questions.filter(q => answers[q.id] === q.correct).length;
  const duration = Number(durationInput);
  const durationValid = Number.isInteger(duration) && duration > 0 && duration <= 600;

  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); }, []);

  function finish() {
    if (timer.current) window.clearInterval(timer.current);
    setSubmitted(true);
    if (recordedAttemptRef.current !== attempt) {
      recordedAttemptRef.current = attempt;
      try { localStorage.setItem(STORAGE_KEY, String(attempt)); } catch { /* storage unavailable */ }
    }
  }

  function start() {
    if (!durationValid) return;
    celebratedRef.current = false;
    recordedAttemptRef.current = null;
    setStarted(true);
    setSubmitted(false);
    setAnswers({});
    setLeft(duration * 60);
    if (timer.current) window.clearInterval(timer.current);
    timer.current = window.setInterval(() => setLeft(seconds => {
      if (seconds <= 1) {
        if (timer.current) window.clearInterval(timer.current);
        finish();
        return 0;
      }
      return seconds - 1;
    }), 1000);
  }

  function nextAttempt() {
    setAttempt(value => value + 1);
    setDurationInput("");
    setStarted(false);
    setSubmitted(false);
    setAnswers({});
    setLeft(0);
  }

  useEffect(() => {
    if (!submitted || celebratedRef.current) return;
    celebratedRef.current = true;
    celebrateSmall();
  }, [submitted]);

  return (
    <div className="mt-5">
      <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="اختيار التدريب أو الامتحان">
        <button onClick={() => setMode("training")} role="tab" aria-selected={mode === "training"}
          className={`arabic-text min-h-12 px-3 py-3 rounded-xl font-extrabold ${mode === "training" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
          📝 تدريب من غير وقت
        </button>
        <button onClick={() => setMode("exam")} role="tab" aria-selected={mode === "exam"}
          className={`arabic-text min-h-12 px-3 py-3 rounded-xl font-extrabold ${mode === "exam" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
          ⏱️ امتحان بوقت
        </button>
      </div>

      {mode === "choose" && (
        <div className="bg-card border border-border rounded-2xl px-5 py-6 text-center mt-4">
          <p className="arabic-text font-bold text-lg">اختار طريقة المذاكرة</p>
          <p className="arabic-text text-muted-foreground mt-2 leading-relaxed">
            التدريب سؤال واحد في كل مرة وتصحيح فوري. الامتحان 40 سؤال بوقت تختاره بنفسك، والتصحيح بعد التسليم بس.
          </p>
          <p className="arabic-text text-sm text-muted-foreground mt-2 leading-relaxed">
            الأسئلة المتحققة من المصدر: 125 سؤال MCQ. غير المتحقق منها مستبعد من التدريب والامتحان.
          </p>
        </div>
      )}

      {mode === "training" && <Training />}

      {mode === "exam" && !started && (
        <div className="bg-card border border-border rounded-2xl px-5 py-6 text-center mt-4">
          <p className="arabic-text font-bold text-lg">⏱️ الامتحان النهائي المؤقّت — Health Assessment</p>
          <p className="arabic-text text-muted-foreground mt-2 leading-relaxed">
            المحاولة {attempt} · نموذج {formIndex + 1} من 3 · 40 سؤال مختلف.
          </p>
          <p className="arabic-text text-sm text-muted-foreground mt-2 leading-relaxed">
            المحاولة الأولى والتانية والتالتة كل واحدة بنموذج مختلف تمامًا من غير تداخل، وبعد النموذج التالت الدورة بترجع للنموذج الأول.
            أثناء الامتحان مفيش تصحيح أو إجابات؛ النتيجة والشرح بعد التسليم.
          </p>
          <label className="arabic-text block font-bold mt-5" htmlFor="health-exam-minutes">اختار أو اكتب عدد الدقايق</label>
          <div className="flex flex-wrap justify-center gap-2 mt-3">
            {[20, 30, 40, 60].map(minutes => (
              <button key={minutes} onClick={() => setDurationInput(String(minutes))}
                className={`arabic-text px-4 py-2 rounded-xl font-bold border ${durationInput === String(minutes) ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border"}`}>
                {minutes} دقيقة{minutes === 30 ? " (اقتراح)" : ""}
              </button>
            ))}
          </div>
          <input
            id="health-exam-minutes"
            type="number"
            min="1"
            max="600"
            inputMode="numeric"
            value={durationInput}
            onChange={e => setDurationInput(e.target.value)}
            placeholder="عدد الدقايق"
            className="mt-3 w-40 rounded-xl border border-border bg-background px-4 py-2.5 text-center font-bold"
          />
          <p className="arabic-text text-xs text-muted-foreground mt-2">مفيش مدة محددة تلقائيًا؛ الـ30 دقيقة اقتراح غير محدد لحد ما تختارها أو تكتب مدة تانية.</p>
          <button disabled={!durationValid} onClick={start}
            className="arabic-text mt-4 px-6 py-2.5 rounded-xl font-bold bg-primary text-primary-foreground disabled:opacity-40">
            ابدأ المحاولة {attempt} — نموذج {formIndex + 1}
          </button>
        </div>
      )}

      {mode === "exam" && started && (
        <div className="mt-4">
          <div className={`sticky top-2 z-10 rounded-xl px-4 py-2.5 shadow-sm ${left < 300 ? "bg-red-600 text-white" : "bg-muted"}`}>
            <p className="arabic-text text-center font-extrabold">
              المحاولة {attempt} · نموذج {formIndex + 1} · ⏱️ {String(Math.floor(left / 60)).padStart(2, "0")}:{String(left % 60).padStart(2, "0")}
            </p>
            <ExamProgress answered={Object.keys(answers).length} total={questions.length} label="جاوبت" className="mt-1.5" />
          </div>

          {submitted && (
            <>
              <p className="celebration-pop arabic-text text-center font-extrabold text-xl mt-4">
                نتيجتك في نموذج {formIndex + 1}: {score} / {questions.length}
              </p>
              <div className="bg-card border border-border rounded-2xl px-4 py-4 mt-4">
                <p className="arabic-text font-extrabold">مراجعة كاملة لكل الـ40 سؤال</p>
                <p className="arabic-text text-sm text-muted-foreground mt-1">الشرح من المصدر موجود تحت كل سؤال في المراجعة التفصيلية اللي بعد الجدول.</p>
                <div className="mt-3 divide-y divide-border">
                  {questions.map((q, qi) => (
                    <div key={q.id} className="py-2 text-sm">
                      <p className="font-bold">{qi + 1}. {q.id} · {answers[q.id] === undefined ? "غير مجابة" : answers[q.id] === q.correct ? "✅ صح" : "❌ غلط"}</p>
                      <p className="arabic-text text-muted-foreground">اختيارك: <span dir="ltr">{answers[q.id] === undefined ? "غير مجابة" : q.options[answers[q.id]]}</span></p>
                      <p className="arabic-text text-muted-foreground">الإجابة الصحيحة: <span dir="ltr">{q.options[q.correct]}</span></p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="space-y-4 mt-4">
            {questions.map((q, qi) => (
              <div key={q.id} className="bg-card border border-border rounded-2xl px-5 py-4">
                <SourceBadges id={q.id} source={q.source} answerGiven={q.answerGiven} showAnswerState={submitted} />
                <p className="font-bold">{qi + 1}. {q.question}</p>
                <div className="grid gap-2 mt-3">
                  {q.options.map((op, oi) => {
                    const chosen = answers[q.id] === oi;
                    const cls = submitted
                      ? oi === q.correct ? "border-green-500 bg-green-50 dark:bg-green-950" : chosen ? "border-red-500 bg-red-50 dark:bg-red-950" : "border-border"
                      : chosen ? "border-primary bg-primary/10" : "border-border hover:border-primary";
                    return (
                      <button key={oi} disabled={submitted} onClick={() => setAnswers(a => ({ ...a, [q.id]: oi }))}
                        className={`text-left border rounded-xl px-4 py-2.5 transition-colors ${cls}`}>{op}</button>
                    );
                  })}
                </div>
                {submitted && (
                  <div className="mt-3 text-sm">
                    <p className="arabic-text">
                      {answers[q.id] === undefined ? "غير مجابة" : answers[q.id] === q.correct ? "✅ إجابتك صح" : "❌ إجابتك غلط"}
                      {" · "}اختيارك: <span dir="ltr">{answers[q.id] === undefined ? "غير مجابة" : q.options[answers[q.id]]}</span>
                    </p>
                    <p className="arabic-text mt-1">الإجابة الصحيحة: <span dir="ltr" className="font-bold">{q.options[q.correct]}</span></p>
                    <p className="mt-2">{q.explanation}</p>
                    {q.explanationAr && <p className="arabic-text text-muted-foreground mt-1 leading-relaxed">{q.explanationAr}</p>}
                  </div>
                )}
              </div>
            ))}
          </div>

          {!submitted
            ? <button onClick={finish} className="arabic-text w-full mt-5 py-3 rounded-xl font-bold bg-primary text-primary-foreground">سلّم الامتحان</button>
            : <button onClick={nextAttempt} className="arabic-text w-full mt-5 py-3 rounded-xl font-bold bg-primary text-primary-foreground">
                المحاولة اللي بعدها — نموذج {(attempt % healthAssessmentExamForms.length) + 1}
              </button>}
        </div>
      )}
    </div>
  );
}
