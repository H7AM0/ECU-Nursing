import { useMemo, useState } from "react";
import SubjectBreadcrumb from "../components/SubjectBreadcrumb";
import { revisionQuestions, mustKnowNumbers, examTips, type RevisionQuestion } from "../data/revisionQuestions";
import StarButton from "../components/StarButton";

function QuestionCard({ q, idx }: { q: RevisionQuestion; idx: number }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const isMcq = q.options.length > 0 && q.correct >= 0;
  const answered = isMcq ? selected !== null : revealed;
  const isCorrect = isMcq && selected === q.correct;

  return (
    <div className={`border rounded-xl p-4 bg-card ${q.starred ? "border-amber-400 dark:border-amber-600 ring-1 ring-amber-300 dark:ring-amber-700" : "border-border"}`}>
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">{q.section}</span>
        {q.starred && <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300">★ مهم — الدكتورة ركّزت عليه</span>}
        {q.memorization && <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-900 text-rose-700 dark:text-rose-300">بصمجة</span>}
      </div>
      <div className="flex items-start justify-between gap-2 mb-3">
        <p className="font-medium text-sm">
          <span className="text-primary font-bold mr-2">Q{idx + 1}.</span>
          {q.question}
        </p>
        <StarButton item={{
          key: `rev:${q.id}`, source: `Doctor's Revision — ${q.section}`,
          href: "/doctor-revision", question: q.question, options: q.options,
          correct: q.correct, answer: q.answer, explanation: q.explanation,
        }} />
      </div>

      {isMcq ? (
        <div className="space-y-2">
          {q.options.map((opt, oi) => {
            let cls = "border rounded-lg px-4 py-2.5 text-sm cursor-pointer card-lift ";
            if (!answered) cls += "border-border hover:border-primary hover:bg-primary/5";
            else if (oi === q.correct) cls += "border-green-400 bg-green-50 dark:bg-green-950 dark:border-green-700 text-green-800 dark:text-green-300 font-medium";
            else if (oi === selected) cls += "border-red-400 bg-red-50 dark:bg-red-950 dark:border-red-700 text-red-800 dark:text-red-300";
            else cls += "border-border text-muted-foreground";
            return (
              <div key={oi} className={cls} onClick={() => { if (!answered) setSelected(oi); }}>
                <span className="font-bold mr-2">{String.fromCharCode(65 + oi)}.</span>
                {opt}
                {answered && oi === q.correct && <span className="ml-2">✅</span>}
                {answered && oi === selected && oi !== q.correct && <span className="ml-2">❌</span>}
              </div>
            );
          })}
        </div>
      ) : (
        !revealed && (
          <button onClick={() => setRevealed(true)}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors">
            👁️ Show Answer — شوف الإجابة
          </button>
        )
      )}

      {answered && (
        <div className={`mt-3 p-3 rounded-lg text-sm ${isMcq && !isCorrect
          ? "bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-700 text-red-800 dark:text-red-300"
          : "bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-700 text-green-800 dark:text-green-300"}`}>
          {isMcq ? (isCorrect ? "✅ Correct! " : "❌ Wrong. ") : "✅ "}
          <span className="font-bold">Correct Answer: {q.answer}</span>
          {q.explanation && <p className="arabic-text mt-2 leading-relaxed">{q.explanation}</p>}
        </div>
      )}
    </div>
  );
}

export default function DoctorRevisionPage() {
  const sections = useMemo(() => Array.from(new Set(revisionQuestions.map(q => q.section))), []);
  const [filter, setFilter] = useState<string>("starred");
  const starredCount = revisionQuestions.filter(q => q.starred).length;

  const shown = revisionQuestions.filter(q =>
    filter === "all" ? true : filter === "starred" ? q.starred : q.section === filter
  );

  const filterBtn = (key: string, label: string) => (
    <button key={key} onClick={() => setFilter(key)}
      className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${filter === key
        ? "bg-primary text-primary-foreground"
        : "bg-muted text-muted-foreground hover:text-foreground"}`}>
      {label}
    </button>
  );

  return (
    <div className="py-6">
      <SubjectBreadcrumb subjectName="Applied Nutrition" subjectHref="/applied-nutrition" current="مراجعة الدكتور" />
      <div className="text-center mb-6">
        <div className="text-4xl mb-2">📄</div>
        <h1 className="text-2xl font-extrabold text-primary mb-1">Doctor's Revision</h1>
        <p className="arabic-text text-muted-foreground text-sm">مراجعة الدكتور — Applied Nutrition</p>
        <p className="arabic-text text-sm text-muted-foreground mt-2 max-w-lg mx-auto">
          دي أهم خطوة لو وقتك ضيق: حل أسئلة مراجعة الدكتور هنا تفاعليًا، وابدأ بالأسئلة اللي عليها نجمة ★ لأن الدكتورة ركّزت عليها.
        </p>
      </div>

      {/* PDF via Telegram only */}
      <div className="grid sm:grid-cols-2 gap-3 mb-6">
        <a href="https://t.me/ecu_nursing/522" target="_blank" rel="noopener noreferrer"
          className="block border-2 border-amber-300 dark:border-amber-700 bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950 dark:to-yellow-950 rounded-2xl p-4 hover:-translate-y-0.5 card-lift">
          <div className="text-2xl mb-1">📚</div>
          <div className="font-extrabold text-foreground text-sm">Revision Questions File — 22 pages</div>
          <p className="arabic-text text-sm text-muted-foreground mt-1 leading-relaxed">
            لو عايز ملف الأسئلة PDF، افتح اللينك ده وهيوديك على بوست التيليجرام تنزّله من هناك.
          </p>
          <span className="inline-block mt-2 px-4 py-2 bg-[#0077b5] text-white rounded-xl text-sm font-semibold">📱 افتح على التيليجرام</span>
        </a>
        <a href="https://t.me/ecu_nursing/523" target="_blank" rel="noopener noreferrer"
          className="block border-2 border-amber-300 dark:border-amber-700 bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-950 dark:to-yellow-950 rounded-2xl p-4 hover:-translate-y-0.5 card-lift">
          <div className="text-2xl mb-1">📖</div>
          <div className="font-extrabold text-foreground text-sm">Explained Revision File — 59 pages</div>
          <p className="arabic-text text-sm text-muted-foreground mt-1 leading-relaxed">
            ولو عايز ملف شرح المراجعة كامل PDF، افتح اللينك ده وهيوديك على بوست التيليجرام تنزّله من هناك.
          </p>
          <span className="inline-block mt-2 px-4 py-2 bg-[#0077b5] text-white rounded-xl text-sm font-semibold">📱 افتح على التيليجرام</span>
        </a>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        {filterBtn("starred", `★ المهم بس (${starredCount})`)}
        {filterBtn("all", `كل الأسئلة (${revisionQuestions.length})`)}
        {sections.map(s => filterBtn(s, s))}
      </div>

      <div className="space-y-4">
        {shown.map((q, i) => <QuestionCard key={q.id} q={q} idx={i} />)}
      </div>

      {/* Must-know numbers */}
      {mustKnowNumbers.length > 0 && (
        <div className="mt-8 border-2 border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950 rounded-2xl p-5">
          <h2 className="font-extrabold text-rose-700 dark:text-rose-300 mb-1">🔢 Must-Know Numbers</h2>
          <p className="arabic-text text-sm text-muted-foreground mb-3">الأرقام اللي لازم تبقى حافظها قبل الامتحان</p>
          <ul className="space-y-2">
            {mustKnowNumbers.map((n, i) => (
              <li key={i} className="flex gap-2 text-sm text-foreground">
                <span className="text-rose-700 dark:text-rose-400 font-bold flex-shrink-0">•</span>
                <span>{n.en}<span className="arabic-text block text-xs text-muted-foreground mt-0.5">{n.ar}</span></span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Exam tips */}
      {examTips.length > 0 && (
        <div className="mt-4 border-2 border-blue-300 dark:border-blue-700 bg-blue-50 dark:bg-blue-950 rounded-2xl p-5">
          <h2 className="font-extrabold text-blue-700 dark:text-blue-300 mb-1">💡 Doctor's Exam Tips</h2>
          <p className="arabic-text text-sm text-muted-foreground mb-3">نصايح الدكتورة للامتحان والأفخاخ اللي تخلي بالك منها</p>
          <ul className="space-y-2">
            {examTips.map((t, i) => (
              <li key={i} className="flex gap-2 text-sm text-foreground">
                <span className="text-blue-500 font-bold flex-shrink-0">•</span>
                <span>{t.en}<span className="arabic-text block text-xs text-muted-foreground mt-0.5">{t.ar}</span></span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 text-center bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20 rounded-2xl p-6">
        <p className="font-bold text-foreground mb-1">📱 Prepared and organized by ECU Nursing Telegram Channel</p>
        <p className="text-sm text-muted-foreground mb-3">https://t.me/ecu_nursing</p>
        <a href="https://t.me/ecu_nursing" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0077b5] text-white rounded-xl text-sm font-semibold hover:bg-[#00669c] transition-colors">
          📢 Join ECU Nursing Telegram Channel
        </a>
      </div>
    </div>
  );
}
