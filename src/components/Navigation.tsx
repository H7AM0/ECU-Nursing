import { useState } from "react";
import { Link, useLocation } from "wouter";
import Logo from "./Logo";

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
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);

  const subjectRoutes = ["/lecture", "/overview", "/doctor-revision", "/revision", "/exam", "/search", "/flashcards", "/starred"];
  // Declutter: Applied-Nutrition links only inside that subject.
  // On the subjects home / other subjects the bar is just المواد + Telegram.
  const inApplied = location === "/applied-nutrition" || subjectRoutes.some(r => location.startsWith(r));
  const visibleLinks = inApplied ? mainLinks : mainLinks.slice(0, 1);
  const isActive = (to: string) =>
    to === "/"
      ? location === "/" || location.startsWith("/subject/")
      : to === "/applied-nutrition"
        ? location === to || subjectRoutes.some(r => location.startsWith(r))
        : location.startsWith(to);
  const toolActive = toolLinks.some(l => isActive(l.to));

  const linkClass = (active: boolean) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      active
        ? "bg-primary text-primary-foreground"
        : "text-muted-foreground hover:text-foreground hover:bg-muted"
    }`;

  const darkToggle = (
    <button
      onClick={onToggleDark}
      className="px-2.5 py-1.5 rounded-lg text-sm bg-muted text-foreground hover:bg-border transition-colors"
      title={dark ? "الوضع النهاري" : "الوضع الليلي"}
      aria-label="Toggle dark mode — الوضع الليلي"
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );

  return (
    <nav className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-2">
        <Link href="/" className="flex items-center gap-2 font-bold text-primary text-base sm:text-lg whitespace-nowrap">
          <Logo /> ECU Nursing
        </Link>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-1">
          {visibleLinks.map(l => (
            <Link key={l.to} href={l.to} className={linkClass(isActive(l.to))}>
              {l.label}
            </Link>
          ))}

          {inApplied && (
          <div className="relative">
            <button
              onClick={() => setToolsOpen(o => !o)}
              onBlur={() => setTimeout(() => setToolsOpen(false), 150)}
              aria-haspopup="menu"
              aria-expanded={toolsOpen}
              className={linkClass(toolActive)}
            >
              أدوات ▾
            </button>
            {toolsOpen && (
              <div role="menu"
                className="absolute right-0 top-full mt-1 w-48 bg-card border border-border rounded-xl shadow-lg p-1.5 z-50">
                {toolLinks.map(l => (
                  <Link key={l.to} href={l.to} onClick={() => setToolsOpen(false)}
                    className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive(l.to)
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-muted"
                    }`}>
                    {l.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          )}

          <a href="https://t.me/ecu_nursing" target="_blank" rel="noreferrer"
            className="ml-1 px-3 py-1.5 rounded-lg text-sm font-medium bg-[#0077b5] text-white hover:bg-[#00669c] transition-colors">
            Telegram
          </a>
          {darkToggle}
        </div>

        {/* Mobile */}
        <div className="lg:hidden flex items-center gap-2">
          {darkToggle}
          {!inApplied && (
            <a href="https://t.me/ecu_nursing" target="_blank" rel="noreferrer"
              className="px-3 py-1.5 rounded-lg text-sm font-medium bg-[#0077b5] text-white">
              Telegram
            </a>
          )}
          {inApplied && (
          <button
            className="p-2 rounded-lg hover:bg-muted"
            onClick={() => setMobileOpen(o => !o)}
            aria-label="القائمة"
            aria-expanded={mobileOpen}
          >
            <div className="w-5 h-0.5 bg-foreground mb-1"></div>
            <div className="w-5 h-0.5 bg-foreground mb-1"></div>
            <div className="w-5 h-0.5 bg-foreground"></div>
          </button>
          )}
        </div>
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
          <a href="https://t.me/ecu_nursing" target="_blank" rel="noreferrer"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-medium bg-[#0077b5] text-white">
            📢 Join Telegram Channel
          </a>
        </div>
      )}
    </nav>
  );
}
