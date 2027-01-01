# 🎓 ECU Nursing — Interactive Study Site

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-222222?logo=github&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

Hi, I'm **Mohamed**, a level-2 nursing student at the **Faculty of Nursing, Egyptian
Chinese University (ECU)**. Before our Applied Nutrition exam I built a revision site
for my classmates — then classmates from other levels asked for their subjects too,
so it became one home for ECU Nursing subjects: pick your level and subject,
and you get the same study experience for each one.

It brings the whole course together in one place: every lecture as a clear mind map with
Arabic explanations, questions you can solve with instant feedback, the doctor's revision
session turned into interactive practice, and a final exam to test yourself before the
real thing. No accounts, no downloads — just open the link and start studying.

**▶️ Try it live:** https://h7am0.github.io/ECU-Nursing/ *(Biochemistry, Applied Nutrition, Chinese, Health Assessment and Pathophysiology)*

**📢 Community:** revision PDFs and updates are shared on the ECU Nursing Telegram channel —
[https://t.me/ecu_nursing](https://t.me/ecu_nursing)

> Built with my own study structure and review, using AI tools as an assistant for code
> and content organization. Every question and explanation was checked against the
> course lectures and the doctor's revision session.

---

## ✨ Features

- **11 lectures** — Carbohydrates, Fats, Proteins, Vitamins & Minerals, Diabetes Mellitus,
  Atherosclerosis, Hypertension, Peptic Ulcer & Gallbladder Disease, Anemia, Liver Disease,
  and Obesity.
- **Course Map (خريطة المنهج)** — a colour-coded overview page that tells the story of
  the whole course before any revision: the basics (carbohydrates → vitamins & minerals)
  then diseases & diet therapy (diabetes → obesity), each lecture with a one-line idea in
  Arabic, its key concepts, and where you will need it. Start here if you know nothing yet.
- **Lecture diagrams** — key figures from the original lecture files (carbohydrate
  classification, fatty-acid structures, insulin types, fatty liver, apple vs pear
  obesity, AHA dietary guidance) inside the relevant lectures, with Arabic captions.
- **Bilingual mind maps** — every lecture reorganized as a structured mind map in English,
  with a clear Arabic translation under each point, so the concept sticks in both languages.
- **Common confusion points** — comparison tables for the concepts students mix up most,
  with Arabic under every row.
- **Interactive questions per lecture** — 20 MCQ + a dot-to-dot matching game (tap a
  term, then its definition, and an animated line connects the dots; correct pairs
  lock green, wrong lines flash red) + 5 fill-in-the-blank,
  with instant ✅/❌ feedback. Every MCQ (lecture quizzes, final exam, timed-exam
  mistakes report) explains in clear Arabic why the answer is correct, the keyword
  that gives it away in the exam, and why the tempting wrong option is a trap.
  (220 MCQ, 55 matching pairs, and 55 fill-in-the-blank across the course.)
- **Doctor's Revision (مراجعة الدكتور)** — 115 questions from the doctor's revision session,
  solved interactively in the site with Arabic explanations. The 18 questions the doctor
  emphasized are starred ★ and shown first; 45 memorization (بصمجة) items are labelled;
  must-know numbers and exam tips are collected in one place.
  The revision PDFs themselves live on the [Telegram channel](https://t.me/ecu_nursing) —
  the site links students there to download them.
- **Final Revision Summary** — 120 high-yield points from all lectures in accordion cards,
  English with Arabic under each point, for the last hours before the exam.
- **Final Exam** — 50 MCQ + 10 fill-in-the-blank + 5 matching tables covering every lecture,
  with the same instant-feedback system.
- **"Short on time? Start here" fast path** — a guided order (course map → doctor's
  revision → final revision → final exam) designed for the final days before the exam.
- **Quick search (بحث سريع)** — search every lecture, mind map, confusion table and
  question in Arabic or English, with grouped results that jump to the right place.
- **Timed exam mode (امتحان بمؤقت)** — the 50 MCQ final exam against the clock
  (30/45/60/90 minutes), auto-submit at zero, final score and a full mistakes report.
- **Flashcards (فلاش كاردز)** — tap-to-flip 3D cards for must-know numbers and
  memorization (بصمجة) items, with shuffle and know / don't-know tracking.
- **Hard-question stars (⭐)** — bookmark any tricky question while solving and
  review them all in one place before the exam.
- **Per-lecture progress** — completion percentage per lecture and overall,
  saved locally on the student's device.
- **Dark mode by default (الوضع الليلي)** — the site opens in dark mode on the first
  visit (no light flash), with a toggle in the navigation for a clear, high-contrast
  light mode. Your choice is remembered between visits.
- **Mobile-first and shareable** — responsive layout, WhatsApp/Telegram share buttons and
  copy-link, plus a one-time welcome modal pointing students to the Telegram channel.

## 📸 Screenshots

| Home (dark mode by default) | Lecture mind map with diagram |
| --- | --- |
| ![Home page in dark mode](assets/screenshots/home-dark.webp) | ![Lecture mind map with a diagram from the lecture](assets/screenshots/lecture-mind-map.webp) |

| Doctor's Revision — interactive questions | Flashcards |
| --- | --- |
| ![Doctor's Revision interactive quiz](assets/screenshots/doctor-revision.webp) | ![Flashcards for must-know numbers](assets/screenshots/flashcards.webp) |

| Course Map — the big picture first |  |
| --- | --- |
| ![Course Map page with a colour-coded card per lecture](assets/screenshots/course-map.webp) |  |

<p align="center">
  <img src="assets/screenshots/matching-demo.gif" width="360" alt="Playing the dot-to-dot matching game on mobile: tapping a term and its definition draws a green line between the dots" />
  <br />
  <em>The matching game — tap a term, tap its definition, and the line draws itself between the dots.</em>
</p>

<p align="center">
  <img src="assets/screenshots/salah-card-demo.gif" width="420" alt="The salah card with its rotating glowing border; tapping it cross-fades to a dua" />
  <br />
  <em>The salah/dua card on the home page — rotating glowing border, tap to cross-fade to a dua.</em>
</p>

## 🛠️ Tech stack

| Area       | Choice                                   |
| ---------- | ---------------------------------------- |
| Framework  | React 19 + TypeScript                    |
| Build tool | Vite 6                                   |
| Styling    | Tailwind CSS 4                           |
| Routing    | Wouter (hash routing, GitHub Pages-safe) |
| Hosting    | GitHub Pages (built site in `docs/`)    |

All course content lives in typed data files under `src/data/`, so adding or editing a
lecture means editing one file — no component changes needed.

## 📁 Project structure

```
src/
  App.tsx                  # App shell: theme, welcome modal, routes
  main.tsx                 # Entry point
  index.css                # Tailwind + theme tokens (light/dark)
  components/
    Navigation.tsx         # Top bar, dark-mode toggle, mobile menu
    WelcomeModal.tsx       # One-time welcome + Telegram invite
    MindMapSection.tsx     # Bilingual lecture mind map
    ConfusionSection.tsx   # Common-confusion comparison tables
    QuizSection.tsx        # MCQ / matching / fill-in-the-blank with feedback
    StarButton.tsx         # Bookmark a hard question
  pages/
    HomePage.tsx           # Fast path, lecture grid, progress, share
    LecturePage.tsx        # One lecture: mind map, confusion, quiz
    DoctorRevisionPage.tsx # Interactive doctor's revision (115 questions)
    FinalRevisionPage.tsx  # Accordion summary of all lectures
    FinalExamPage.tsx      # 50 MCQ + 10 fill + 5 matching, timed mode
    SearchPage.tsx         # Arabic/English search across everything
    FlashcardsPage.tsx     # Must-know numbers + memorization cards
    StarredPage.tsx        # Review bookmarked hard questions
  data/
    lectures/lec1.ts … lec11.ts   # Per-lecture content and questions
    lectureData.ts               # Shared types + lecture registry
    revisionQuestions.ts         # Doctor's revision questions
    revisionData.ts              # Final revision summary points
    finalExamData.ts             # Final exam questions
  lib/
    storage.ts             # Crash-safe localStorage wrapper
    progress.ts            # Per-lecture completion tracking
    starred.ts             # Hard-question bookmarks
```

## 🚀 Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run typecheck  # TypeScript check, no emit
npm run build      # production build into dist/
npm run preview    # preview the production build locally
```

## 🌐 Deployment

The site is hosted on **GitHub Pages**, serving the production build committed in
[`docs/`](docs/) on the `main` branch
(one-time setup: **Settings → Pages → Deploy from a branch → `main` / `docs`**).
To publish an update, rebuild and refresh `docs/`:

```bash
npm run build
rm -rf docs && cp -r dist docs   # then commit and push
```

Two choices make the site work from a project subpath
(`username.github.io/repo-name/`): Vite is configured with a relative `base: "./"`,
and routing is hash-based, so refreshing or sharing a direct lecture link never 404s.

## 🙏 Acknowledgements

- Prepared and organized for ECU Nursing classmates through the
  [ECU Nursing Telegram channel](https://t.me/ecu_nursing), a voluntary student effort.
- Course content follows the Applied Nutrition lectures and the doctor's revision session
  at the Faculty of Nursing, ECU.
- **Built with AI assistance:** I designed the study structure, organized the course
  content, and directed the project; AI tools assisted with writing and refining the code
  and content. Every question and explanation was reviewed against the lecture material.

## 👤 Author

<div align="center">

<img src="https://telegra.ph/file/19f7cbbf3959941cda6b5.jpg" width="128" alt="Hamo" />

**Hamo • حـمــو**

<a href="https://www.instagram.com/by_7amo/">Instagram <img src="https://cdn.simpleicons.org/instagram/E4405F" width="16" alt="Instagram" /></a>
·
<a href="https://t.me/api_3"><img src="https://cdn.simpleicons.org/telegram/26A5E4" width="16" alt="Telegram" /> Telegram</a>

</div>

## 📄 License

[MIT](LICENSE)
