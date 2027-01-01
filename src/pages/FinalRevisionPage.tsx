import { useState } from "react";
import SubjectBreadcrumb from "../components/SubjectBreadcrumb";
import { revisionSections } from "../data/revisionData";

const colorBg: Record<string, string> = {
  blue: "bg-blue-600", green: "bg-green-600", purple: "bg-purple-600",
  orange: "bg-orange-600", red: "bg-red-600", teal: "bg-teal-600",
  emerald: "bg-emerald-600", amber: "bg-amber-600", rose: "bg-rose-600",
  indigo: "bg-indigo-600",
};
const colorLight: Record<string, string> = {
  blue: "bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800",
  green: "bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800",
  purple: "bg-purple-50 dark:bg-purple-950 border-purple-200 dark:border-purple-800",
  orange: "bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-800",
  red: "bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800",
  teal: "bg-teal-50 dark:bg-teal-950 border-teal-200 dark:border-teal-800",
  emerald: "bg-emerald-50 dark:bg-emerald-950 border-emerald-200 dark:border-emerald-800",
  amber: "bg-amber-50 dark:bg-amber-950 border-amber-200 dark:border-amber-800",
  rose: "bg-rose-50 dark:bg-rose-950 border-rose-200 dark:border-rose-800",
  indigo: "bg-indigo-50 dark:bg-indigo-950 border-indigo-200 dark:border-indigo-800",
};
const colorText: Record<string, string> = {
  blue: "text-blue-700 dark:text-blue-400", green: "text-green-700 dark:text-green-400",
  purple: "text-purple-700 dark:text-purple-400", orange: "text-orange-700 dark:text-orange-400",
  red: "text-red-700 dark:text-red-400", teal: "text-teal-700 dark:text-teal-400",
  emerald: "text-emerald-700 dark:text-emerald-400", amber: "text-amber-700 dark:text-amber-400",
  rose: "text-rose-700 dark:text-rose-400", indigo: "text-indigo-700 dark:text-indigo-400",
};

export default function FinalRevisionPage() {
  const [openCards, setOpenCards] = useState<Set<number>>(new Set([1]));

  function toggle(id: number) {
    setOpenCards(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="py-6">
      <SubjectBreadcrumb subjectName="Applied Nutrition" subjectHref="/applied-nutrition" current="المراجعة النهائية" />
      <div className="text-center mb-6">
        <div className="text-4xl mb-2">📋</div>
        <h1 className="text-2xl font-extrabold text-primary mb-1">Final Revision Summary</h1>
        <p className="arabic-text text-muted-foreground text-sm">ملخص المراجعة النهائي — Applied Nutrition</p>
        <p className="text-sm text-muted-foreground mt-2">Key points for all 11 lectures — perfect for last-minute review</p>
        <a href="images/infographics/nutrition-diabetes.webp" target="_blank" rel="noopener noreferrer" className="block max-w-3xl mx-auto mt-5 text-start">
          <img src="images/infographics/nutrition-diabetes.webp" alt="Applied Nutrition and Diabetes infographic" loading="lazy" className="w-full rounded-2xl border border-border" />
          <span className="arabic-text block text-sm text-muted-foreground mt-2">🖼️ ملخص بصري: Applied Nutrition والسكري — دوس على الصورة تكبر وتتحفظ.</span>
        </a>
        <div className="flex justify-center gap-2 mt-4">
          <button onClick={() => setOpenCards(new Set(revisionSections.map(s => s.id)))}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors">
            Expand All ▼
          </button>
          <button onClick={() => setOpenCards(new Set())}
            className="px-4 py-2 bg-muted text-foreground rounded-xl text-sm font-semibold hover:bg-border transition-colors">
            Collapse All ▲
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {revisionSections.map(sec => {
          const open = openCards.has(sec.id);
          const color = colorLight[sec.color] ? sec.color : "blue";
          return (
            <div key={sec.id} className={`border-2 rounded-2xl overflow-hidden card-lift ${colorLight[color]}`}>
              <button onClick={() => toggle(sec.id)}
                className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                <span className="text-2xl">{sec.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full text-white ${colorBg[color]}`}>L{sec.id}</span>
                    <span className={`font-bold text-sm ${colorText[color]}`}>{sec.title}</span>
                  </div>
                  <div className="arabic-text text-xs text-muted-foreground mt-0.5">{sec.arabicTitle}</div>
                </div>
                <span className={`text-lg font-bold ${colorText[color]}`}>{open ? "▲" : "▼"}</span>
              </button>
              {open && (
                <div className="px-5 pb-5">
                  <h4 className={`font-bold text-sm mb-2 ${colorText[color]}`}>📌 Key Points</h4>
                  <ul className="space-y-2.5">
                    {sec.points.map((pt, i) => (
                      <li key={i} className="flex gap-2 text-sm text-foreground">
                        <span className="text-primary font-bold flex-shrink-0">•</span>
                        <span>
                          {pt.en}
                          <span className="arabic-text block text-xs text-muted-foreground mt-0.5">{pt.ar}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>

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
