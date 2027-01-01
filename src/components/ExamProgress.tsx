/**
 * Simple exam-completion indicator. The track has a fixed height and
 * the fill moves with transform only, so answering cannot shift layout.
 */
export default function ExamProgress({
  answered,
  total,
  label = "تقدمك في الامتحان",
  className = "",
  fillClassName = "bg-primary",
}: {
  answered: number;
  total: number;
  label?: string;
  className?: string;
  fillClassName?: string;
}) {
  const safeTotal = Math.max(total, 0);
  const safeAnswered = Math.min(Math.max(answered, 0), safeTotal);
  const pct = safeTotal === 0 ? 0 : Math.round((safeAnswered / safeTotal) * 100);

  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground mb-1.5">
        <span className="arabic-text font-semibold">{label}</span>
        <span className="tabular-nums font-bold text-foreground">
          {safeAnswered}/{safeTotal} · {pct}%
        </span>
      </div>
      <div
        className="exam-progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={safeTotal}
        aria-valuenow={safeAnswered}
        aria-valuetext={`${safeAnswered} من ${safeTotal}، ${pct}%`}
      >
        <div
          className={`exam-progress-fill ${fillClassName}`}
          style={{ transform: `scaleX(${safeTotal === 0 ? 0 : safeAnswered / safeTotal})` }}
        />
      </div>
    </div>
  );
}
