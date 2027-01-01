import { useState, useEffect } from "react";
import { Link } from "wouter";
import { lectureMeta } from "../data/lectureData";
import { lectureAnsweredCount, lecturePercent } from "../lib/progress";
import { storage } from "../lib/storage";

/*
 * Home page = one clear story for a student before the exam:
 *   1. Hero + duas
 *   2. Course map block (big picture first, before any revision)
 *   3. Fast path (course map → doctor revision → final revision → final exam)
 *   4. Lectures (with progress)
 *   5. Study tools (search / flashcards / starred)
 *   6. Share + Telegram (one combined block, no repeated CTAs)
 */

function readProgress(): Set<number> {
  try {
    const done = new Set<number>();
    for (let i = 1; i <= 11; i++) {
      if (storage.getItem(`ecu_mcq_done_${i}`)) done.add(i);
    }
    return done;
  } catch {
    return new Set();
  }
}

function readScores(): Map<number, string> {
  try {
    const scores = new Map<number, string>();
    for (let i = 1; i <= 11; i++) {
      const s = storage.getItem(`ecu_mcq_score_${i}`);
      if (s) scores.set(i, s);
    }
    return scores;
  } catch {
    return new Map();
  }
}

function SectionHeading({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 mb-3">
      <h3 className="font-bold text-lg text-foreground">{title}</h3>
      {hint && <span className="arabic-text text-xs text-muted-foreground">{hint}</span>}
    </div>
  );
}

/** Salah/dua card: rotating conic border + soft shine + gentle float.
 *  Tap cross-fades/slides the content to a dua — no 3D flip. */
function SalahCard() {
  const [showDua, setShowDua] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setShowDua(v => !v)}
      aria-label="الصلاة على النبي — اضغط لعرض دعاء"
      aria-pressed={showDua}
      className="salah-card block w-full max-w-lg mx-auto mt-4 text-center cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
    >
      <span className="salah-card-inner block px-6 py-5">
        <span className="salah-faces">
          <span className={`salah-face ${showDua ? "salah-face-hidden" : ""}`} aria-hidden={showDua}>
            <span className="arabic-text block text-base font-bold text-blue-800 dark:text-blue-300 leading-relaxed">
              اللهم صلِّ وسلِّم وبارك على سيدنا محمد وعلى آله وصحبه أجمعين
            </span>
            <span className="block text-sm text-blue-700 dark:text-blue-400 mt-1 font-semibold">
              ﷺ لا تنسوا الصلاة على النبي ﷺ
            </span>
            <span className="arabic-text flip-hint block text-[11px] text-muted-foreground mt-3">
              اضغط للدعاء 🤲
            </span>
          </span>
          <span className={`salah-face ${showDua ? "" : "salah-face-hidden"}`} aria-hidden={!showDua}>
            <span className="arabic-text block text-base font-bold text-blue-800 dark:text-blue-300 leading-relaxed">
              ربنا يوفقنا جميعاً ويجعل تعبنا في ميزان حسناتنا، ويكتب لنا النجاح والتفوق 🤍
            </span>
            <span className="arabic-text block text-[11px] text-muted-foreground mt-3">
              اضغط تاني للرجوع
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}

