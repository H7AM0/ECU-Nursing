import { Link } from "wouter";
import { subjects } from "../data/subjects";
import Logo from "../components/Logo";

/*
 * Landing page of ECU-Nursing: pick your subject first,
 * then the same study experience as the Applied Nutrition site
 * (course map → lectures → doctor revision → final revision → timed exam).
 */
export default function SubjectsPage() {
  return (
    <div className="pt-6">
      <header className="text-center">
        <div className="flex justify-center"><Logo size={72} /></div>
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
              لا تنسوا الصلاة على النبي صلى الله عليه وسلم
            </span>
          </span>
        </div>
      </header>

      <p className="arabic-text text-center text-sm font-bold text-muted-foreground mt-6 leading-relaxed">
        الطريقة: <span className="text-foreground">١ اختار مادتك</span> ← <span className="text-foreground">٢ ذاكر الموضوعات والصور</span> ← <span className="text-foreground">٣ حل أسئلة وامتحان تدريبي</span>
      </p>

      <p className="arabic-text text-center text-sm font-bold mt-6"><span className="inline-block bg-red-600/15 text-red-500 dark:text-red-300 border border-red-500/30 rounded-full px-4 py-1.5">⏰ أقرب امتحان: Biochemistry وApplied Nutrition — الأحد 3 يناير</span></p>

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
            style={{animationDelay:`${Math.min(idx, 3) * 40}ms`}}
          >
            <div className={`bg-gradient-to-l ${s.color} px-5 py-4 flex items-center gap-3`}>
              <span className="subject-icon text-3xl" aria-hidden>{s.icon}</span>
              <span className="min-w-0">
                <span className="arabic-text block font-extrabold text-lg text-white leading-tight">{s.nameAr}</span>
                <span className="block text-white/85 text-xs mt-0.5">{s.name} · {s.code}</span>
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
              <p className="arabic-text text-sm font-bold text-primary mt-3 group-hover:underline">
                {s.status === "ready" ? "ادخل المادة ←" : "شوف التفاصيل ←"}
              </p>
            </div>
          </Link>
        ))}
      </div>
      </section>
      ))}

      
      <p className="text-center mt-10">
        <a href="https://t.me/ecu_nursing" target="_blank" rel="noopener noreferrer"
          className="arabic-text inline-flex min-h-11 items-center px-5 py-2.5 rounded-xl text-sm font-bold bg-[#0077b5] text-white hover:bg-[#00669c] transition-colors">
          📢 ملفات المراجعة والتحديثات على تيليجرام
        </a>
      </p>
    </div>
  );
}
