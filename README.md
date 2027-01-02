# ECU Nursing

![Subjects](https://img.shields.io/badge/subjects-5-16b9e8) ![Study modes](https://img.shields.io/badge/study_modes-practice_%2B_timed_exam-8b5cf6) ![License: MIT](https://img.shields.io/badge/license-MIT-22c55e)

A volunteer student effort to make shared nursing revision material easier for classmates to use. ECU Nursing brings the subjects, bilingual study notes, and practice tools together in one place. It is independent and is not affiliated with Egyptian Chinese University.

**[Open the study site](https://h7am0.github.io/ECU-Nursing/)**

> **Join the ECU Nursing Telegram channel** for revision updates and new material: **[t.me/ecu_nursing](https://t.me/ecu_nursing)**

## Screenshots

### Home page

![Arabic home page with the five subjects](assets/screenshots/home-ar.png)

### Practice and timed-exam modes on a phone

![Health Assessment practice and timed-exam options on a phone](assets/screenshots/health-assessment-modes-mobile.png)

### Health Assessment timed exam on a phone

![Health Assessment timed exam question view on a phone](assets/screenshots/health-assessment-timed-exam-mobile.png)

## Subjects and current content

Counts below are from the current source data. **Unit MCQs** are questions attached to topics or lectures; they are separate from the timed exam sets.

| Subject | Study units | Unit MCQs | Doctor-source material | Timed exam practice |
| --- | ---: | ---: | ---: | --- |
| Applied Nutrition | 11 lectures | 220 | 115 doctor-source questions | 1 set of 50 MCQs; practice also has 10 fill-ins and 5 matching sets |
| Biochemistry | 7 topics | 82 | 6 doctor-source questions | 1 set of 30 MCQs |
| Chinese Language | 7 lessons + 1 radicals review | 63 | 78 doctor-source questions | 1 set of 20 MCQs |
| Health Assessment | 10 lectures | 29 | 356 doctor-source questions | 3 distinct forms of 40 MCQs each |
| Pathophysiology | 13 lectures | 108 | No separate question bank; 47 doctor-emphasis points | 1 set of 26 MCQs |

Doctor-source questions are kept separate from expected exam practice. Health Assessment's three timed forms use distinct questions selected from the doctor's revision bank. The current timed practice does **not** have three forms for every subject.

## Features

- Arabic-first navigation with English course terms and bilingual mind maps and explanations.
- Lecture and topic sections with clear navigation, comparison material, and question practice.
- Untimed practice with immediate feedback, plus timed exams where students choose the duration.
- Separate doctor-revision and expected-exam material where it is available.
- Flashcards and other practice activities on supported subjects.
- A Telegram channel link for updates and shared revision material.

## Technology

React 19, TypeScript, Vite 6, Tailwind CSS 4, and Wouter. The site is built for GitHub Pages with hash-based routes.

## Run locally

```bash
npm install
npm run dev
```

To check types and build:

```bash
npm run typecheck
npm run build
```

The production build is generated in `dist/`. GitHub Pages serves the deployed site from `docs/` on `main`.

## License

[MIT](LICENSE)
