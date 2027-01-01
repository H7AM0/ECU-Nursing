import { useState, useEffect, lazy, Suspense } from "react";
import { Router, Switch, Route, useLocation } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { storage } from "./lib/storage";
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
const SubjectSoonPage = lazy(() => import("./pages/SubjectSoonPage"));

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
        <main className="max-w-5xl mx-auto px-4 pb-16">
          <PageSwitch />
        </main>
        <footer className="text-center py-6 text-sm text-muted-foreground border-t border-border mt-8">
          <p className="font-medium">ECU Nursing — Level 2</p>
          <p className="mt-1">Prepared and organized by ECU Nursing Telegram Channel</p>
          <a
            href="https://t.me/ecu_nursing"
            target="_blank"
            rel="noreferrer"
            className="inline-block mt-2 text-primary hover:underline font-semibold"
          >
            📢 Join ECU Nursing Telegram Channel — t.me/ecu_nursing
          </a>
          <p className="mt-4 text-xs">
            Made with 🤍 by{" "}
            <span className="font-semibold text-foreground">Hamo • حـمــو</span>
            {" · "}
            <a href="https://www.instagram.com/by_7amo/" target="_blank" rel="noreferrer" className="text-primary hover:underline font-semibold">Instagram</a>
            {" · "}
            <a href="https://t.me/api_3" target="_blank" rel="noreferrer" className="text-primary hover:underline font-semibold">Telegram</a>
          </p>
        </footer>
      </div>
    </Router>
  );
}

/** Route table; the key replays the page fade-in on every navigation. */
function PageSwitch() {
  const [location] = useLocation();

  // Start each page at the top, like a fresh page load.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div key={location} className="page-fade-in">
      <Suspense fallback={<p className="arabic-text text-center text-muted-foreground py-16">⏳ جاري التحميل…</p>}>
        <Switch>
          <Route path="/" component={SubjectsPage} />
          <Route path="/applied-nutrition" component={HomePage} />
          <Route path="/subject/:id" component={SubjectSoonPage} />
          <Route path="/lecture/:id" component={LecturePage} />
          <Route path="/revision" component={FinalRevisionPage} />
          <Route path="/exam" component={FinalExamPage} />
          <Route path="/doctor-revision" component={DoctorRevisionPage} />
          <Route path="/search" component={SearchPage} />
          <Route path="/flashcards" component={FlashcardsPage} />
          <Route path="/starred" component={StarredPage} />
          <Route path="/overview" component={OverviewPage} />
          <Route component={SubjectsPage} />
        </Switch>
      </Suspense>
    </div>
  );
}
