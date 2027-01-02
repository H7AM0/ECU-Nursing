import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams, useLocation, useSearch } from "wouter";
import { subjects } from "../data/subjects";
import type { SubjectContent } from "../data/subjectContent";
import MindMapSection from "../components/MindMapSection";
import ConfusionSection from "../components/ConfusionSection";
import QuizSection from "../components/QuizSection";
import ExamProgress from "../components/ExamProgress";
import HealthAssessmentTimedExam from "../components/HealthAssessmentTimedExam";
import { celebrateSmall, prefersReducedMotion } from "../lib/motion";
import { shuffledAll } from "../lib/shuffleOptions";
import SubjectBreadcrumb from "../components/SubjectBreadcrumb";
import { groupedTopics, topicNavigation } from "../lib/subjectNavigation";

const loaders: Record<string, () => Promise<SubjectContent>> = {
  chinese: () => import("../data/chinese").then(m => m.chineseContent),
  "health-assessment": () => import("../data/healthAssessment").then(m => m.healthAssessmentContent),
  pathophysiology: () => import("../data/pathophysiology").then(m => m.pathophysiologyContent),
  biochemistry: () => import("../data/biochemistry").then(m => m.biochemistryContent),
};

type Tab = "overview" | "topics" | "visual" | "doctor" | "revision" | "flashcards" | "exam";
const TABS: { key: Tab; label: string; icon: string }[] = [
  { key: "overview", label: "قائمة المادة", icon: "🗺️" },
  { key: "visual", label: "ملخصات بصرية", icon: "🖼️" },
  { key: "topics", label: "المحاضرات والموضوعات", icon: "📚" },
  { key: "doctor", label: "مراجعة الدكتور", icon: "⭐" },
  { key: "revision", label: "مراجعة نهائية", icon: "🔁" },
  { key: "flashcards", label: "فلاش كاردز", icon: "🃏" },
  { key: "exam", label: "امتحان تدريبي", icon: "⏱️" },
];

const TAB_HINTS: Record<Tab, string> = {
  overview: "دي قائمة المادة مرتبة زي المصدر. اختار قسم واحد وابدأ منه.",
  visual: "صور ملخصة للامتحان — دوس على الصورة تكبرها وتحفظها على موبايلك.",
  topics: "اختار محاضرة أو موضوع، وبعدها افتح الخريطة والشرح أو حاجات بتلغبط كتير أو الأسئلة — قسم واحد في كل مرة.",
  doctor: "أسئلة ونقاط الدكتور نفسه بس، من ملفاته وفيديو المراجعة — مفيش حاجة متوقعة هنا.",
  revision: "أهم نقاط المادة مركزة لليلة الامتحان — دوس على العنوان يفتح النقاط.",
  flashcards: "كروت سريعة للحفظ: شوف السؤال، فكّر، وبعدين دوس على الكارت تشوف الإجابة.",
  exam: "امتحان تدريبي بمؤقت زي الامتحان الحقيقي، والنتيجة والشرح بعد التسليم.",
};

