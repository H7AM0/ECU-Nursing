import type { ConfusionTable } from "../data/lectureData";

const aspectColor: Record<string, string> = {
  blue:    "text-blue-600 dark:text-blue-400",
  teal:    "text-teal-600 dark:text-teal-400",
  purple:  "text-purple-600 dark:text-purple-400",
  red:     "text-red-600 dark:text-red-400",
  green:   "text-green-700 dark:text-green-400",
  orange:  "text-orange-600 dark:text-orange-400",
  indigo:  "text-indigo-600 dark:text-indigo-400",
  emerald: "text-emerald-600 dark:text-emerald-400",
  rose:    "text-rose-600 dark:text-rose-400",
  amber:   "text-amber-700 dark:text-amber-400",
};

export default function ConfusionSection({
  tables,
  color = "blue",
}: {
  tables: ConfusionTable[];
  color?: string;
}) {
  const acText = aspectColor[color] ?? aspectColor.blue;

  return (
    <div className="space-y-8">
      <div className="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-700 rounded-xl p-3 text-sm text-amber-800 dark:text-amber-300 font-medium">
        <span className="arabic-text block text-base font-extrabold">⚡ حاجات بتلغبط كتير — ركّز فيها عشان ما تقعش في الغلط في الامتحان!</span>
        <span className="block text-xs mt-1 text-amber-700 dark:text-amber-400">Common Confusion Points — Study these carefully to avoid mistakes on exams!</span>
      </div>

      {tables.map((table, ti) => (
        <div key={ti}>
          <div className="sm:hidden space-y-3">
            {table.rows.map((row, ri) => (
              <div key={ri} className="border border-border rounded-2xl overflow-hidden shadow-sm bg-card">
                <div className="px-4 py-3 bg-zinc-100 dark:bg-zinc-800/60 border-b border-border">
                  {row.arabicAspect && <p className={`arabic-text font-extrabold text-base ${acText}`}>{row.arabicAspect}</p>}
                  <p className="font-medium text-xs text-muted-foreground mt-0.5">{row.aspect}</p>
                </div>
                <div className="px-4 py-3 border-b border-border">
                  <p className="arabic-text font-extrabold text-base text-blue-700 dark:text-blue-300">{table.arabicA}</p>
                  <p className="font-medium text-xs text-muted-foreground mt-0.5">{table.termA}</p>
                  <p className="text-sm leading-snug mt-2">{row.termA}</p>
                  {row.arabicTermA && <p className="arabic-text text-xs text-muted-foreground mt-1 leading-relaxed">{row.arabicTermA}</p>}
                </div>
                <div className="px-4 py-3">
                  <p className="arabic-text font-extrabold text-base text-indigo-700 dark:text-indigo-300">{table.arabicB}</p>
                  <p className="font-medium text-xs text-muted-foreground mt-0.5">{table.termB}</p>
                  <p className="text-sm leading-snug mt-2">{row.termB}</p>
                  {row.arabicTermB && <p className="arabic-text text-xs text-muted-foreground mt-1 leading-relaxed">{row.arabicTermB}</p>}
                </div>
              </div>
            ))}
          </div>

          <div className="hidden sm:block border border-border rounded-2xl overflow-hidden shadow-md dark:shadow-black/30">

          {/* Table header row: Aspect | TermA | TermB */}
          <div className="grid grid-cols-[130px_1fr_1fr] sm:grid-cols-[160px_1fr_1fr]">
            {/* Aspect header */}
            <div className="bg-zinc-800 dark:bg-zinc-900 px-3 py-3 flex items-center">
              <span className="text-xs font-bold text-amber-400 tracking-wide uppercase">Aspect</span>
            </div>
            {/* TermA header */}
            <div className="bg-blue-700 dark:bg-blue-800 text-white px-4 py-3 border-l border-blue-600">
              <div className="arabic-text font-extrabold text-base">{table.arabicA}</div>
              <div className="text-xs opacity-85 mt-0.5">{table.termA}</div>
            </div>
            {/* TermB header */}
            <div className="bg-indigo-700 dark:bg-indigo-800 text-white px-4 py-3 border-l border-indigo-600">
              <div className="arabic-text font-extrabold text-base">{table.arabicB}</div>
              <div className="text-xs opacity-85 mt-0.5">{table.termB}</div>
            </div>
          </div>

          {/* Rows */}
          {table.rows.map((row, ri) => (
            <div
              key={ri}
              className={`grid grid-cols-[130px_1fr_1fr] sm:grid-cols-[160px_1fr_1fr] border-t border-border ${
                ri % 2 === 0 ? "bg-card" : "bg-muted/20 dark:bg-muted/10"
              }`}
            >
              {/* Aspect label */}
              <div className="px-3 py-3 flex flex-col justify-center border-r border-border bg-zinc-100 dark:bg-zinc-800/60">
                {row.arabicAspect && (
                  <span className={`arabic-text font-extrabold text-sm ${acText}`}>{row.arabicAspect}</span>
                )}
                <span className="text-xs text-muted-foreground mt-0.5">{row.aspect}</span>
              </div>

              {/* TermA cell */}
              <div className="px-3 py-3 border-r border-border">
                <p className="text-sm text-foreground leading-snug">{row.termA}</p>
                {row.arabicTermA && (
                  <p className="arabic-text text-xs text-muted-foreground mt-1 leading-relaxed border-t border-border/50 pt-1">
                    {row.arabicTermA}
                  </p>
                )}
              </div>

              {/* TermB cell */}
              <div className="px-3 py-3">
                <p className="text-sm text-foreground leading-snug">{row.termB}</p>
                {row.arabicTermB && (
                  <p className="arabic-text text-xs text-muted-foreground mt-1 leading-relaxed border-t border-border/50 pt-1">
                    {row.arabicTermB}
                  </p>
                )}
              </div>
            </div>
          ))}
          </div>
        </div>
      ))}
    </div>
  );
}
