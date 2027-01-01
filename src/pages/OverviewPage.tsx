import { useEffect, useRef } from "react";
import { Link } from "wouter";
import SubjectBreadcrumb from "../components/SubjectBreadcrumb";

/*
 * Course Map (خريطة المنهج) — the big picture before any revision.
 * A student who knows nothing walks the course story in order:
 * first the nutrients themselves (الأساسيات), then what happens
 * when food meets disease (أمراض وعلاج غذائي). Each lecture gets
 * its own colour so the eye can tell them apart at a glance.
 * Content is distilled from the lecture mind maps / extracted
 * lecture files — one line idea + the concepts that matter.
 */

interface OverviewLecture {
  id: number;
  title: string;
  arabicTitle: string;
  icon: string;
  /** Distinct accent colour for this lecture (hex). */
  color: string;
  /** الفكرة في سطر */
  idea: string;
  concepts: string[];
  /** هتحتاجها في */
  neededIn: string;
  neededTo: string;
}

const basics: OverviewLecture[] = [
  {
    id: 1, title: "Carbohydrates", arabicTitle: "الكربوهيدرات", icon: "🍞", color: "#f59e0b",
    idea: "مصدر الطاقة الأساسي للجسم — من السكريات البسيطة لحد النشا والألياف، وإزاي الجسم بيهضمها ويخزنها.",
    concepts: ["6 classes of nutrients", "Simple vs complex", "Glycemic index", "Fiber & glycogen"],
    neededIn: "أسئلة السكري والسمنة في مراجعة الدكتور", neededTo: "/doctor-revision",
  },
  {
    id: 2, title: "Fats (Lipids)", arabicTitle: "الدهون", icon: "🥑", color: "#f97316",
    idea: "الدهون مش عدو — هي طاقة مركزة وحماية وبناء، بس نوعها وكميتها بيفرقوا بين الصحة والمرض.",
    concepts: ["Saturated vs unsaturated", "Fatty acids & glycerol", "Cholesterol", "LDL / HDL"],
    neededIn: "تصلب الشرايين وأمراض القلب", neededTo: "/lecture/6",
  },
  {
    id: 3, title: "Proteins", arabicTitle: "البروتينات", icon: "🥩", color: "#ef4444",
    idea: "حجر البناء: كل خلية وإنزيم وهرمون تقريباً مصنوع من بروتين، ووحدته الأحماض الأمينية.",
    concepts: ["Amino acids (8 essential)", "Nitrogen balance", "Complete vs incomplete", "Kwashiorkor & marasmus"],
    neededIn: "الأنيميا وأمراض الكبد والكلى", neededTo: "/lecture/9",
  },
  {
    id: 4, title: "Vitamins & Minerals", arabicTitle: "الفيتامينات والمعادن", icon: "💊", color: "#22c55e",
    idea: "كميات صغيرة بتأثير ضخم — نقص أي فيتامين أو معدن بيعمل مرض معروف باسمه.",
    concepts: ["Water vs fat soluble", "Deficiency diseases", "Iron, calcium, sodium", "DRI / RDA"],
    neededIn: "الأنيميا وضغط الدم في المراجعة النهائية", neededTo: "/revision",
  },
];

