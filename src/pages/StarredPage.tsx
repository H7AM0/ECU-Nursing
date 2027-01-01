import { useEffect, useState } from "react";
import SubjectBreadcrumb from "../components/SubjectBreadcrumb";
import { Link } from "wouter";
import { getStarred, removeStarred, type StarredQuestion } from "../lib/starred";

function StarredCard({ q }: { q: StarredQuestion }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const isMcq = q.options.length > 0 && q.correct >= 0;
  const answered = isMcq ? selected !== null : revealed;

  return (
    <div className="border border-amber-300 dark:border-amber-700 rounded-xl p-4 bg-card">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300">
          ⭐ {q.source}
        </span>
        <div className="flex gap-2">
          <Link href={q.href} className="text-xs font-semibold text-primary hover:underline">افتح المصدر ←</Link>
          <button onClick={() => removeStarred(q.key)}
            className="text-xs font-semibold text-red-500 hover:underline">
            شيل النجمة
          </button>
        </div>
      </div>
      <p className="font-medium text-sm mb-3">{q.question}</p>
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
        <div className="mt-3 p-3 rounded-lg text-sm bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-700 text-green-800 dark:text-green-300">
          <span className="font-bold">Correct Answer: {q.answer}</span>
          {q.explanation && <p className="arabic-text mt-2 leading-relaxed">{q.explanation}</p>}
        </div>
      )}
    </div>
  );
}

export default function StarredPage() {
  const [items, setItems] = useState<StarredQuestion[]>(() => getStarred());

  useEffect(() => {
    const sync = () => setItems(getStarred());
    window.addEventListener("starred_update", sync);
    return () => window.removeEventListener("starred_update", sync);
  }, []);

  return (
    <div className="py-6">
      <SubjectBreadcrumb subjectName="Applied Nutrition" subjectHref="/applied-nutrition" current="الأسئلة الصعبة" />
      <div className="text-center mb-6">
        <div className="text-4xl mb-2">⭐</div>
        <h1 className="text-2xl font-extrabold text-primary mb-1">Hard Questions</h1>
        <p className="arabic-text text-muted-foreground text-sm">
          الأسئلة الصعبة اللي علّمتها بنجمة — راجعها هنا قبل الامتحان
        </p>
      </div>

      {items.length === 0 ? (
        <div className="text-center border border-border rounded-2xl p-8 bg-card">
          <div className="text-4xl mb-2">☆</div>
          <p className="arabic-text font-bold text-foreground">لسه معلّمتش أي سؤال صعب</p>
          <p className="arabic-text text-sm text-muted-foreground mt-1">
            وانت بتحل، دوس على ☆ جنب أي سؤال صعب وهيتجمع هنا للمراجعة
          </p>
          <Link href="/doctor-revision"
            className="inline-block mt-4 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors">
            ابدأ من مراجعة الدكتور
          </Link>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground mb-3 arabic-text">
            عندك {items.length} سؤال معلّم — حلهم تاني لحد ما يبقوا سهلين 💪
          </p>
          <div className="space-y-4">
            {items.map(q => <StarredCard key={q.key} q={q} />)}
          </div>
        </>
      )}
    </div>
  );
}
