import { useState, useEffect, useRef } from "react";
import { Link, useParams, useLocation, useSearch } from "wouter";
import { goBack } from "../lib/nav";
import { celebrateSmall, prefersReducedMotion } from "../lib/motion";
import { lectureMeta, loadLecture, type Lecture } from "../data/lectureData";
import MindMapSection from "../components/MindMapSection";
import ConfusionSection from "../components/ConfusionSection";
import QuizSection from "../components/QuizSection";
import SubjectBreadcrumb from "../components/SubjectBreadcrumb";

const colorText: Record<string, string> = {
  blue: "text-blue-700 dark:text-blue-400", green: "text-green-700 dark:text-green-400",
  purple: "text-purple-700 dark:text-purple-400", orange: "text-orange-700 dark:text-orange-400",
  red: "text-red-700 dark:text-red-400", teal: "text-teal-700 dark:text-teal-400",
  emerald: "text-emerald-700 dark:text-emerald-400", amber: "text-amber-700 dark:text-amber-400",
  rose: "text-rose-700 dark:text-rose-400", indigo: "text-indigo-700 dark:text-indigo-400",
};
const colorBg: Record<string, string> = {
  blue: "bg-blue-600", green: "bg-green-600", purple: "bg-purple-600",
  orange: "bg-orange-600", red: "bg-red-600", teal: "bg-teal-600",
  emerald: "bg-emerald-600", amber: "bg-amber-600", rose: "bg-rose-600",
  indigo: "bg-indigo-600",
};
const colorBorder: Record<string, string> = {
  blue: "border-blue-400", green: "border-green-400", purple: "border-purple-400",
  orange: "border-orange-400", red: "border-red-400", teal: "border-teal-400",
  emerald: "border-emerald-400", amber: "border-amber-400", rose: "border-rose-400",
  indigo: "border-indigo-400",
};

type Section = "map" | "confusion" | "mcq" | "match" | "fill";
const SECTIONS: Section[] = ["map", "confusion", "mcq", "match", "fill"];
const SECTION_META: Record<Section, { label: string; arabic: string; icon: string }> = {
  map:      { label: "Mind Map",       arabic: "الخريطة الذهنية", icon: "🗺️" },
  confusion:{ label: "Confusion Points",arabic: "حاجات بتلغبط كتير",    icon: "⚡" },
  mcq:      { label: "MCQ",           arabic: "أسئلة متعددة",      icon: "📝" },
  match:    { label: "Matching",      arabic: "التوصيل",           icon: "🔗" },
  fill:     { label: "Fill-in-Blank", arabic: "اكمل الجملة",       icon: "✏️" },
};


/**
 * Helpful diagrams lifted from the original lecture files, shown at the
 * top of the mind map. Images live in public/images/lectures/ and are
 * lazy-loaded; the white frame keeps light-background diagrams readable
 * in dark mode.
 */