const diseases: OverviewLecture[] = [
  {
    id: 5, title: "Diabetes Mellitus", arabicTitle: "مرض السكري", icon: "🩸", color: "#3b82f6",
    idea: "لما الإنسولين يقل أو الجسم ما يستجيبش له، السكر يعلى في الدم — والأكل هو أول علاج.",
    concepts: ["Insulin & glucagon", "Type 1 vs Type 2", "Carb counting", "Insulin types"],
    neededIn: "أكبر جزء تطبيقي في أسئلة الدكتور", neededTo: "/doctor-revision",
  },
  {
    id: 6, title: "Atherosclerosis", arabicTitle: "تصلب الشرايين", icon: "🫀", color: "#f43f5e",
    idea: "تراكم الدهون على جدار الشريان بيضيّقه لحد ما يقفل — والوقاية تبدأ من الطبق.",
    concepts: ["Plaque formation", "LDL ↑ / HDL ↓", "Risk factors", "AHA dietary guidance"],
    neededIn: "أسئلة الدهون والكوليسترول", neededTo: "/lecture/2",
  },
  {
    id: 7, title: "Hypertension", arabicTitle: "ارتفاع ضغط الدم", icon: "💓", color: "#a855f7",
    idea: "القاتل الصامت — الملح والوزن والدهون بيرفعوه، ونظام DASH بينزّله.",
    concepts: ["Systolic / diastolic", "Sodium limit", "DASH diet", "Silent killer"],
    neededIn: "سؤال الصوديوم المشهور في مراجعة الدكتور", neededTo: "/doctor-revision",
  },
  {
    id: 8, title: "Peptic Ulcer & Gallbladder", arabicTitle: "قرحة المعدة وأمراض المرارة", icon: "🩺", color: "#14b8a6",
    idea: "حمض المعدة لما يهاجم بطانتها يعمل قرحة، وحصوات المرارة بتوجع مع الدهون — والأكل بيهدّي الاتنين.",
    concepts: ["HCl & mucosa", "H. pylori", "Gallstones", "Low-fat diet"],
    neededIn: "جزء القرحة والمرارة في مراجعة الدكتور", neededTo: "/doctor-revision",
  },
  {
    id: 9, title: "Anemia", arabicTitle: "الأنيميا", icon: "🩸", color: "#ec4899",
    idea: "مش مرض لوحدها، دي علامة — نقص الهيموجلوبين يعني أكسجين أقل واصل لكل الجسم.",
    concepts: ["Hemoglobin & ferritin", "Iron deficiency", "B12 & folate", "RBC life span 120 days"],
    neededIn: "أسئلة الحديد والفيتامينات", neededTo: "/lecture/4",
  },
  {
    id: 10, title: "Liver Disease", arabicTitle: "أمراض الكبد", icon: "🧬", color: "#10b981",
    idea: "الكبد مصنع الجسم الكيميائي — لما يتعب، البروتين والدهون والسكر كلهم يتأثروا.",
    concepts: ["Liver functions", "Fatty liver", "Albumin & clotting", "Protein in liver diet"],
    neededIn: "جزء الكبد الدهني في مراجعة الدكتور", neededTo: "/doctor-revision",
  },
  {
    id: 11, title: "Obesity", arabicTitle: "السمنة", icon: "⚖️", color: "#eab308",
    idea: "تراكم دهون زيادة بيفتح باب السكري والضغط والقلب — والعلاج بيبدأ بحساب الطاقة.",
    concepts: ["BMI classification", "Apple vs pear", "Energy calculation", "Hormones & appetite"],
    neededIn: "أول أسئلة مراجعة الدكتور (Q7–Q38)", neededTo: "/doctor-revision",
  },
];

/** Reveal-on-scroll: adds .revealed when the element enters view. */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = root.querySelectorAll(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach(el => el.classList.add("revealed"));
      return;
    }
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("revealed");
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.12 },
    );
    items.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

