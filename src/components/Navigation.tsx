import { useState } from "react";
import { Link, useLocation } from "wouter";
import { goBack } from "../lib/nav";
import Logo from "./Logo";
import { subjects } from "../data/subjects";

interface Props {
  dark: boolean;
  onToggleDark: () => void;
}

/*
 * Short, logical navigation:
 *   Home · مراجعة الدكتور · Final Revision · Final Exam · أدوات ▾ · Telegram
 * Search / flashcards / starred live under "أدوات" so the bar never crowds,
 * especially on mobile.
 */
const mainLinks = [
  { to: "/", label: "📚 المواد" },
  { to: "/applied-nutrition", label: "🥗 Nutrition" },
  { to: "/overview", label: "🗺️ خريطة المنهج" },
  { to: "/doctor-revision", label: "مراجعة الدكتور" },
  { to: "/revision", label: "Final Revision" },
  { to: "/exam", label: "Final Exam" },
];

const toolLinks = [
  { to: "/search", label: "🔍 بحث سريع" },
  { to: "/flashcards", label: "🃏 فلاش كاردز" },
  { to: "/starred", label: "⭐ الأسئلة الصعبة" },
];

export default function Navigation({ dark, onToggleDark }: Props) {
  const [location, navigate] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const subjectRoutes = ["/lecture", "/overview", "/doctor-revision", "/revision", "/exam", "/search", "/flashcards", "/starred"];
  // Declutter: Applied-Nutrition links only inside that subject.
  // On the subjects home / other subjects the bar is just المواد + Telegram.
  const inApplied = location === "/applied-nutrition" || subjectRoutes.some(r => location.startsWith(r));
  const currentSubject = location.startsWith("/subject/")
    ? subjects.find(subject => location === `/subject/${subject.id}` || location.startsWith(`/subject/${subject.id}?`))
    : location === "/applied-nutrition" || subjectRoutes.some(r => location.startsWith(r))
      ? subjects.find(subject => subject.id === "applied-nutrition")
      : undefined;
  const visibleLinks = inApplied ? mainLinks : mainLinks.slice(0, 1);
  const isActive = (to: string) =>
    to === "/"
      ? location === "/" || location.startsWith("/subject/")
      : to === "/applied-nutrition"
        ? location === to || subjectRoutes.some(r => location.startsWith(r))
        : location.startsWith(to);

  const linkClass = (active: boolean) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      active
        ? "bg-primary text-primary-foreground"
        : "text-muted-foreground hover:text-foreground hover:bg-muted"
    }`;

  const darkToggle = (
    <button
      onClick={onToggleDark}
      className="px-2 py-1.5 rounded-lg text-xs sm:text-sm bg-muted text-foreground hover:bg-border transition-colors whitespace-nowrap"
      title={dark ? "الوضع النهاري" : "الوضع الليلي"}
      aria-label="Toggle dark mode — الوضع الليلي"
    >
      {dark ? "☀️ نهاري" : "🌙 ليلي"}
    </button>
  );

  return (
    <nav className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
      <div className="max-w-5xl mx-auto px-3 sm:px-4 py-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-2">
        <div className="flex items-center gap-2 min-w-0">
          {location !== "/" && (
            <button onClick={() => goBack("/", navigate)}
              className="arabic-text hidden sm:inline-flex shrink-0 px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-muted text-foreground hover:bg-border transition-colors whitespace-nowrap"
              aria-label="ارجع للنقطة اللي قبلها">
              → رجوع
            </button>
          )}
          <Link href="/" className="flex min-w-0 items-center gap-1.5 sm:gap-2 font-bold text-primary text-sm sm:text-lg whitespace-nowrap" aria-label="ECU Nursing — قائمة المواد">
            <Logo /> <span>ECU Nursing</span>
          </Link>
        </div>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-1">
          {visibleLinks.map(l => (
            <Link key={l.to} href={l.to} className={linkClass(isActive(l.to))}>
              {l.label}
            </Link>
          ))}

          {inApplied && toolLinks.map(l => (
            <Link key={l.to} href={l.to} className={linkClass(isActive(l.to))}>{l.label}</Link>
          ))}

          <a href="https://t.me/ecu_nursing" target="_blank" rel="noopener noreferrer"
            className="ml-1 px-3 py-1.5 rounded-lg text-sm font-medium bg-[#0077b5] text-white hover:bg-[#00669c] transition-colors">
            Telegram
          </a>
          {darkToggle}
        </div>

        {/* Mobile */}
        <div className="lg:hidden flex items-center gap-1.5">
          <Link href="/" className={`arabic-text px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap ${location === "/" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}>
            قائمة المواد
          </Link>
          {darkToggle}
          {inApplied && (
          <button
            className="px-2 py-1.5 rounded-lg hover:bg-muted whitespace-nowrap"
            onClick={() => setMobileOpen(o => !o)}
            aria-label="افتح قائمة أقسام المادة"
            aria-expanded={mobileOpen}
          >
            <span className="arabic-text text-xs font-bold">☰ الأقسام</span>
          </button>
          )}
        </div>
        {currentSubject && location !== "/" && (
          <p className="arabic-text basis-full text-xs font-bold text-muted-foreground lg:hidden">
            أنت في: <span className="text-foreground">{currentSubject.name}</span>
          </p>
        )}
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-card border-t border-border px-4 pb-4 pt-2 space-y-1">
          {visibleLinks.map(l => (
            <Link key={l.to} href={l.to} onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive(l.to)
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}>
              {l.label}
            </Link>
          ))}
          <p className="arabic-text px-3 pt-2 pb-0.5 text-[11px] font-bold text-muted-foreground">
            أدوات المذاكرة
          </p>
          {toolLinks.map(l => (
            <Link key={l.to} href={l.to} onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive(l.to)
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-muted"
              }`}>
              {l.label}
            </Link>
          ))}
          <a href="https://t.me/ecu_nursing" target="_blank" rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium bg-[#0077b5] text-white">
            📢 Join Telegram Channel
          </a>
        </div>
      )}
    </nav>
  );
}