const LECTURE_FIGURES: Record<number, { src: string; en: string; ar: string }[]> = {
  1: [{ src: "images/lectures/carbohydrate-classification.webp",
        en: "Classification of carbohydrates: simple (mono- and disaccharides) vs complex (starch, glycogen, fiber).",
        ar: "تصنيف الكربوهيدرات: بسيطة (أحادية وثنائية السكر) ومعقدة (نشا وجليكوجين وألياف)." }],
  2: [{ src: "images/lectures/fatty-acid-structures.webp",
        en: "Fatty-acid structures: saturated (palmitic), monounsaturated omega-9 (oleic), polyunsaturated omega-6 (linoleic) and omega-3 (alpha-linolenic). Note where the double bonds sit.",
        ar: "تركيب الأحماض الدهنية: مشبعة، وأحادية عدم التشبع أوميجا-9، ومتعددة أوميجا-6 وأوميجا-3. لاحظ مكان الروابط الثنائية." }],
  5: [{ src: "images/lectures/insulin-types.webp",
        en: "Types of insulin: onset, peak and duration for rapid, short, intermediate and long-acting insulin.",
        ar: "أنواع الأنسولين: بداية المفعول وقمته ومدته للسريع والقصير والمتوسط وطويل المفعول." }],
  6: [{ src: "images/lectures/aha-dietary-guidance.webp",
        en: "AHA dietary guidance for cardiovascular health: choose plenty of vegetables and fruits, healthy proteins, whole grains and unsaturated fats; minimize added sugars, sodium and processed foods.",
        ar: "إرشادات جمعية القلب الأمريكية لصحة القلب: خضار وفاكهة كتير، بروتين صحي، حبوب كاملة ودهون غير مشبعة؛ وقلل السكريات المضافة والصوديوم والأكل المصنّع." }],
  10: [{ src: "images/lectures/fatty-liver.webp",
         en: "Normal liver vs fatty liver disease — fatty deposits building up inside the liver tissue.",
         ar: "الكبد الطبيعي مقابل الكبد الدهني — ترسّب الدهون داخل نسيج الكبد." }],
  11: [{ src: "images/lectures/obesity-apple-pear.webp",
         en: "Apple (central/android) vs pear (peripheral/gynoid) obesity — where the fat is stored matters for health risk.",
         ar: "سمنة التفاحة (مركزية في البطن) مقابل سمنة الكمثرى (طرفية في الأرداف) — مكان تخزين الدهون بيفرق في الخطورة الصحية." }],
};

