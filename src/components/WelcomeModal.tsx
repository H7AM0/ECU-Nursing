import Logo from "./Logo";

interface Props { onClose: () => void; }

/** First-visit welcome: one screen, no clutter — logo, dua, channel, start. */
export default function WelcomeModal({ onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="bg-card rounded-2xl max-w-sm w-full p-6 shadow-2xl text-center animate-in fade-in zoom-in duration-300">
        <div className="flex justify-center"><Logo size={64} /></div>
        <h1 className="text-2xl font-bold text-primary mt-2">ECU Nursing</h1>
        <p className="arabic-text text-muted-foreground text-sm mt-1">
          كل موادك في مكان واحد — اختار المادة وابدأ
        </p>

        <div className="salah-border max-w-sm mx-auto my-5">
          <div className="salah-inner px-4 py-3">
            <p className="arabic-text text-blue-700 dark:text-blue-400 font-bold leading-relaxed text-sm text-center">
              اللهم علمنا ما ينفعنا وانفعنا بما علمتنا وزدنا علماً ووفقنا لما تحب وترضى 🤲
            </p>
            <p className="arabic-text text-xs text-blue-700 dark:text-blue-400 text-center mt-1.5 font-semibold">
              اللهم صلِّ وسلِّم وبارك على سيدنا محمد وعلى آله وصحبه أجمعين ﷺ
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          <a
            href="https://t.me/ecu_nursing"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 bg-[#0077b5] text-white rounded-xl font-semibold hover:bg-[#00669c] transition-colors"
          >
            📢 Join ECU Nursing Telegram Channel
          </a>
          <button
            onClick={onClose}
            className="arabic-text w-full py-3 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 transition-colors"
          >
            يلا نذاكر 📚
          </button>
        </div>
      </div>
    </div>
  );
}
