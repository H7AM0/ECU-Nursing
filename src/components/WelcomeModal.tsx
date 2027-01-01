interface Props { onClose: () => void; }

export default function WelcomeModal({ onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="bg-card rounded-2xl max-w-md w-full p-8 shadow-2xl text-center animate-in fade-in zoom-in duration-300">
        <div className="text-5xl mb-4">🥗</div>
        <h1 className="text-2xl font-bold text-primary mb-2">ECU Nursing</h1>
        <h2 className="text-lg font-semibold text-foreground mb-1">Level 2 — كل موادك في مكان واحد</h2>
        <p className="text-muted-foreground text-sm mb-4">
          اختار المادة • خرائط ذهنية • أسئلة تفاعلية • مراجعة الدكتور • امتحان بمؤقت
        </p>

        <p className="arabic-text text-sm text-foreground mb-1">📢 تم إنشاء الموقع ونشره على قناة ECU Nursing على تيليجرام.</p>
        <p className="text-sm font-semibold text-primary mb-1">https://t.me/ecu_nursing</p>
        <p className="arabic-text text-sm text-muted-foreground mb-4">اضغط للانضمام ومتابعة التحديثات والمراجعات.</p>

        <div className="prayer-border max-w-sm mx-auto mb-3">
          <div className="prayer-inner px-4 py-3">
            <p className="arabic-text text-primary font-semibold leading-relaxed text-sm text-center">
              اللهم علمنا ما ينفعنا وانفعنا بما علمتنا وزدنا علماً واجعل هذا العلم حجة لنا لا علينا ووفقنا لما تحب وترضى
            </p>
          </div>
        </div>

        <div className="salah-border max-w-sm mx-auto mb-6">
          <div className="salah-inner px-4 py-3">
            <p className="arabic-text text-blue-700 dark:text-blue-400 font-bold leading-relaxed text-sm text-center">
              اللهم صلِّ وسلِّم وبارك على سيدنا محمد وعلى آله وصحبه أجمعين
            </p>
            <p className="text-xs text-blue-700 dark:text-blue-400 text-center mt-1 font-semibold">
              ﷺ لا تنسوا الصلاة على النبي ﷺ
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <a
            href="https://t.me/ecu_nursing"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 bg-[#0077b5] text-white rounded-xl font-semibold hover:bg-[#00669c] transition-colors"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.248l-2.022 9.531c-.148.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.009 14.53l-2.96-.924c-.643-.203-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.807.056z"/></svg>
            📢 Join ECU Nursing Telegram Channel
          </a>
          <button
            onClick={onClose}
            className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors"
          >
            Continue to Study
          </button>
        </div>
      </div>
    </div>
  );
}
