import type { Lecture } from "../data/lectureData";

export interface TopicNavigation {
  group: string;
  title: string;
  arabicTitle: string;
  sourceLabel?: string;
}

const stripLectureNumber = (title: string) =>
  title.replace(/^Lecture\s+\d+\s*:\s*/i, "").replace(/^Lesson\s+\d+\s*·\s*/i, "");

const stripArabicLectureNumber = (title: string) =>
  title.replace(/^المحاضرة\s*[0-9٠-٩]+\s*:\s*/, "").replace(/^الدرس\s*[0-9٠-٩]+\s*·\s*/, "");

/**
 * Navigation labels follow Mohamed's reviewed 1 January LMS inventory.
 * This only changes menu labels/grouping; lecture content is untouched.
 * A lecture number is shown only where that inventory names it clearly.
 */
export function topicNavigation(subjectId: string, topic: Lecture): TopicNavigation {
  if (subjectId === "chinese") {
    if (topic.id === 8) {
      return { group: "مواد مساعدة منفصلة", title: topic.title, arabicTitle: topic.arabicTitle };
    }
    if (topic.id === 3 || topic.id === 7) {
      return {
        group: "الدروس",
        title: `Lesson ${topic.id} · Title unreadable in source [تحتاج تأكيد]`,
        arabicTitle: `الدرس ${topic.id} · العنوان غير مقروء في المصدر [تحتاج تأكيد]`,
        sourceLabel: `Lesson ${topic.id}`,
      };
    }
    return {
      group: "الدروس",
      title: topic.title,
      arabicTitle: topic.arabicTitle,
      sourceLabel: `Lesson ${topic.id}`,
    };
  }

  if (subjectId === "health-assessment") {
    const numbered = topic.id === 1 || topic.id === 3 || topic.id === 4;
    return {
      group: "موضوعات المادة",
      title: numbered ? topic.title : stripLectureNumber(topic.title),
      arabicTitle: numbered ? topic.arabicTitle : stripArabicLectureNumber(topic.arabicTitle),
      sourceLabel: numbered ? `L${topic.id}` : undefined,
    };
  }

  if (subjectId === "pathophysiology") {
    if (topic.id <= 11) {
      return {
        group: "المحاضرات المرقمة",
        title: topic.title,
        arabicTitle: topic.arabicTitle,
        sourceLabel: `Lecture ${topic.id}`,
      };
    }
    return {
      group: "مواد مساعدة منفصلة",
      title: stripLectureNumber(topic.title),
      arabicTitle: topic.arabicTitle,
    };
  }

  // Biochemistry is not on Mohamed's LMS: keep its seven supplied-file
  // topics in their existing order and with their existing titles.
  return { group: "موضوعات المادة", title: topic.title, arabicTitle: topic.arabicTitle };
}

export function groupedTopics(subjectId: string, topics: Lecture[]) {
  const groups: { name: string; topics: { topic: Lecture; nav: TopicNavigation }[] }[] = [];
  for (const topic of topics) {
    const nav = topicNavigation(subjectId, topic);
    let group = groups.find(g => g.name === nav.group);
    if (!group) {
      group = { name: nav.group, topics: [] };
      groups.push(group);
    }
    group.topics.push({ topic, nav });
  }
  return groups;
}
