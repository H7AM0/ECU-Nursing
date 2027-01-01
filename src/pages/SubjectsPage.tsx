import { Link } from "wouter";
import { subjects } from "../data/subjects";

/*
 * Landing page of ECU-Nursing: pick your subject first,
 * then the same study experience as the Applied Nutrition site
 * (course map → lectures → doctor revision → final revision → timed exam).
 */
export default function SubjectsPage() {
  return (
    <div className="pt-8">
      <header className="text-center">
        <p className="text-4xl" aria-hidden>🎓</p>
        <h1 className="font-extrabold text-2xl sm:text-3xl text-foreground mt-2">
          ECU Nursing
        </h1>
        <p className="arabic-text text-muted-foreground mt-2 max-w-xl mx-auto leading-relaxed">
          موقع مراجعة لطلبة تمريض ECU — اختار مستواك ومادتك وابدأ على طول.
        </p>

        <div className="salah-card block w-full max-w-lg mx-auto mt-5 text-center rounded-2xl">
          <span className="salah-card-inner block px-6 py-5">
            <span className="arabic-text block text-base font-bold text-blue-800 dark:text-blue-300 leading-relaxed">
              اللهم علّمنا ما ينفعنا، وانفعنا بما علّمتنا، وزدنا علمًا،
              واجعل هذا العلم حجةً لنا لا علينا، ووفّقنا لما تحب وترضى 🤲
            </span>
            <span className="block text-sm text-blue-700 dark:text-blue-400 mt-2 font-semibold">
              ﷺ لا تنسوا الصلاة على النبي ﷺ
            </span>
          </span>
        </div>
      </header>

      <div className="grid gap-3 sm:grid-cols-3 mt-8 text-center rise-in" style={{animationDelay:"80ms"}}>
        {[["🗺️","١ · افهم المنهج","خريطة منهج ومحاضرات مترجمة بالعربي"],["⭐","٢ · راجع مع الدكتور","أسئلة مراجعة الدكتور بس، بتصحيح فوري"],["⏱️","٣ · اختبر نفسك","امتحان متوقع بمؤقت وتقرير أخطاء"]].map(([i,h,d])=>(
          <div key={h} className="step-card bg-card border border-border rounded-2xl px-4 py-4">
            <p className="text-2xl" aria-hidden>{i}</p>
            <p className="arabic-text font-bold text-foreground mt-1">{h}</p>
            <p className="arabic-text text-sm text-muted-foreground mt-1">{d}</p>
          </div>
        ))}
      </div>
      <p className="arabic-text text-center text-sm font-semibold text-foreground mt-4">⏰ وقتك ضيق؟ ادخل مادتك ← مراجعة الدكتور ⭐ ← امتحان بمؤقت</p>

      {([1,2] as const).map(level => (
      <section key={level}>
      <h2 className="arabic-text font-bold text-lg text-foreground mt-10 mb-3">
        {level===1 ? "📚 مستوى أول" : "📚 مستوى تاني"}
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {subjects.filter(s=>s.level===level).map((s,idx) => (
          <Link
            key={s.id}
            href={s.href}
            className="subject-card rise-in group block bg-card border border-border rounded-2xl overflow-hidden shadow-sm"
            style={{animationDelay:`${120+idx*90}ms`}}
          >
            <div className={`bg-gradient-to-l ${s.color} px-5 py-4 flex items-center gap-3`}>
              <span className="subject-icon text-3xl" aria-hidden>{s.icon}</span>
              <span className="min-w-0">
                <span className="block font-bold text-white leading-tight">{s.name}</span>
                <span className="arabic-text block text-white/85 text-sm">{s.nameAr} · {s.code}</span>
              </span>
              <span className={`ms-auto shrink-0 text-xs font-bold px-2.5 py-1 rounded-full ${
                s.status === "ready"
                  ? "bg-white text-emerald-700"
                  : "bg-black/25 text-white"
              }`}>
                {s.status === "ready" ? "✅ جاهزة" : "⏳ قريبًا"}
              </span>
            </div>
            <div className="px-5 py-4">
              <p className="arabic-text text-sm text-foreground font-semibold">
                📅 الامتحان: {s.examDate} · {s.examTime}
              </p>
              <p className="arabic-text text-sm text-muted-foreground mt-1">{s.noteAr}</p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {s.questionTypesAr.map(q => (
                  <span key={q} className="arabic-text text-xs font-semibold bg-muted text-foreground/80 border border-border px-2 py-1 rounded-full">{q}</span>
                ))}
              </div>
              <p className="arabic-text text-sm font-bold text-primary mt-3 group-hover:underline">
                {s.status === "ready" ? "ادخل المادة ←" : "شوف التفاصيل ←"}
              </p>
            </div>
          </Link>
        ))}
      </div>
      </section>
      ))}

      
      <section className="mt-12">
        <h2 className="arabic-text font-bold text-lg text-foreground mb-1">🖼️ ملخصات بصرية للامتحان</h2>
        <p className="arabic-text text-sm text-muted-foreground mb-4">إنفوجرافيك سريع لأهم البصمجة — دوس على الصورة تكبر.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {[["images/infographics/biochem-enzymes.webp","Biochemistry — Enzymes"],["images/infographics/nutrition-hormones.webp","Applied Nutrition — Obesity Hormones"],["images/infographics/chinese-radicals.webp","Chinese — Radicals بصمجة"],["images/infographics/health-vitals.webp","Health Assessment — Vital Signs"]].map(([src,alt])=>(
            <a key={src} href={src} target="_blank" rel="noreferrer" className="subject-card block bg-card border border-border rounded-2xl overflow-hidden">
              <img src={src} alt={alt} loading="lazy" className="w-full h-auto" />
              <p className="arabic-text text-sm font-bold text-foreground px-4 py-3">{alt}</p>
            </a>
          ))}
        </div>
      </section>
      <div className="text-center mt-10 bg-card border border-border rounded-2xl px-5 py-6">
        <p className="arabic-text font-bold text-foreground">📢 ملفات المراجعة والتحديثات على تيليجرام</p>
        <p className="arabic-text text-sm text-muted-foreground mt-1">
          كل مادة بتتجهز قبل امتحانها، والإعلان بينزل على القناة أول ما تخلص.
        </p>
        <a
          href="https://t.me/ecu_nursing"
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-4 px-5 py-2.5 rounded-xl text-sm font-bold bg-[#0077b5] text-white hover:bg-[#00669c] transition-colors"
        >
          📢 Join ECU Nursing Telegram Channel
        </a>
      </div>
    </div>
  );
}
