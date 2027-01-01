export interface MindMapNode {
  label: string;
  arabic: string;
  children?: MindMapNode[];
}

export interface ConfusionRow {
  aspect: string;
  termA: string;
  termB: string;
  arabicAspect?: string;
  arabicTermA?: string;
  arabicTermB?: string;
}

export interface ConfusionTable {
  termA: string;
  termB: string;
  arabicA: string;
  arabicB: string;
  rows: ConfusionRow[];
}

export interface MCQuestion {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  /** Clear Arabic explanation: why correct, how to recognize it, the trap. */
  explanationAr?: string;
}

export interface MatchPair {
  left: string;
  right: string;
  /**
   * Optional image for either side (path under public/, e.g.
   * "images/chinese/apple.webp"). Used by picture matching — e.g. the
   * Chinese exam, where students match a picture to its Chinese
   * word/character. `left`/`right` stay as the text label + alt text,
   * so a pair can be image-only, text-only, or image + caption.
   */
  leftImage?: string;
  rightImage?: string;
}

export interface MatchQuestion {
  id: string;
  pairs: MatchPair[];
  /** Optional Arabic instruction override (e.g. picture matching). */
  instructionAr?: string;
}

export interface FillQuestion {
  id: string;
  sentence: string;
  answer: string;
  hint?: string;
}

export interface Lecture {
  id: number;
  title: string;
  arabicTitle: string;
  color: string;
  icon: string;
  mindMap: MindMapNode[];
  confusionTables: ConfusionTable[];
  mcqs: MCQuestion[];
  matching: MatchQuestion[];
  fillBlanks: FillQuestion[];
}

export interface LectureMeta {
  id: number;
  title: string;
  arabicTitle: string;
  color: string;
  icon: string;
  mcqCount: number;
}

/** Lightweight metadata for the home page — no lecture content, so the
 *  first load stays small. Full content loads on demand per lecture. */
export const lectureMeta: LectureMeta[] = [
  { id: 1, title: "Carbohydrates", arabicTitle: "الكربوهيدرات", color: "amber", icon: "🍞", mcqCount: 20 },
  { id: 2, title: "Fats (Lipids)", arabicTitle: "الدهون", color: "orange", icon: "🥑", mcqCount: 20 },
  { id: 3, title: "Proteins", arabicTitle: "البروتينات", color: "red", icon: "🥩", mcqCount: 20 },
  { id: 4, title: "Vitamins & Minerals", arabicTitle: "الفيتامينات والمعادن", color: "green", icon: "💊", mcqCount: 20 },
  { id: 5, title: "Diabetes Mellitus", arabicTitle: "مرض السكري", color: "blue", icon: "🩸", mcqCount: 20 },
  { id: 6, title: "Atherosclerosis", arabicTitle: "تصلب الشرايين", color: "rose", icon: "🫀", mcqCount: 20 },
  { id: 7, title: "Hypertension", arabicTitle: "ارتفاع ضغط الدم", color: "purple", icon: "💓", mcqCount: 20 },
  { id: 8, title: "Peptic Ulcer & Gallbladder Disease", arabicTitle: "قرحة المعدة وأمراض المرارة", color: "teal", icon: "🩺", mcqCount: 20 },
  { id: 9, title: "Anemia", arabicTitle: "الأنيميا", color: "rose", icon: "🩸", mcqCount: 20 },
  { id: 10, title: "Liver Disease", arabicTitle: "أمراض الكبد", color: "emerald", icon: "🧬", mcqCount: 20 },
  { id: 11, title: "Obesity and Diet Therapy", arabicTitle: "السمنة", color: "indigo", icon: "⚖️", mcqCount: 20 },
];

const loaders: Record<number, () => Promise<Lecture>> = {
  1: () => import("./lectures/lec1").then(m => m.lecture1),
  2: () => import("./lectures/lec2").then(m => m.lecture2),
  3: () => import("./lectures/lec3").then(m => m.lecture3),
  4: () => import("./lectures/lec4").then(m => m.lecture4),
  5: () => import("./lectures/lec5").then(m => m.lecture5),
  6: () => import("./lectures/lec6").then(m => m.lecture6),
  7: () => import("./lectures/lec7").then(m => m.lecture7),
  8: () => import("./lectures/lec8").then(m => m.lecture8),
  9: () => import("./lectures/lec9").then(m => m.lecture9),
  10: () => import("./lectures/lec10").then(m => m.lecture10),
  11: () => import("./lectures/lec11").then(m => m.lecture11),
};

/** Load one lecture's full content (its own chunk). */
export function loadLecture(id: number): Promise<Lecture | null> {
  const load = loaders[id];
  return load ? load() : Promise.resolve(null);
}

/** Load every lecture — used by search, which needs the full text. */
export function loadAllLectures(): Promise<Lecture[]> {
  return Promise.all(lectureMeta.map(m => loaders[m.id]()));
}
