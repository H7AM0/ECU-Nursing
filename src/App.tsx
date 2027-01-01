import { useState, useEffect, useRef, lazy, Suspense, Component, type ReactNode } from "react";
import { Router, Switch, Route, useLocation } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { storage } from "./lib/storage";
import { recordNav } from "./lib/nav";
import WelcomeModal from "./components/WelcomeModal";
import Navigation from "./components/Navigation";
// Route-level code splitting: each page (and the lecture data it pulls
// in) loads on demand, so the first paint stays light on mobile data.
const HomePage = lazy(() => import("./pages/HomePage"));
const LecturePage = lazy(() => import("./pages/LecturePage"));
const FinalRevisionPage = lazy(() => import("./pages/FinalRevisionPage"));
const FinalExamPage = lazy(() => import("./pages/FinalExamPage"));
const DoctorRevisionPage = lazy(() => import("./pages/DoctorRevisionPage"));
const SearchPage = lazy(() => import("./pages/SearchPage"));
const FlashcardsPage = lazy(() => import("./pages/FlashcardsPage"));
const StarredPage = lazy(() => import("./pages/StarredPage"));
const OverviewPage = lazy(() => import("./pages/OverviewPage"));
const SubjectsPage = lazy(() => import("./pages/SubjectsPage"));
const SubjectPage = lazy(() => import("./pages/SubjectPage"));

const DARK_KEY = "ecu_dark";
const WELCOME_SEEN_KEY = "ecu_level2_welcome_seen";

/**
 * Initial theme: dark by default (Mohamed's choice for the site).
 * A saved preference wins on return visits; the inline script in
 * index.html applies the same rule before first paint, so there is
 * no light flash. System preference is intentionally not consulted.
 */
function initialDark(): boolean {
  const saved = storage.getItem(DARK_KEY);
  if (saved !== null) return saved === "1";
  return true;
}