function ShareButtons() {
  const [copied, setCopied] = useState(false);
  const url = "https://h7am0.github.io/ECU-Nursing-level-2/#/applied-nutrition";
  const shareText = [
    "📚 موقع مراجعة Applied Nutrition لطلبة تمريض ECU 🥗",
    "مراجعة الدكتور تفاعليًا، مراجعة نهائية للفاينال، وأسئلة بتصحيح فوري وامتحان بمؤقت.",
    `🔗 ${url}`,
    "📢 ملفات المراجعة على تيليجرام: https://t.me/ecu_nursing",
  ].join("\n");

  function copyMessage() {
    navigator.clipboard.writeText(shareText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  }

  const btn =
    "flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-colors";

  return (
    <div className="flex flex-wrap gap-2 justify-center">
      <a href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`}
        target="_blank" rel="noreferrer"
        className={`${btn} bg-[#128c4a] text-white hover:bg-[#0e7a3f]`}>
        WhatsApp
      </a>
      <a href={`https://t.me/share/url?url=&text=${encodeURIComponent(shareText)}`}
        target="_blank" rel="noreferrer"
        className={`${btn} bg-[#0077b5] text-white hover:bg-[#00669c]`}>
        Telegram
      </a>
      <button onClick={copyMessage}
        className={`${btn} bg-muted text-foreground hover:bg-border`}>
        {copied ? "✅ اتنسخت!" : "🔗 Copy Message"}
      </button>
    </div>
  );
}

const fastPath = [
  { to: "/overview", title: "🗺️ خريطة المنهج", desc: "خد فكرة عن الـ 11 محاضرة الأول — 5 دقائق بس" },
  { to: "/doctor-revision", title: "مراجعة الدكتور", desc: "حل الأسئلة التفاعلية وابدأ باللي عليها نجمة ★" },
  { to: "/revision", title: "Final Revision Summary", desc: "أهم نقاط كل محاضرة في كروت سريعة" },
  { to: "/exam", title: "Final Exam", desc: "اختبر نفسك في 50 سؤال — تدريب أو بمؤقت" },
];

const tools = [
  { to: "/search", icon: "🔍", title: "بحث سريع", desc: "في كل المحاضرات والأسئلة" },
  { to: "/flashcards", icon: "🃏", title: "فلاش كاردز", desc: "الأرقام والبصمجة" },
  { to: "/starred", icon: "⭐", title: "الأسئلة الصعبة", desc: "اللي علّمتها بنجمة" },
];

export default function HomePage() {
  const [doneLectures, setDoneLectures] = useState<Set<number>>(() => readProgress());
  const [mcqScores, setMcqScores] = useState<Map<number, string>>(() => readScores());
  const [, setProgressTick] = useState(0);

  useEffect(() => {
    function onUpdate() {
      setDoneLectures(readProgress());
      setMcqScores(readScores());
      setProgressTick(t => t + 1);
    }
    window.addEventListener("mcq_progress_update", onUpdate);
    return () => window.removeEventListener("mcq_progress_update", onUpdate);
  }, []);

  const doneCount = doneLectures.size;
  const totalQuestions = lectureMeta.reduce((sum, l) => sum + l.mcqCount, 0);
  const answeredTotal = lectureMeta.reduce(
    (sum, l) => sum + lectureAnsweredCount(l.id, l.mcqCount), 0);
  const overallPercent = totalQuestions === 0 ? 0 : Math.round((answeredTotal / totalQuestions) * 100);

  return (
    <div className="py-8 space-y-10">
      {/* 1 — Hero + duas */}
      <section className="text-center">
        <p className="arabic-text text-sm font-bold text-amber-700 dark:text-amber-400 mb-3">
          🎉 سنة جديدة سعيدة — Happy New Year
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-primary mb-1">ECU Nursing</h1>
        <h2 className="text-xl font-semibold text-foreground mb-2">Applied Nutrition 🥗</h2>
        <p className="arabic-text text-muted-foreground text-sm max-w-lg mx-auto">
          دليل المذاكرة التفاعلي الكامل — 11 محاضرة، خرائط ذهنية مترجمة، أسئلة بتصحيح فوري،
          مراجعة الدكتور، وامتحان نهائي
        </p>

        <div className="prayer-border max-w-lg mx-auto mt-6">
          <div className="prayer-inner px-6 py-4">
            <p className="arabic-text text-lg font-bold text-primary text-center leading-relaxed">
              اللهم علمنا ما ينفعنا وانفعنا بما علمتنا وزدنا علماً واجعل هذا العلم حجة لنا لا علينا ووفقنا لما تحب وترضى
            </p>
          </div>
        </div>

        <SalahCard />
      </section>

      {/* 2 — Course map first: big picture before any revision */}
      <section>
        <Link href="/overview"
          className="card-lift block rounded-2xl border border-primary/50 bg-card p-5 text-center overflow-hidden relative">
          <span aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1.5"
            style={{ background: "linear-gradient(90deg,#f59e0b,#22c55e,#3b82f6,#a855f7,#eab308)" }} />
          <p className="arabic-text font-extrabold text-lg text-foreground">
            🗺️ أول مرة؟ خد فكرة عن المنهج الأول
          </p>
          <p className="arabic-text text-sm text-muted-foreground mt-1.5 leading-relaxed">
            مش هتفهم المراجعة وانت مش عارف المنهج بيتكلم عن إيه — شوف خريطة الـ 11 محاضرة
            بألوانها وقصتها في 5 دقائق، وبعدين راجع واختبر نفسك.
          </p>
          <p className="arabic-text text-sm font-bold text-primary mt-3">
            افهم الخريطة ← راجع مع الدكتور ← اختبر نفسك
          </p>
        </Link>
      </section>

      {/* 3 — Fast path */}
      <section>
        <SectionHeading title="⏰ وقتك ضيق؟ ابدأ من هنا" hint="أسرع طريق لأعلى درجة" />
        <ol className="space-y-2">
          {fastPath.map((step, i) => (
            <li key={step.to}>
              <Link href={step.to}
                className="card-lift flex items-center gap-3 bg-card border border-border hover:border-primary rounded-2xl px-4 py-3.5">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground font-extrabold flex items-center justify-center">
                  {i + 1}
                </span>
                <span className="text-sm">
                  <b>{step.title}</b>
                  <span className="arabic-text text-muted-foreground"> — {step.desc}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* 3 — Lectures + progress */}
      <section>
        <SectionHeading title="📚 المحاضرات الـ 11" hint="اضغط على أي محاضرة تبدأ" />

        <div className="mb-4 bg-card border border-border rounded-2xl p-4 flex items-center gap-4">
          <svg className="progress-ring" width="52" height="52" viewBox="0 0 52 52" role="img" aria-label={`تقدمك ${overallPercent}%`}>
            <circle cx="26" cy="26" r="22" fill="none" strokeWidth="5" className="stroke-muted" />
            <circle cx="26" cy="26" r="22" fill="none" strokeWidth="5" strokeLinecap="round"
              className="stroke-primary progress-ring-value"
              strokeDasharray={2 * Math.PI * 22}
              strokeDashoffset={2 * Math.PI * 22 * (1 - overallPercent / 100)} />
          </svg>
          <div className="min-w-0 flex-1">
            <p className="font-bold text-foreground text-sm">
              تقدمك: {overallPercent}% — {answeredTotal}/{totalQuestions} سؤال اتحل
            </p>
            <p className="arabic-text text-xs text-muted-foreground mt-0.5">
              {doneCount === lectureMeta.length
                ? "🎉 ذاكرت كل المحاضرات! جاهز للامتحان"
                : `خلصت MCQ ${doneCount} من ${lectureMeta.length} محاضرة — جوه كل محاضرة: خريطة ذهنية، نقاط إرباك، 20 MCQ، Matching وFill`}
            </p>
            <div className="h-2 bg-muted rounded-full overflow-hidden mt-2">
              <div className="progress-fill h-full w-full bg-primary rounded-full"
                style={{ transform: `scaleX(${overallPercent / 100})` }} />
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {lectureMeta.map((lec, lecIndex) => {
            const isDone = doneLectures.has(lec.id);
            const score = mcqScores.get(lec.id);
            const percent = lecturePercent(lec.id, lec.mcqCount);
            return (
              <Link key={lec.id} href={`/lecture/${lec.id}`}
                style={{ animationDelay: `${Math.min(lecIndex, 8) * 45}ms` }}
                className="lecture-card card-enter flex items-start gap-3 p-4 rounded-2xl border border-border bg-card hover:border-primary"
              >
                <span className="relative flex-shrink-0 text-2xl" aria-hidden="true">
                  {lec.icon}
                  {isDone && (
                    <span className="absolute -top-1 -right-1 text-[10px] bg-green-700 text-white rounded-full w-4 h-4 flex items-center justify-center">✓</span>
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-primary">Lecture {lec.id}</span>
                    {isDone && score && (
                      <span className="text-xs font-bold text-green-700 dark:text-green-400">✅ {score}</span>
                    )}
                  </div>
                  <div className="font-semibold text-sm text-foreground leading-tight mt-0.5">{lec.title}</div>
                  <div className="arabic-text text-xs text-muted-foreground mt-0.5">
                    {lec.arabicTitle} • {lec.mcqCount} MCQ
                  </div>
                  <div className="mt-2.5 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div className="progress-fill h-full w-full bg-primary rounded-full"
                      style={{ transform: `scaleX(${percent / 100})` }} />
                  </div>
                </div>
                <span className="flex-shrink-0 text-xs font-bold text-muted-foreground">{percent}%</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Matching game showcase */}
      <section>
        <Link href="/lecture/1"
          className="card-lift block bg-card border border-border hover:border-primary rounded-2xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="arabic-text font-extrabold text-foreground">🔗 لعبة التوصيل Matching</p>
              <p className="arabic-text text-sm text-muted-foreground mt-1">
                اضغط على المصطلح وبعدين تعريفه — موجودة جوه كل محاضرة وفي الامتحان النهائي،
                الصح بيقفل أخضر والغلط بيتهز 😄
              </p>
            </div>
            <div aria-hidden="true" className="flex items-center gap-2 text-xs font-bold">
              <span className="match-chip px-2.5 py-1.5 rounded-lg border border-amber-400 bg-amber-50 dark:bg-amber-950 text-amber-800 dark:text-amber-300">Glucose</span>
              <span className="text-primary">⇄</span>
              <span className="match-chip px-2.5 py-1.5 rounded-lg border border-green-400 bg-green-50 dark:bg-green-950 text-green-800 dark:text-green-300">Monosaccharide ✅</span>
            </div>
          </div>
        </Link>
      </section>

      {/* 4 — Study tools */}
      <section>
        <SectionHeading title="🧰 أدوات المذاكرة" />
        <div className="grid grid-cols-3 gap-3">
          {tools.map(t => (
            <Link key={t.to} href={t.to}
              className="card-lift flex flex-col items-center gap-1 bg-card border border-border hover:border-primary rounded-2xl p-4 text-center">
              <span className="text-2xl" aria-hidden="true">{t.icon}</span>
              <span className="font-bold text-sm text-foreground">{t.title}</span>
              <span className="arabic-text text-[11px] text-muted-foreground">{t.desc}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 5 — Share + Telegram (one block) */}
      <section className="text-center bg-card border border-border rounded-2xl p-6">
        <p className="arabic-text font-bold text-foreground mb-1">ما تخليش حد يذاكر لوحده — كلكم تعدوا سوا 📚</p>
        <p className="arabic-text text-sm text-muted-foreground mb-4">
          شارك الموقع مع زمايلك، وانضم لقناة ECU Nursing على تيليجرام لملفات المراجعة والتحديثات
        </p>
        <ShareButtons />
        <a href="https://t.me/ecu_nursing" target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 mt-4 px-6 py-3 bg-[#0077b5] text-white rounded-xl font-semibold hover:bg-[#00669c] transition-colors">
          📢 Join ECU Nursing Telegram Channel
        </a>
        <p className="text-xs text-muted-foreground mt-4">
          Prepared and organized by ECU Nursing Telegram Channel
        </p>
      </section>
    </div>
  );
}
