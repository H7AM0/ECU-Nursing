import { useEffect, useState } from "react";
import { isStarred, toggleStarred, type StarredQuestion } from "../lib/starred";

/** Bookmark a hard question for later review (⭐ أسئلة صعبة). */
export default function StarButton({ item }: { item: StarredQuestion }) {
  const [starred, setStarred] = useState(() => isStarred(item.key));

  useEffect(() => {
    const sync = () => setStarred(isStarred(item.key));
    window.addEventListener("starred_update", sync);
    return () => window.removeEventListener("starred_update", sync);
  }, [item.key]);

  return (
    <button
      type="button"
      onClick={() => setStarred(toggleStarred(item))}
      title={starred ? "شيل من الأسئلة الصعبة" : "علّم كسؤال صعب للمراجعة"}
      aria-label={starred ? "Unstar question" : "Star question"}
      className={`flex-shrink-0 px-2 py-1 rounded-lg text-sm transition-colors ${
        starred
          ? "bg-amber-100 dark:bg-amber-900 text-amber-600 dark:text-amber-300"
          : "bg-muted text-muted-foreground hover:text-amber-500"
      }`}
    >
      {starred ? "⭐" : "☆"}
    </button>
  );
}