function LectureFigures({ lectureId }: { lectureId: number }) {
  const figures = LECTURE_FIGURES[lectureId];
  if (!figures) return null;
  return (
    <div className="space-y-4 mb-5">
      {figures.map((fig) => (
        <figure key={fig.src} className="bg-card border border-border rounded-2xl p-3">
          <div className="bg-white rounded-xl p-2 dark:ring-1 dark:ring-white/10">
            <img src={fig.src} alt={fig.en} loading="lazy" decoding="async"
              className="w-full h-auto rounded-lg" />
          </div>
          <figcaption className="mt-2.5 px-1">
            <span className="block text-sm font-medium text-foreground">🖼️ {fig.en}</span>
            <span className="arabic-text block text-[13px] text-muted-foreground mt-0.5">{fig.ar}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function scrollTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

export default function LecturePage() {
  const params = useParams<{ id: string }>();
  const id = parseInt(params.id ?? "1");
  const [lecture, setLecture] = useState<Lecture | null>(null);
  const [notFound, setNotFound] = useState(false);
  // Section lives in the URL: Back steps through sections first.
  const [location, navigate] = useLocation();
  const rawSection = new URLSearchParams(location.split("?")[1] ?? useSearch()).get("section");
  const section: Section = SECTIONS.includes(rawSection as Section) ? (rawSection as Section) : "map";
  const setSection = (s: Section) => navigate(`/lecture/${id}?section=${s}`);

  // Lecture content is its own chunk, loaded on demand.
  useEffect(() => {
    let alive = true;
    setLecture(null);
    setNotFound(false);
    loadLecture(id).then(l => {
      if (!alive) return;
      if (l) setLecture(l); else setNotFound(true);
    });
    return () => { alive = false; };
  }, [id]);

  const celebratedLectureRef = useRef<number | null>(null);

  function handleLectureComplete() {
    if (celebratedLectureRef.current === id) return;
    celebratedLectureRef.current = id;
    celebrateSmall();
  }

  if (!lecture) {
    return (
      <div className="py-12 text-center">
        <p className="arabic-text text-muted-foreground mb-4">
          {notFound ? "المحاضرة مش موجودة." : "⏳ جاري تحميل المحاضرة…"}
        </p>
        {notFound && <Link href="/applied-nutrition" className="arabic-text text-primary underline font-bold">→ ارجع لمحاضرات Applied Nutrition</Link>}
      </div>
    );
  }

  const prevLec = lectureMeta.find(l => l.id === id - 1);
  const nextLec = lectureMeta.find(l => l.id === id + 1);

  const currentIdx = SECTIONS.indexOf(section);
  const nextSection = SECTIONS[currentIdx + 1] ?? null;
  const prevSection = SECTIONS[currentIdx - 1] ?? null;

  function goSection(s: Section) {
    setSection(s);
    scrollTop();
  }

  const isLastSection = section === "fill";

  return (
    <div className="py-6">
      <SubjectBreadcrumb subjectName="Applied Nutrition" subjectHref="/applied-nutrition" current={`${lecture.id <= 4 ? `Lecture ${lecture.id}` : "مادة مساعدة"} · ${lecture.arabicTitle} · ${SECTION_META[section].arabic}`} />
      <button onClick={() => goBack("/applied-nutrition", navigate)}
        className="arabic-text inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline mb-4">
        → رجوع للنقطة اللي قبلها
      </button>

      {/* Header */}
      <div className={`flex items-start gap-4 mb-5 p-4 bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl border-2 ${colorBorder[lecture.color]}/30`}>
        <span className="text-4xl">{lecture.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="text-xs font-semibold text-muted-foreground mb-0.5">{lecture.id <= 4 ? `Lecture ${lecture.id} — Applied Nutrition` : "مادة مساعدة منفصلة — Applied Nutrition"}</div>
          <h1 className={`text-xl font-extrabold ${colorText[lecture.color]}`}>{lecture.title}</h1>
          <p className="arabic-text text-sm text-muted-foreground mt-0.5">{lecture.arabicTitle}</p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            <span className="text-xs bg-card px-2 py-0.5 rounded-full border border-border text-muted-foreground">📝 {lecture.mcqs.length} MCQs</span>
            <span className="text-xs bg-card px-2 py-0.5 rounded-full border border-border text-muted-foreground">🔗 {lecture.matching.length} Matching</span>
            <span className="text-xs bg-card px-2 py-0.5 rounded-full border border-border text-muted-foreground">✏️ {lecture.fillBlanks.length} Fill</span>
          </div>
        </div>
      </div>

      {/* Section Progress Bar */}
      <div className="mb-5">
        <div className="grid grid-cols-2 sm:flex gap-1" role="tablist" aria-label="أقسام المحاضرة أو المادة المساعدة">
          {SECTIONS.map((s, i) => {
            const meta = SECTION_META[s];
            const isActive = section === s;
            const isPast = SECTIONS.indexOf(section) > i;
            return (
              <button key={s}
                onClick={() => goSection(s)} role="tab" aria-selected={isActive} aria-current={isActive ? "page" : undefined}
                className={`flex-1 min-h-11 flex flex-col items-center justify-center py-2 px-2 rounded-xl text-xs font-medium card-lift border-2 ${
                  isActive
                    ? `${colorBg[lecture.color]} text-white border-transparent shadow-md scale-105`
                    : isPast
                    ? "bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400 border-green-300 dark:border-green-700"
                    : "bg-muted text-muted-foreground border-transparent hover:bg-muted/80"
                }`}
              >
                <span className="text-base">{isPast && !isActive ? "✅" : meta.icon}</span>
                <span className="arabic-text mt-0.5 text-sm font-extrabold leading-tight">{meta.arabic}{isActive ? " · أنت هنا" : ""}</span>
                <span className="text-[11px] opacity-75 leading-tight">{meta.label}</span>
              </button>
            );
          })}
        </div>
        {/* Progress line */}
        <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className={`progress-fill h-full w-full ${colorBg[lecture.color]} rounded-full`}
            style={{ transform: `scaleX(${(currentIdx + 1) / SECTIONS.length})` }}
          />
        </div>
        <p className="text-xs text-muted-foreground text-center mt-1">
          Section {currentIdx + 1} of {SECTIONS.length}
        </p>
      </div>

      {/* Content */}
      <div key={section} className="tab-panel min-h-[300px]">
        {section === "map" && (<><LectureFigures lectureId={lecture.id} /><MindMapSection nodes={lecture.mindMap} /></>)}
        {section === "confusion" && <ConfusionSection tables={lecture.confusionTables} color={lecture.color} />}
        {section === "mcq" && (
          <QuizSection
            mcqs={lecture.mcqs}
            matching={[]}
            fills={[]}
            lectureId={lecture.id}
            defaultTab="mcq"
            onMcqComplete={() => {}}
          />
        )}
        {section === "match" && (
          <QuizSection
            mcqs={[]}
            matching={lecture.matching}
            fills={[]}
            lectureId={lecture.id}
            defaultTab="match"
            onMcqComplete={() => {}}
          />
        )}
        {section === "fill" && (
          <QuizSection
            mcqs={[]}
            matching={[]}
            fills={lecture.fillBlanks}
            lectureId={lecture.id}
            defaultTab="fill"
            onMcqComplete={() => {}}
            onFillComplete={handleLectureComplete}
          />
        )}
      </div>

      {/* Section Navigation */}
      <div className="mt-8 flex gap-3 justify-between items-center border-t border-border pt-5">
        {prevSection ? (
          <button
            onClick={() => goSection(prevSection)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:border-primary/40 card-lift group"
          >
            <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
            <div className="text-left">
              <div className="text-xs text-muted-foreground">Previous</div>
              <div>{SECTION_META[prevSection].icon} {SECTION_META[prevSection].label}</div>
            </div>
          </button>
        ) : <div />}

        {!isLastSection && nextSection ? (
          <button
            onClick={() => goSection(nextSection)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white ${colorBg[lecture.color]} hover:opacity-90 card-lift shadow-md hover:shadow-lg hover:-translate-y-0.5 group`}
          >
            <div className="text-right">
              <div className="text-xs opacity-80">Next Section</div>
              <div>{SECTION_META[nextSection].icon} {SECTION_META[nextSection].label}</div>
            </div>
            <span className="group-hover:translate-x-0.5 transition-transform text-lg">→</span>
          </button>
        ) : isLastSection ? (
          <div className="flex flex-col items-end gap-1">
            <div className="celebration-pop text-sm font-bold text-green-700 dark:text-green-400 flex items-center gap-1">
              🎉 Lecture Complete!
            </div>
            {nextLec && (
              <Link
                href={`/lecture/${nextLec.id}`}
                onClick={() => setTimeout(scrollTop, 50)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white ${colorBg[lecture.color]} hover:opacity-90 card-lift`}
              >
                {nextLec.id <= 4 ? "المحاضرة اللي بعدها" : "المادة المساعدة اللي بعدها"} ← {nextLec.title.split(" ").slice(0,3).join(" ")}…
              </Link>
            )}
          </div>
        ) : <div />}
      </div>

      {/* Lecture Prev/Next navigation */}
      <div className="flex justify-between mt-5 pt-4 border-t border-border">
        {prevLec ? (
          <Link
            href={`/lecture/${prevLec.id}`}
            onClick={() => setTimeout(scrollTop, 50)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group">
            <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
            <div>
              <div className="arabic-text text-xs text-muted-foreground">{prevLec.id <= 4 ? "المحاضرة اللي قبلها" : "المادة المساعدة اللي قبلها"}</div>
              <div className="font-medium">{prevLec.title}</div>
            </div>
          </Link>
        ) : <div />}
        {nextLec ? (
          <Link
            href={`/lecture/${nextLec.id}`}
            onClick={() => setTimeout(scrollTop, 50)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors text-right group">
            <div>
              <div className="arabic-text text-xs text-muted-foreground">{nextLec.id <= 4 ? "المحاضرة اللي بعدها" : "المادة المساعدة اللي بعدها"}</div>
              <div className="font-medium">{nextLec.title}</div>
            </div>
            <span className="group-hover:translate-x-0.5 transition-transform">→</span>
          </Link>
        ) : <div />}
      </div>

      <div className="mt-6 text-center border-t border-border pt-6">
        <p className="text-sm text-muted-foreground mb-2">📱 Prepared by ECU Nursing</p>
        <a href="https://t.me/ecu_nursing" target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0077b5] text-white rounded-xl text-sm font-semibold hover:bg-[#00669c] transition-colors">
          Join Telegram Channel → t.me/ecu_nursing
        </a>
      </div>
    </div>
  );
}