export default function SubjectPage() {
  const { id: rawId } = useParams<{ id: string }>();
  const id = rawId?.split("?")[0] ?? "";
  const subject = subjects.find(s => s.id === id);
  const [content, setContent] = useState<SubjectContent | null>(null);
  // Tab + topic live in the URL, so Back returns to the exact
  // previous point (and links can point straight at a topic).
  const [location, navigate] = useLocation();
  const params = new URLSearchParams(location.split("?")[1] ?? useSearch());
  const rawTab = params.get("tab");
  const tab: Tab = TABS.some(x => x.key === rawTab) ? (rawTab as Tab) : "overview";
  const topicId = Number(params.get("topic")) || null;
  const rawSection = params.get("section");
  const topicSection = rawSection === "confusion" || rawSection === "questions" ? rawSection : "map";
  const go = (nextTab: Tab, nextTopic: number | null = null, nextSection: string | null = null) => {
    const q = new URLSearchParams({ tab: nextTab });
    if (nextTopic) q.set("topic", String(nextTopic));
    if (nextSection) q.set("section", nextSection);
    navigate(`/subject/${id}?${q.toString()}`);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };
  const setTab = (next: Tab) => go(next);
  const setTopicId = (next: number | null) => go("topics", next);
  const setTopicSection = (next: string) => go("topics", topicId, next);

  useEffect(() => {
    setContent(null);
    loaders[id]?.().then(setContent).catch(() => setContent(null));
  }, [id]);

  if (!subject) return <p className="arabic-text text-center py-16">المادة دي مش موجودة.</p>;
  const topic = content?.topics.find(t => t.id === topicId) ?? null;
  // Credibility rule (Mohamed): the Doctor Revision tab exists ONLY
  // when the subject has a real doctor revision (questions or
  // emphasis points from the doctor's own revision file/video).
  // No placeholder tab for subjects without one.
  const hasDoctorRevision = !!content && !content.hideDoctorRevision &&
    ((content.doctorRevision?.some(sec => sec.questions.length > 0) ?? false) ||
     (content.doctorEmphasis?.some(sec => sec.points.length > 0) ?? false));

  const topicNav = topic ? topicNavigation(subject.id, topic) : null;
  const currentTabLabel = subject.id === "health-assessment" && tab === "exam" ? "تدريب وامتحان" : TABS.find(t => t.key === tab)?.label;
  const breadcrumbCurrent = topic && tab === "topics"
    ? `${currentTabLabel} · ${topicNav?.arabicTitle}`
    : currentTabLabel;

  return (
    <div className="pt-6">
      <SubjectBreadcrumb subjectName={subject.name} subjectHref={`/subject/${subject.id}`} current={breadcrumbCurrent} />
      <div className={`bg-gradient-to-l ${subject.color} rounded-3xl px-5 sm:px-6 py-7 text-center shadow-sm`}>
        <p className="text-4xl" aria-hidden>{subject.icon}</p>
        <h1 className="arabic-text font-extrabold text-3xl text-white mt-2">{subject.nameAr}</h1>
        <p className="text-white/85 text-sm mt-1">{subject.name} · {subject.code}</p>
        <p className="arabic-text text-white/90 font-bold mt-1">الامتحان {subject.examDate} ({subject.examTime})</p>
      </div>

      <p className="arabic-text text-center text-sm font-bold leading-relaxed mt-4 px-2">
        اللهم علمنا ما ينفعنا وانفعنا بما علمتنا وزدنا علماً ووفقنا لما تحب وترضى 🤲
        <span className="block text-primary mt-1">اللهم صلِّ وسلِّم وبارك على سيدنا محمد وعلى آله وصحبه أجمعين</span>
      </p>

      {!content ? (
        <p className="arabic-text text-center text-muted-foreground py-16">⏳ جاري التحميل…</p>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex gap-1.5 mt-5" role="tablist" aria-label="أقسام المادة">
            {TABS.filter(t => !(t.key === "doctor" && !hasDoctorRevision) && !(t.key === "visual" && !content.visualSummaries?.length)).map(t => (
              <button key={t.key} onClick={() => setTab(t.key)} role="tab" aria-selected={tab === t.key} aria-current={tab === t.key ? "page" : undefined}
                className={`arabic-text min-h-11 px-3 py-2 rounded-xl text-sm font-bold transition-colors ${tab === t.key ? "bg-primary text-primary-foreground ring-2 ring-primary/40" : "bg-muted text-muted-foreground hover:text-foreground"}`}>
                <span aria-hidden>{t.icon}</span> {subject.id === "health-assessment" && t.key === "exam" ? "تدريب وامتحان" : t.label}{tab === t.key ? " · أنت هنا" : ""}
              </button>
            ))}
          </div>
          <p className="arabic-text text-sm text-muted-foreground bg-muted/60 border border-border rounded-xl px-4 py-2.5 mt-3 leading-relaxed">
            👉 {subject.id === "health-assessment" && tab === "exam" ? "اختار تدريب من غير وقت وتصحيح فوري، أو امتحان بوقت تختاره بنفسك؛ أول 3 محاولات امتحان بنماذج مختلفة من غير تداخل." : TAB_HINTS[tab]}
          </p>

          <div key={`${tab}-${topicId ?? "all"}`} className="tab-panel">
          {tab === "overview" && (
            <div className="mt-5 space-y-3">
              <div className="bg-card border border-border rounded-2xl px-5 py-4">
                <p className="arabic-text font-bold">ℹ️ عن المادة وطريقة المذاكرة</p>
                <p className="arabic-text leading-relaxed text-sm text-muted-foreground mt-1">{content.overviewAr}</p>
              </div>
              {content.visualSummaries?.length ? (
                <button onClick={() => setTab("visual")}
                  className="w-full text-center bg-gradient-to-l from-teal-600 to-sky-600 text-white rounded-2xl px-5 py-4 font-bold shadow-sm hover:opacity-95 transition-opacity">
                  <span className="arabic-text block">🖼️ ملخصات بصرية ({content.visualSummaries.length} صور) — دوس تشوفها</span>
                </button>
              ) : null}
<TopicList subjectId={subject.id} content={content} onOpen={id => go("topics", id)} showQuestionCount />
              <p className="arabic-text text-xs text-muted-foreground leading-relaxed">
                {subject.id === "health-assessment"
                  ? "ملحوظة: أسئلة الموضوعات تدريب من المحاضرات، أما التدريب والامتحان فأسئلتهما من سجلات MCQ المتحققة في مراجعة الدكتور وبنك الأسئلة بس؛ الامتحان 3 نماذج مختلفة من غير تداخل."
                  : hasDoctorRevision
                  ? "ملحوظة: أسئلة الموضوعات والامتحان المتوقع تدريب من المحاضرات، وأسئلة «مراجعة الدكتور» لوحدها من ملفات مراجعة الدكتور وبنك الأسئلة فقط — مش مخلوطين ببعض."
                  : "ملحوظة: أسئلة الموضوعات والامتحان المتوقع تدريب من المحاضرات. المادة دي مفيهاش مراجعة دكتور، فمفيش قسم باسمها — هيتضاف بس لو نزلت مراجعة حقيقية."}
              </p>
            </div>
          )}

          {tab === "visual" && content.visualSummaries?.length ? (
            <div className="mt-5 space-y-6">
              <div className="bg-card border border-border rounded-2xl px-5 py-4 text-center">
                <p className="arabic-text font-bold">🖼️ ملخصات بصرية للامتحان</p>
                <p className="arabic-text text-sm text-muted-foreground mt-1 leading-relaxed">
                  كل صورة ملخصة موضوع من المحاضرات، إنجليزي وترجمة عربي وصندوق «لازم تحفظ».
                  دوس على أي صورة عشان تكبرها وتقراها براحتك، واحفظها على موبايلك لليلة الامتحان.
                </p>
              </div>
              {content.visualSummaries.map(v => (
                <figure key={v.src} className="bg-card border border-border rounded-2xl p-3 shadow-sm">
                  <a href={v.src} target="_blank" rel="noopener noreferrer" aria-label={`تكبير صورة ${v.title}`}>
                    <img src={v.src} alt={v.title} loading="lazy" decoding="async"
                      className={`w-full h-auto rounded-xl bg-white ${v.orientation === "portrait" ? "max-w-xl mx-auto" : ""}`} />
                  </a>
                  <figcaption className="px-2 pt-3 pb-1">
                    <span className="font-bold block">{v.title}</span>
                    <span className="arabic-text block text-sm text-muted-foreground leading-relaxed mt-1">{v.captionAr}</span>
                    <a href={v.src} target="_blank" rel="noopener noreferrer" className="arabic-text inline-block mt-2 text-sm font-bold text-primary hover:underline">🔍 افتحها بحجمها الكامل</a>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : null}

          {tab === "topics" && (
            topic ? (
              <div className="mt-5">
                <div className="arabic-text flex flex-wrap gap-x-4 gap-y-2 font-bold">
                  <button onClick={() => setTopicId(null)} className="text-primary hover:underline">→ قائمة المحاضرات والموضوعات</button>
                  <button onClick={() => setTab("overview")} className="text-primary hover:underline">قائمة المادة</button>
                  <Link href="/" className="text-primary hover:underline">قائمة المواد</Link>
                </div>
                {topicNav?.sourceLabel && <p className="text-xs font-extrabold text-primary mt-4">{topicNav.sourceLabel} · {subject.name}</p>}
                <h2 className="arabic-text font-extrabold text-2xl mt-2"><span aria-hidden>{topic.icon}</span> {topicNav?.arabicTitle}</h2>
                <p className="text-sm text-muted-foreground mt-0.5">{topicNav?.title}</p>
                <div className="grid grid-cols-3 gap-1.5 mt-5" role="tablist" aria-label="أقسام المحاضرة أو الموضوع">
                  {[
                    { key: "map", label: "الخريطة والشرح" },
                    { key: "confusion", label: "حاجات بتلغبط كتير" },
                    { key: "questions", label: "الأسئلة" },
                  ].map(section => (
                    <button key={section.key} onClick={() => setTopicSection(section.key)} role="tab"
                      aria-selected={topicSection === section.key} aria-current={topicSection === section.key ? "page" : undefined}
                      className={`arabic-text min-h-11 px-2 py-2 rounded-xl text-sm font-bold ${topicSection === section.key ? "bg-primary text-primary-foreground ring-2 ring-primary/40" : "bg-muted text-muted-foreground hover:text-foreground"}`}>
                      {section.label}{topicSection === section.key ? " · أنت هنا" : ""}
                    </button>
                  ))}
                </div>
                <div key={topicSection} className="tab-panel mt-5">
                  {topicSection === "map" && (
                    <>
                      <h3 className="arabic-text font-bold mb-3">🗺️ الخريطة الذهنية والشرح</h3>
                      <MindMapSection nodes={topic.mindMap} />
                    </>
                  )}
                  {topicSection === "confusion" && (
                    <>
                      <h3 className="arabic-text font-bold mb-3">⚡ حاجات بتلغبط كتير</h3>
                      <ConfusionSection tables={topic.confusionTables} color={topic.color} />
                    </>
                  )}
                  {topicSection === "questions" && (
                    <>
                      <h3 className="arabic-text font-bold mb-3">📝 أسئلة تدريب</h3>
                      <QuizSection mcqs={topic.mcqs} matching={topic.matching} fills={topic.fillBlanks} />
                    </>
                  )}
                </div>
              </div>
            ) : (
<div className="mt-5"><TopicList subjectId={subject.id} content={content} onOpen={setTopicId} /></div>
            )
          )}

          {tab === "doctor" && hasDoctorRevision && (
            <DoctorRevision content={content} />
          )}

          {tab === "revision" && (
            <div className="mt-5 space-y-4">
              {content.finalRevision.map((s, i) => (
                <details key={i} className="bg-card border border-border rounded-2xl px-5 py-4" open={i === 0}>
                  <summary className="cursor-pointer list-none"><span className="arabic-text font-extrabold text-base">{s.titleAr}</span> <span className="arabic-text text-primary text-xs font-bold">· دوس يفتح ▾</span> <span className="block text-xs text-muted-foreground mt-0.5">{s.title}</span></summary>
                  <ul className="mt-3 space-y-2.5">
                    {s.points.map((p, j) => (
                      <li key={j}>
                        <span className="font-medium">{p.en}</span>
                        <span className="arabic-text block text-sm text-muted-foreground">{p.ar}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          )}

          {tab === "flashcards" && <Flashcards content={content} />}
          {tab === "exam" && (subject.id === "health-assessment" ? <HealthAssessmentTimedExam /> : <TimedExam content={content} />)}
          </div>
        </>
      )}

      <div className="arabic-text flex flex-wrap gap-x-5 gap-y-2 mt-8 font-bold">
        <button onClick={() => setTab("overview")} className="text-primary hover:underline">قائمة المادة</button>
        <Link href="/" className="text-primary hover:underline">قائمة المواد</Link>
      </div>
    </div>
  );
}

function TopicList({ subjectId, content, onOpen, showQuestionCount = false }: {
  subjectId: string;
  content: SubjectContent;
  onOpen: (id: number) => void;
  showQuestionCount?: boolean;
}) {
  return (
    <div className="space-y-6">
      {groupedTopics(subjectId, content.topics).map(group => (
        <section key={group.name} aria-label={group.name}>
          <h3 className="arabic-text font-extrabold text-lg mb-3">{group.name}</h3>
          <div className="space-y-3">
            {group.topics.map(({ topic: t, nav }) => (
              <button key={t.id} onClick={() => onOpen(t.id)}
                className="w-full text-left bg-card border border-border rounded-2xl px-5 py-4 hover:border-primary transition-colors">
                {nav.sourceLabel && <span className="block text-xs font-extrabold text-primary mb-1">{nav.sourceLabel}</span>}
                <span className="text-xl mr-2" aria-hidden>{t.icon}</span>
                <span className="font-bold">{nav.title}</span>
                <span className="arabic-text block text-sm text-muted-foreground mt-1">
                  {nav.arabicTitle}{showQuestionCount ? ` · ${t.mcqs.length} سؤال تدريب` : ""}
                </span>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function DoctorRevision({ content }: { content: SubjectContent }) {
  const sections = content.doctorRevision ?? [];
  const [filter, setFilter] = useState<string>("all");
  const total = sections.reduce((n, s) => n + s.questions.length, 0);
  const given = sections.reduce((n, s) => n + s.questions.filter(q => q.answerGiven).length, 0);
  const shown = filter === "all" ? sections : sections.filter(s => s.title === filter);
  return (
    <div className="mt-5">
      <div className="bg-card border border-border rounded-2xl px-5 py-4 text-center">
        <p className="arabic-text font-bold">⭐ مراجعة الدكتور فقط{total > 0 ? `: ${total} سؤال تفاعلي` : ""}</p>
        <p className="arabic-text text-sm text-muted-foreground mt-1 leading-relaxed">
          {content.doctorEmphasisSourceAr
            ? <>{content.doctorEmphasisSourceAr} من غير أي سؤال أو نقطة متوقعة مخلوطة فيها.</>
            : <>الأسئلة دي من ملفات مراجعة الدكتور وبنك الأسئلة على الـ LMS بس، من غير أي سؤال متوقع مخلوط فيها.</>}
          {given > 0 && <> الإجابات المكتوبة في الملف نفسه متعلمة «الإجابة من الملف» ({given})،</>}
          {total > 0 && <> والباقي إجابته مستنتجة من المحاضرات ومتعلمة «إجابة مستنتجة» عشان تبقى عارف الفرق.
          أسئلة الـ Matching اتحولت لاختيار من متعدد بنفس الاختيارات الأصلية.</>}
        </p>
      </div>
      {content.doctorEmphasis?.length ? (
        <div className="mt-5 space-y-4">
          <h3 className="arabic-text font-extrabold">🎯 النقاط اللي الدكتور أكّد عليها في المراجعة</h3>
          {content.doctorEmphasis.map((s, i) => (
            <details key={i} className="bg-card border border-border rounded-2xl px-5 py-4" open={i === 0}>
              <summary className="font-bold cursor-pointer list-none">{s.title} <span className="arabic-text text-primary text-xs font-bold">· دوس يفتح ▾</span> <span className="arabic-text text-muted-foreground text-sm">· {s.titleAr}</span></summary>
              <ul className="mt-3 space-y-2.5">
                {s.points.map((p, j) => (
                  <li key={j}>
                    <span className="font-medium">{p.en}</span>
                    <span className="arabic-text block text-sm text-muted-foreground">{p.ar}</span>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      ) : null}
      {total > 0 && (
      <div className="flex flex-wrap gap-1.5 mt-4">
        <button onClick={() => setFilter("all")}
          className={`arabic-text px-3 py-1.5 rounded-full text-xs font-bold ${filter === "all" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
          الكل ({total})
        </button>
        {sections.map(s => (
          <button key={s.title} onClick={() => setFilter(s.title)}
            className={`arabic-text px-3 py-1.5 rounded-full text-xs font-bold ${filter === s.title ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
            {s.titleAr} ({s.questions.length})
          </button>
        ))}
      </div>
      )}
      {shown.map(section => (
        <div key={section.title} className="mt-6">
          <h3 className="font-extrabold">{section.title}</h3>
          <p className="arabic-text text-sm text-muted-foreground">{section.titleAr} · المصدر: {section.source} · {section.questions.length} سؤال</p>
          <div className="space-y-4 mt-3">
            {section.questions.map((q, i) => <DoctorQuestion key={q.id} q={q} idx={i} />)}
          </div>
        </div>
      ))}
    </div>
  );
}

function DoctorQuestion({ q, idx }: { q: NonNullable<SubjectContent["doctorRevision"]>[number]["questions"][number]; idx: number }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const isMcq = q.options.length > 0 && q.correct >= 0;
  const answered = isMcq ? selected !== null : revealed;
  return (
    <div className="border border-border rounded-xl p-4 bg-card">
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">{q.kind}</span>
        <span className="arabic-text text-xs font-bold px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{q.source}</span>
        <span className={`arabic-text text-xs font-bold px-2 py-0.5 rounded-full ${q.answerGiven ? "bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300" : "bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300"}`}>
          {q.answerGiven ? "الإجابة من الملف" : "إجابة مستنتجة من المحاضرة"}
        </span>
      </div>
      <p className="font-medium text-sm mb-3"><span className="text-primary font-bold mr-2">Q{idx + 1}.</span>{q.question}</p>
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
                <span className="font-bold mr-2">{String.fromCharCode(65 + oi)}.</span>{opt}
                {answered && oi === q.correct && <span className="ml-2">✅</span>}
                {answered && oi === selected && oi !== q.correct && <span className="ml-2">❌</span>}
              </div>
            );
          })}
        </div>
      ) : (
        !revealed && (
          <button onClick={() => setRevealed(true)}
            className="arabic-text px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors">
            👁️ شوف الإجابة
          </button>
        )
      )}
      {answered && (
        <div className={`mt-3 p-3 rounded-lg text-sm ${isMcq && selected !== q.correct
          ? "bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-700 text-red-800 dark:text-red-300"
          : "bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-700 text-green-800 dark:text-green-300"}`}>
          {isMcq ? (selected === q.correct ? "✅ Correct! " : "❌ Wrong. ") : "✅ "}
          <span className="font-bold">Correct Answer: {isMcq ? q.options[q.correct] : q.answerText}</span>
          {q.explanation && <p className="mt-2">{q.explanation}</p>}
          {q.explanationAr && <p className="arabic-text mt-2 leading-relaxed">{q.explanationAr}</p>}
        </div>
      )}
    </div>
  );
}


function Flashcards({ content }: { content: SubjectContent }) {
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = content.flashcards[i];
  if (!card) return null;
  return (
    <div className="mt-5 max-w-md mx-auto text-center">
      <p className="arabic-text text-sm text-muted-foreground">{i + 1} / {content.flashcards.length}</p>
      <button onClick={() => setFlipped(f => !f)}
        className="w-full min-h-56 bg-card border border-border rounded-3xl px-6 py-8 mt-3 shadow-sm">
        {card.image && !flipped && <img src={card.image} alt="" className="mx-auto h-28 object-contain bg-white rounded-xl p-2" loading="lazy" />}
        <span className="block text-2xl font-extrabold mt-2">{flipped ? card.back : card.front}</span>
        <span className="arabic-text block text-muted-foreground mt-2">{flipped ? card.backAr : card.frontAr}</span>
        <span className="arabic-text block text-xs text-muted-foreground mt-4">اضغط عشان تقلب الكارت</span>
      </button>
      <div className="flex justify-between mt-4">
        <button className="arabic-text font-bold text-primary" onClick={() => { setI((i - 1 + content.flashcards.length) % content.flashcards.length); setFlipped(false); }}>→ اللي قبله</button>
        <button className="arabic-text font-bold text-primary" onClick={() => { setI((i + 1) % content.flashcards.length); setFlipped(false); }}>اللي بعده ←</button>
      </div>
    </div>
  );
}

function TimedExam({ content: rawContent }: { content: SubjectContent }) {
  const content = { ...rawContent, expectedExam: shuffledAll(rawContent.expectedExam) };
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [left, setLeft] = useState(content.examMinutes * 60);
  const timer = useRef<number | null>(null);
  const celebratedRef = useRef(false);

  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); }, []);
  const score = useMemo(
    () => content.expectedExam.filter(q => answers[q.id] === q.correct).length,
    [answers, content],
  );

  function start() {
    celebratedRef.current = false;
    setStarted(true); setSubmitted(false); setAnswers({}); setLeft(content.examMinutes * 60);
    if (timer.current) window.clearInterval(timer.current);
    timer.current = window.setInterval(() => setLeft(s => {
      if (s <= 1) { if (timer.current) window.clearInterval(timer.current); setSubmitted(true); return 0; }
      return s - 1;
    }), 1000);
  }
  function submit() {
    if (timer.current) window.clearInterval(timer.current);
    setSubmitted(true);
  }

  useEffect(() => {
    if (!submitted || celebratedRef.current) return;
    celebratedRef.current = true;
    celebrateSmall();
  }, [submitted]);

  if (!started) return (
    <div className="mt-5 bg-card border border-border rounded-2xl px-5 py-6 text-center">
      <p className="arabic-text font-bold text-lg">⏱️ امتحان متوقع: {content.expectedExam.length} سؤال في {content.examMinutes} دقيقة</p>
      <p className="arabic-text text-muted-foreground mt-2">أسئلة تدريب متوقعة من المنهج، مش أسئلة الدكتور.</p>
      <button onClick={start} className="arabic-text mt-4 px-6 py-2.5 rounded-xl font-bold bg-primary text-primary-foreground">ابدأ الامتحان</button>
    </div>
  );

  return (
    <div className="mt-5">
      <div className={`sticky top-2 z-10 rounded-xl px-4 py-2.5 shadow-sm ${left < 300 ? "bg-red-600 text-white" : "bg-muted"}`}>
        <p className="text-center font-extrabold">
          ⏱️ {String(Math.floor(left / 60)).padStart(2, "0")}:{String(left % 60).padStart(2, "0")}
        </p>
        <ExamProgress
          answered={Object.keys(answers).length}
          total={content.expectedExam.length}
          label="جاوبت"
          className="mt-1.5"
        />
      </div>
      {submitted && (
        <p className="celebration-pop arabic-text text-center font-extrabold text-xl mt-4">
          نتيجتك: {score} / {content.expectedExam.length} {score >= content.expectedExam.length * 0.85 ? "🌟 ممتاز" : score >= content.expectedExam.length * 0.6 ? "👍 كويس، راجع الغلط" : "💪 راجع الغلط وحاول تاني"}
        </p>
      )}
      <div className="space-y-4 mt-4">
        {content.expectedExam.map((q, qi) => (
          <div key={q.id} className="bg-card border border-border rounded-2xl px-5 py-4">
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
                <p>{q.explanation}</p>
                {q.explanationAr && <p className="arabic-text text-muted-foreground mt-1 leading-relaxed">{q.explanationAr}</p>}
              </div>
            )}
          </div>
        ))}
      </div>
      {!submitted
        ? <button onClick={submit} className="arabic-text w-full mt-5 py-3 rounded-xl font-bold bg-primary text-primary-foreground">سلّم الامتحان</button>
        : <button onClick={start} className="arabic-text w-full mt-5 py-3 rounded-xl font-bold bg-primary text-primary-foreground">حاول تاني</button>}
    </div>
  );
}
