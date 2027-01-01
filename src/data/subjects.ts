export interface Subject {
  id: string;
  name: string;
  nameAr: string;
  code: string;
  icon: string;
  color: string; // tailwind gradient classes
  examDate: string; // Arabic display
  examTime: string;
  status: "ready" | "soon";
  level: 1 | 2;
  href: string;
  noteAr: string;
  questionTypesAr: string[];
}

/*
 * Level-2 finals (ECU Faculty of Nursing, first semester 2026/2027),
 * from the official schedule Mohamed shared on 2027-01-01.
 * Applied Nutrition is fully built; the rest are placeholders until
 * their lectures/revision are added (reminder 2 days before each exam).
 * Informatics NUR204 confirmed NOT his subject (LMS check 2027-01-01).
 */
export const subjects: Subject[] = [
  {
    id: "applied-nutrition",
    level: 2,
    name: "Applied Nutrition",
    nameAr: "التغذية التطبيقية",
    code: "MED201",
    icon: "🥗",
    color: "from-emerald-500 to-teal-600",
    examDate: "الأحد 3 يناير 2027",
    examTime: "1 – 3 ظهرًا",
    status: "ready",
    href: "/applied-nutrition",
    noteAr: "4 محاضرات مرقمة + مواد مساعدة منفصلة + مراجعة الدكتور + امتحان بمؤقت",
    questionTypesAr: ["MCQ من مراجعة الدكتور ⭐","Matching 5 قصاد 6","امتحان تدريبي بمؤقت"],
  },
  {
    id: "biochemistry",
    level: 1,
    name: "Biochemistry",
    nameAr: "الكيمياء الحيوية (مستوى أول)",
    code: "MED103",
    icon: "🧪",
    color: "from-cyan-500 to-blue-600",
    examDate: "الأحد 3 يناير 2027",
    examTime: "10 صباحًا – 12 ظهرًا",
    status: "ready",
    href: "/subject/biochemistry",
    noteAr: "7 موضوعات من ملفات المحاضرات + أسئلة دليل الدراسة وكويز المعادن — جاهزة",
    questionTypesAr: ["MCQ بشرح عربي","Matching وإكمال","امتحان تدريبي بمؤقت"],
  },
  {
    id: "chinese",
    level: 2,
    name: "Chinese Language",
    nameAr: "اللغة الصينية",
    code: "PU201",
    icon: "🈶",
    color: "from-rose-500 to-red-600",
    examDate: "الثلاثاء 5 يناير 2027",
    examTime: "1 – 3 ظهرًا",
    status: "ready",
    href: "/subject/chinese",
    noteAr: "مراجعة الدكتور 练习一 + ماتشنج بالصور وبصمجة بالجذور وفلاش كاردز",
    questionTypesAr: ["🖼️ Matching بالصور","اختيار الحرف الصيني الصح","Pinyin ومعاني الكلمات"],
  },
  {
    id: "health-assessment",
    level: 2,
    name: "Health Assessment",
    nameAr: "التقييم الصحي",
    code: "NUR202",
    icon: "🩺",
    color: "from-violet-500 to-purple-600",
    examDate: "الأحد 10 يناير 2027",
    examTime: "1 – 3 ظهرًا",
    status: "ready",
    href: "/subject/health-assessment",
    noteAr: "مراجعة الدكتور وبنك الأسئلة + حالات وطبيعي/غير طبيعي",
    questionTypesAr: ["أسئلة حالات Case","طبيعي ولا غير طبيعي؟","تقنيات الفحص الأربع"],
  },
  {
    id: "pathophysiology",
    level: 2,
    name: "Pathophysiology",
    nameAr: "علم وظائف الأعضاء المرضي",
    code: "MED202",
    icon: "🧬",
    color: "from-amber-500 to-orange-600",
    examDate: "الأربعاء 13 يناير 2027",
    examTime: "1 – 3 ظهرًا",
    status: "ready",
    href: "/subject/pathophysiology",
    noteAr: "11 محاضرة مرقمة + مواد مساعدة منفصلة + نقاط تأكيد الدكتور من تسجيل المراجعة",
    questionTypesAr: ["MCQ","Matching","Short Essay: Define / List / Enumerate"],
  },
];
