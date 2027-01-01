import { Link, useParams } from "wouter";
import { subjects } from "../data/subjects";

/** Placeholder for a subject whose content is not built yet. */
export default function SubjectSoonPage() {
  const { id } = useParams<{ id: string }>();
  const subject = subjects.find(s => s.id === id);

  if (!subject) {
    return (
      <div className="text-center py-16">
        <p className="arabic-text text-muted-foreground">المادة دي مش موجودة.</p>
        <Link href="/" className="arabic-text inline-block mt-4 font-bold text-primary hover:underline">
          ← ارجع لكل المواد
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-10 max-w-xl mx-auto text-center">
      <div className={`bg-gradient-to-l ${subject.color} rounded-3xl px-6 py-8 shadow-sm`}>
        <p className="text-5xl" aria-hidden>{subject.icon}</p>
        <h1 className="font-extrabold text-2xl text-white mt-3">{subject.name}</h1>
        <p className="arabic-text text-white/85 mt-1">{subject.nameAr} · {subject.code}</p>
      </div>

      <div className="bg-card border border-border rounded-2xl px-6 py-6 mt-5">
        <p className="arabic-text font-bold text-foreground text-lg">⏳ المادة دي لسه بتتجهز</p>
        <p className="arabic-text text-muted-foreground mt-2 leading-relaxed">
          الامتحان {subject.examDate} ({subject.examTime}). هنجهزها بنفس نظام
          Applied Nutrition: خريطة منهج، محاضرات مترجمة، مراجعة الدكتور
          وأسئلة تدريب على أنواع الأسئلة اللي الدكتور أكد عليها، وامتحان بمؤقت.
        </p>
        <p className="arabic-text text-muted-foreground mt-2">
          تابع قناة تيليجرام عشان تعرف أول ما تنزل 👇
        </p>
        <a
          href="https://t.me/ecu_nursing"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 px-5 py-2.5 rounded-xl text-sm font-bold bg-[#0077b5] text-white hover:bg-[#00669c] transition-colors"
        >
          📢 ECU Nursing على تيليجرام
        </a>
      </div>

      <Link href="/" className="arabic-text inline-block mt-6 font-bold text-primary hover:underline">
        ← ارجع لكل المواد
      </Link>
    </div>
  );
}
