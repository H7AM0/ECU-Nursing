import { Link } from "wouter";

interface Props {
  subjectName: string;
  subjectHref: string;
  current?: string;
}

/** Always-visible way back: subject list → subject → current section. */
export default function SubjectBreadcrumb({ subjectName, subjectHref, current }: Props) {
  return (
    <nav aria-label="مكانك في الموقع" className="arabic-text flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-bold mb-4">
      <Link href="/" className="text-primary hover:underline">قائمة المواد</Link>
      <span aria-hidden className="text-muted-foreground">←</span>
      <Link href={subjectHref} className="text-primary hover:underline">{subjectName}</Link>
      {current && (
        <>
          <span aria-hidden className="text-muted-foreground">←</span>
          <span aria-current="page" className="text-foreground">{current}</span>
        </>
      )}
    </nav>
  );
}
