import type { Lecture, MCQuestion } from "./lectureData";

export interface RevisionSection {
  title: string;
  titleAr: string;
  points: { en: string; ar: string }[];
}

export interface Flashcard {
  front: string;
  frontAr?: string;
  back: string;
  backAr?: string;
  image?: string;
}

/**
 * Content for a subject other than Applied Nutrition.
 * IMPORTANT: everything here is expected/practice content built from the
 * general curriculum until the doctor's LMS lectures/revision are added.
 * Doctor's Revision questions must ONLY come from the doctor's own
 * revision/question-bank files — never invent them here. When the
 * source file has no answer key, the derived answer is labelled
 * answerGiven: false so the UI can say so honestly.
 */
/** One question taken ONLY from the doctor's own revision/question-bank files. */
export interface DoctorRevisionQuestion extends MCQuestion {
  /** Exact source file/section the question was parsed from. */
  source: string;
  kind: "MCQ" | "Matching" | "True/False" | "Complete" | "Essay";
  /** true = answer key was in the source; false = derived from the lectures. */
  answerGiven: boolean;
  /** Reveal-style answer for Complete/Essay questions (options is empty). */
  answerText?: string;
}

export interface DoctorRevisionSection {
  title: string;
  titleAr: string;
  source: string;
  questions: DoctorRevisionQuestion[];
}

export interface VisualSummary {
  src: string;
  title: string;
  captionAr: string;
  orientation: "portrait" | "landscape";
}

export interface SubjectContent {
  id: string;
  overviewAr: string;
  topics: Lecture[];
  finalRevision: RevisionSection[];
  flashcards: Flashcard[];
  /** Timed expected-exam questions (practice, not doctor's). */
  expectedExam: MCQuestion[];
  /** Doctor's own revision questions only — never expected/invented ones. */
  doctorRevision?: DoctorRevisionSection[];
  /**
   * Points the doctor explicitly emphasized in their own revision
   * recording/file (grouped by lecture). Only from the doctor's
   * material — never expected/predicted points.
   */
  doctorEmphasis?: RevisionSection[];
  /** Arabic note naming the doctor-revision source (e.g. recording). */
  doctorEmphasisSourceAr?: string;
  /**
   * Hide the Doctor's Revision tab entirely for this subject
   * (no accessible doctor revision — Mohamed's rule: no placeholder
   * section, and never fill it with invented questions).
   */
  hideDoctorRevision?: boolean;
  /** Infographic visual summaries (NotebookLM), lazy-loaded gallery. */
  visualSummaries?: VisualSummary[];
  examMinutes: number;
  /** What is still missing from LMS (lectures / doctor revision / video). */
  gapsAr: string[];
}