function LectureCard({ lec, index }: { lec: OverviewLecture; index: number }) {
  return (
    <article
      className="reveal overview-card relative bg-card border border-border rounded-2xl p-4 overflow-hidden"
      style={{ transitionDelay: `${(index % 2) * 90}ms` }}
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5" style={{ background: lec.color }} />
      <div className="flex items-center gap-3 mt-1">
        <span
          aria-hidden="true"
          className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-[22px]"
          style={{ background: `${lec.color}26` }}
        >
          {lec.icon}
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-extrabold tracking-wide" style={{ color: lec.color }}>
            {lec.id <= 4 ? `LECTURE ${lec.id}` : "مادة مساعدة منفصلة"}
          </p>
          <h4 className="font-bold text-foreground leading-tight">{lec.title}</h4>
          <p className="arabic-text text-xs text-muted-foreground">{lec.arabicTitle}</p>
        </div>
      </div>

      <p className="arabic-text text-sm text-foreground leading-relaxed mt-3">
        <b style={{ color: lec.color }}>الفكرة في سطر: </b>
        {lec.idea}
      </p>

      <ul className="flex flex-wrap gap-1.5 mt-3" aria-label="أهم المفاهيم">
        {lec.concepts.map(c => (
          <li key={c}
            className="text-[11px] font-semibold px-2 py-1 rounded-full border"
            style={{ borderColor: `${lec.color}66`, color: "hsl(var(--foreground))", background: `${lec.color}14` }}>
            {c}
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between gap-2 mt-4">
        <Link href={lec.neededTo} className="arabic-text text-xs font-semibold text-primary hover:underline">
          هتحتاجها في: {lec.neededIn} ←
        </Link>
        <Link href={`/lecture/${lec.id}`}
          className="flex-shrink-0 text-xs font-bold text-white px-3 py-1.5 rounded-lg transition-transform hover:-translate-y-0.5"
          style={{ background: lec.color }}>
          {lec.id <= 4 ? "ادخل المحاضرة" : "ادخل المادة المساعدة"}
        </Link>
      </div>
    </article>
  );
}

function GroupSection({ title, subtitle, color, lectures }: {
  title: string; subtitle: string; color: string; lectures: OverviewLecture[];
}) {
  return (
    <section className="relative">
      <div className="reveal flex items-center gap-3 mb-4">
        <span aria-hidden="true" className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: color }} />
        <div>
          <h3 className="arabic-text font-extrabold text-xl text-foreground leading-tight">{title}</h3>
          <p className="arabic-text text-xs text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {lectures.map((lec, i) => <LectureCard key={lec.id} lec={lec} index={i} />)}
      </div>
    </section>
  );
}

export default function OverviewPage() {
  const ref = useReveal();

  return (
    <div ref={ref} className="py-8 space-y-10">
      <SubjectBreadcrumb subjectName="Applied Nutrition" subjectHref="/applied-nutrition" current="خريطة المنهج" />
      {/* Hero */}
      <section className="text-center">
        <p className="text-4xl mb-2" aria-hidden="true">🗺️</p>
        <h1 className="arabic-text text-3xl sm:text-4xl font-extrabold text-foreground">
          خريطة المنهج <span className="text-primary">Course Map</span>
        </h1>
        <p className="arabic-text text-muted-foreground text-sm max-w-xl mx-auto mt-3 leading-relaxed">
          قبل ما تسمع أي مراجعة، خد فكرة عن الصورة الكبيرة: المنهج بيحكي قصة واحدة —
          الأول بنتعرف على العناصر الغذائية نفسها، وبعدين نشوف إزاي الأكل بيعالج أو بيسبب المرض.
        </p>
        <ol className="flex flex-wrap items-center justify-center gap-2 mt-5 text-sm font-bold">
          <li className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground">١ افهم الخريطة</li>
          <li aria-hidden="true" className="text-muted-foreground">←</li>
          <li className="px-3 py-1.5 rounded-full bg-muted text-foreground">٢ راجع مع الدكتور</li>
          <li aria-hidden="true" className="text-muted-foreground">←</li>
          <li className="px-3 py-1.5 rounded-full bg-muted text-foreground">٣ اختبر نفسك</li>
        </ol>
      </section>

      {/* Timeline: basics → diseases */}
      <div className="relative space-y-10 ps-4 sm:ps-6">
        <span aria-hidden="true"
          className="overview-line absolute top-2 bottom-2 start-0 w-[3px] rounded-full" />
        <GroupSection
          title="الأساسيات — العناصر الغذائية"
          subtitle="المحاضرات المرقمة ١–٤: إيه اللي بناكله وإزاي الجسم بيستخدمه"
          color="#22c55e"
          lectures={basics}
        />
        <GroupSection
          title="مواد مساعدة منفصلة — أمراض وعلاج غذائي"
          subtitle="لما الأكل يبقى جزء من المرض وجزء من العلاج"
          color="#3b82f6"
          lectures={diseases}
        />
      </div>

      {/* Next step */}
      <section className="reveal text-center bg-card border border-border rounded-2xl p-6">
        <p className="arabic-text font-bold text-foreground mb-1">خدت الفكرة؟ دلوقتي المراجعة هتبقى سهلة 🎯</p>
        <p className="arabic-text text-sm text-muted-foreground mb-4">
          ابدأ بأسئلة الدكتور اللي عليها نجمة ★، وبعدين المراجعة النهائية، واختم بامتحان بمؤقت.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Link href="/doctor-revision"
            className="px-5 py-2.5 bg-primary text-primary-foreground rounded-xl font-bold text-sm transition-transform hover:-translate-y-0.5">
            مراجعة الدكتور ★
          </Link>
          <Link href="/revision"
            className="px-5 py-2.5 bg-muted text-foreground rounded-xl font-bold text-sm transition-transform hover:-translate-y-0.5">
            Final Revision
          </Link>
          <Link href="/exam"
            className="px-5 py-2.5 bg-muted text-foreground rounded-xl font-bold text-sm transition-transform hover:-translate-y-0.5">
            Final Exam
          </Link>
        </div>
      </section>
    </div>
  );
}
