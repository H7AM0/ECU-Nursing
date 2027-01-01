import { useEffect, useMemo, useState } from "react";
import SubjectBreadcrumb from "../components/SubjectBreadcrumb";
import { Link } from "wouter";
import { loadAllLectures, type Lecture, type MindMapNode } from "../data/lectureData";
import { revisionQuestions } from "../data/revisionQuestions";

interface Result {
  group: string;
  title: string;
  subtitle?: string;
  href: string;
}

/** Normalize for matching: lowercase, strip Arabic diacritics, unify ة/ه ي/ى. */
function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(/[ً-ٰٟ]/g, "")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/إ|أ|آ/g, "ا");
}

function flattenMindMap(nodes: MindMapNode[], out: MindMapNode[] = []): MindMapNode[] {
  for (const n of nodes) {
    out.push(n);
    if (n.children) flattenMindMap(n.children, out);
  }
  return out;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [lectures, setLectures] = useState<Lecture[] | null>(null);

  useEffect(() => {
    let alive = true;
    loadAllLectures().then(ls => alive && setLectures(ls));
    return () => { alive = false; };
  }, []);

  const results = useMemo<Result[]>(() => {
    const q = norm(query.trim());
    if (!q || !lectures) return [];
    const out: Result[] = [];
    const hit = (...texts: (string | undefined)[]) =>
      texts.some(t => t && norm(t).includes(q));

    for (const lec of lectures) {
      if (hit(lec.title, lec.arabicTitle)) {
        out.push({ group: "📚 المحاضرات", title: `Lecture ${lec.id}: ${lec.title}`, subtitle: lec.arabicTitle, href: `/lecture/${lec.id}` });
      }
      for (const node of flattenMindMap(lec.mindMap)) {
        if (hit(node.label, node.arabic)) {
          out.push({ group: "🗺️ الخرائط الذهنية", title: node.label, subtitle: `${node.arabic} — Lecture ${lec.id}`, href: `/lecture/${lec.id}` });
        }
      }
      for (const t of lec.confusionTables) {
        if (hit(t.termA, t.termB, t.arabicA, t.arabicB) ||
            t.rows.some(r => hit(r.aspect, r.termA, r.termB, r.arabicAspect, r.arabicTermA, r.arabicTermB))) {
          out.push({ group: "⚡ حاجات بتلغبط كتير", title: `${t.termA} vs ${t.termB}`, subtitle: `${t.arabicA} / ${t.arabicB} — Lecture ${lec.id}`, href: `/lecture/${lec.id}` });
        }
      }
      for (const mcq of lec.mcqs) {
        if (hit(mcq.question, mcq.explanation, ...mcq.options)) {
          out.push({ group: "📝 أسئلة المحاضرات", title: mcq.question, subtitle: `Lecture ${lec.id}: ${lec.title}`, href: `/lecture/${lec.id}` });
        }
      }
      for (const f of lec.fillBlanks) {
        if (hit(f.sentence, f.answer)) {
          out.push({ group: "📝 أسئلة المحاضرات", title: f.sentence, subtitle: `Fill-in-blank — Lecture ${lec.id}`, href: `/lecture/${lec.id}` });
        }
      }
    }
    for (const rq of revisionQuestions) {
      if (hit(rq.question, rq.answer, rq.explanation, rq.section)) {
        out.push({
          group: "📄 مراجعة الدكتور",
          title: `${rq.starred ? "★ " : ""}${rq.question}`,
          subtitle: rq.section,
          href: "/doctor-revision",
        });
      }
    }
    return out.slice(0, 120);
  }, [query, lectures]);

  const groups = useMemo(() => {
    const map = new Map<string, Result[]>();
    for (const r of results) map.set(r.group, [...(map.get(r.group) ?? []), r]);
    return [...map.entries()];
  }, [results]);

  return (
    <div className="py-6">
      <SubjectBreadcrumb subjectName="Applied Nutrition" subjectHref="/applied-nutrition" current="بحث سريع" />
      <div className="text-center mb-6">
        <div className="text-4xl mb-2">🔍</div>
        <h1 className="text-2xl font-extrabold text-primary mb-1">Quick Search</h1>
        <p className="arabic-text text-muted-foreground text-sm">
          ابحث في كل المحاضرات والخرائط الذهنية وحاجات بتلغبط كتير والأسئلة — بالعربي أو الإنجليزي
        </p>
      </div>

      <input
        autoFocus
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="ابحث عن كلمة… مثال: ghrelin أو جوع أو fiber"
        className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-card text-foreground focus:outline-none focus:border-primary text-base"
      />

      {!lectures && <p className="text-center text-muted-foreground text-sm mt-6">⏳ جاري تجهيز البحث…</p>}
      {lectures && query.trim() && results.length === 0 && (
        <p className="text-center text-muted-foreground text-sm mt-6 arabic-text">
          مفيش نتائج لـ «{query}» — جرّب كلمة تانية أو جزء منها
        </p>
      )}
      {lectures && !query.trim() && (
        <p className="text-center text-muted-foreground text-sm mt-6 arabic-text">
          اكتب أي مصطلح وهيظهرلك مكانه في المحاضرات والأسئلة على طول ✨
        </p>
      )}

      {groups.map(([group, items]) => (
        <div key={group} className="mt-6">
          <h2 className="font-extrabold text-foreground mb-2">{group} <span className="text-xs text-muted-foreground">({items.length})</span></h2>
          <div className="space-y-2">
            {items.map((r, i) => (
              <Link key={i} href={r.href}
                className="block border border-border rounded-xl p-3 bg-card hover:border-primary transition-colors">
                <div className="text-sm font-medium text-foreground">{r.title}</div>
                {r.subtitle && <div className="arabic-text text-xs text-muted-foreground mt-0.5">{r.subtitle}</div>}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