export default function App() {
  const [showWelcome, setShowWelcome] = useState(false);
  const [dark, setDark] = useState(initialDark);

  // Show the welcome modal once, on the first visit only.
  useEffect(() => {
    if (!storage.getItem(WELCOME_SEEN_KEY)) setShowWelcome(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  function toggleDark() {
    setDark((d) => {
      storage.setItem(DARK_KEY, d ? "0" : "1");
      return !d;
    });
  }

  function handleWelcomeClose() {
    storage.setItem(WELCOME_SEEN_KEY, "1");
    setShowWelcome(false);
  }

  return (
    // Hash routing keeps every page reachable on GitHub Pages:
    // routes live after the #, so refreshes and shared lecture
    // links never hit a server-side 404.
    <Router hook={useHashLocation}>
      <div className="min-h-screen bg-background">
        {showWelcome && <WelcomeModal onClose={handleWelcomeClose} />}
        <Navigation dark={dark} onToggleDark={toggleDark} />
        <ScrollProgress />
        <main className="max-w-5xl mx-auto px-4 pb-16">
          <ErrorBoundary><PageSwitch /></ErrorBoundary>
        </main>
        <footer className="text-center py-5 text-sm text-muted-foreground border-t border-border mt-8 px-4">
          <p className="arabic-text">
            <a href="https://t.me/ecu_nursing" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-bold">📢 قناة ECU Nursing على تيليجرام</a>
          </p>
          <p className="mt-2 text-xs">
            Made with 🤍 by <span className="font-semibold text-foreground">Hamo • حـمــو</span>
            {" · "}
            <a href="https://www.instagram.com/by_7amo/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Instagram</a>
            {" · "}
            <a href="https://t.me/api_3" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Telegram</a>
          </p>
        </footer>
      </div>
    </Router>
  );
}

/** Route table; the key replays the page fade-in on every navigation. */
function PageSwitch() {
  const [location] = useLocation();
  const positions = useRef(new Map<string, number>());
  const prev = useRef(location);
  const cameBack = useRef(false);

  // Browser Back / forward: remember it, so we restore the exact
  // scroll point the student left instead of jumping to the top.
  useEffect(() => {
    const onPop = () => { cameBack.current = true; };
    window.addEventListener("popstate", onPop);
    const onScroll = () => positions.current.set(prev.current, window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Gentle reveal for below-the-fold sections and lists. This is
  // progressive enhancement only: visible content is never hidden,
  // reduced-motion users get no hidden state, and dynamic tab content
  // is registered as it appears.
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) return;

    const root = document.querySelector("main");
    if (!root) return;

    const selector =
      "section, article, details, figure, ul, ol, [data-reveal], .space-y-3 > *, .space-y-4 > *";
    let frame = 0;

    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -6% 0px" },
    );

    const register = () => {
      frame = 0;
      let batch = 0;
      root.querySelectorAll<HTMLElement>(selector).forEach(el => {
        if (el.dataset.revealRegistered || el.classList.contains("reveal")) return;
        el.dataset.revealRegistered = "1";

        // Animate the outermost block only, so a list inside a section
        // does not fade twice or compete with its parent.
        if (el.parentElement?.closest(selector)) return;

        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.94) return;

        el.style.setProperty("--reveal-delay", `${Math.min(batch++, 3) * 35}ms`);
        el.classList.add("reveal-on-scroll");
        io.observe(el);
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(register);
    };

    schedule();
    const mo = new MutationObserver(schedule);
    mo.observe(root, { childList: true, subtree: true });

    return () => {
      if (frame) cancelAnimationFrame(frame);
      mo.disconnect();
      io.disconnect();
    };
  }, [location]);

  useEffect(() => {
    if (prev.current === location) return;
    const back = cameBack.current;
    cameBack.current = false;
    recordNav(back);
    prev.current = location;
    const y = back ? (positions.current.get(location) ?? 0) : 0;
    // Lazy chunks may need a tick before the page is tall enough.
    requestAnimationFrame(() => window.scrollTo(0, y));
    const t = setTimeout(() => window.scrollTo(0, y), 350);
    return () => clearTimeout(t);
  }, [location]);

  return (
    <div key={location} className="page-fade-in">
      <Suspense fallback={<p className="arabic-text text-center text-muted-foreground py-16">⏳ جاري التحميل…</p>}>
        <Switch>
          <Route path="/" component={SubjectsPage} />
          <Route path="/applied-nutrition" component={HomePage} />
          <Route path="/subject/:id" component={SubjectPage} />
          <Route path="/lecture/:id" component={LecturePage} />
          <Route path="/revision" component={FinalRevisionPage} />
          <Route path="/exam" component={FinalExamPage} />
          <Route path="/doctor-revision" component={DoctorRevisionPage} />
          <Route path="/search" component={SearchPage} />
          <Route path="/flashcards" component={FlashcardsPage} />
          <Route path="/starred" component={StarredPage} />
          <Route path="/overview" component={OverviewPage} />
          <Route><NotFound /></Route>
        </Switch>
      </Suspense>
    </div>
  );
}

/** Unknown link: say so plainly instead of silently showing home. */
function NotFound() {
  return (
    <div className="text-center py-16">
      <p className="text-5xl" aria-hidden>🧭</p>
      <p className="arabic-text font-extrabold text-xl mt-3">الصفحة دي مش موجودة</p>
      <p className="arabic-text text-muted-foreground mt-1">يمكن اللينك قديم أو اتكتب غلط.</p>
      <a href="#/" className="arabic-text inline-block mt-5 px-5 py-2.5 rounded-xl font-bold bg-primary text-primary-foreground">📚 ارجع للمواد</a>
    </div>
  );
}

/** A crash in one page shows a clear retry, never a blank screen. */
class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="text-center py-16">
        <p className="arabic-text font-extrabold text-xl">حصلت مشكلة في الصفحة دي</p>
        <p className="arabic-text text-muted-foreground mt-1">حدّث الصفحة وهتكمل من مكانك.</p>
        <button onClick={() => window.location.reload()}
          className="arabic-text mt-5 px-5 py-2.5 rounded-xl font-bold bg-primary text-primary-foreground">🔄 تحديث الصفحة</button>
      </div>
    );
  }
}

/** Thin reading-progress bar under the navbar. */
function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={bar} aria-hidden className="scroll-progress" />;
}
