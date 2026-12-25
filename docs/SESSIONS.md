# Session log

## 2026-12-21: Project created
**Request:** A React test-series site for government and other exams, with a cool name. Backend to be decided later.

**Decisions:** Name "PrepYodha" (domain and trademark not checked). React + Vite + React Router, plain CSS, data in localStorage.

**Built:** Exam search and category filters, sectional and full mock tests, timer with auto-submit and resume, question palette, mark for review, negative marking, results with solutions, attempt history.

**Limits:** 20 sample questions shared by all exams. Timings and marking are demo values. Answers ship to the browser, so scoring must move to the server with the backend.

**Next:** Choose backend (login, question bank, admin panel, server-side scoring, payments).

**Fix (same day):** The app crashed to an empty screen because the scroll effect in `src/App.jsx` returned `window.scrollTo`'s value. Fixed, then clicked through home, exam, test, result and My Tests in headless Chrome with no errors.

## Enhancement 1: Parallax front page and more exams
**Request:** Parallax front page with the best UI; TET, BPSC, Bihar, Railway and all kinds of exams. More enhancements to follow from the user.

**Done:** Layered parallax hero (scroll and pointer), scrolling exam strip, scroll reveal, features and steps sections, footer. 42 exams in 11 categories. New files: `src/lib/useParallax.js`, `src/components/Reveal.jsx`. Checked in headless Chrome at desktop and 390px widths.

**Limits:** Same 20 sample questions for every exam; marking values are placeholders, not official patterns.

## Enhancement 2: Slider, material, dashboard and visual redesign
**Request:** Exams and preparation material visible early with a slider on about half the screen; all test patterns and results viewable; a look that keeps students from leaving.

**Done:** Home top is a slider beside a "Try one now" question. Exams and Preparation material tabs, colour per category, sample result at `/result/sample`, dashboard with stat tiles, accuracy rings and every test pattern.

**Limits:** Material is short starter notes (`src/data/material.js`). Patterns are practice patterns, not official. Results stay in one browser until there is a backend.

## Enhancement 3: Tool tiles instead of slider
**Feedback:** Didn't like the emoji icons or the slider; students of every kind visit, so don't lead with one question type; show all tools side by side; best hover parallax on tiles.

**Done:** Six tool tiles on the home page (mock tests, subject practice, material, results, marks calculator, study timer), own SVG line icons, 3D hover parallax on tool and exam tiles. Removed slider and "Try one now". New routes: `/practice`, `/notes`, `/calculator`, `/timer`.

## Exam logos
**Request:** Real exam logos. User supplies the files; drop them in `src/assets/logos/` (see its README). No logos added yet, line icons show until then.

## Study kit panel
**Feedback:** Make the six tool tiles much better, as a single unit. Merged into one panel with a header and dividers; removed the large faded symbols.

## Student-first top and original icons
**Feedback:** The first emoji icons were better; the top section needed to be much better and student focused. Restored emoji icons; new top section with exam goal buttons and a "My study today" card (streak, tests today, last accuracy, resume).

## Test screen and exam page (2026-12-23)
**Request:** Best UI for the exam page (grid of tests with last-attempt percentage, pending questions, marks, icons), a start dialog with consent, then the test UI.

**Done:** Exam page is a card grid with stat tiles, filters and per-test status (new, in progress with pending count and time left, completed with score ring, accuracy, best and attempts). Start dialog with two consent checkboxes opens the test directly. Test screen: section tabs, A-D options, keyboard shortcuts, Previous and Mark & Next, colour-coded palette with counts, submit summary dialog, mobile palette sheet, leave-page warning, visited-state fix.

**Note:** The leave-page warning blocks headless browser reloads, so browser tests must not reload a running test.

## Report redesign (2026-12-24)
**Request:** Report with pie and bar charts, time per question, all questions with solutions, areas of improvement on the right, badge and quote by percentage, something different from other sites.

**Done:** `src/pages/Result.jsx` now has a rank hero (Recruit, Fighter, Warrior, Commander, Yodha by score %, SVG shield badge, quote, progress to next rank), answers donut, marks ledger, subject strength bars, per-question time bar chart with average line and a "battle strip" timeline, question-by-question review with solutions, filters and jump grid, and a sticky "Where to focus" panel. Test screen now records seconds per question (`attempt.times`). Logic in `src/lib/analysis.js` (unit tested), charts in `src/components/Charts.jsx`.

**Limits:** Older attempts have no times (the report says so). No comparison with other students, since there is no backend data; "where to focus" is rule-based. Rank cut-offs (25/45/65/85%) are my choice, easy to change in `TIERS`. Ideas for later: weak-topic tracking across tests, rank vs other students, shareable score card.

## Header, profile and name-photo parallax (2026-12-25)
**Request:** Show the student's name with a photo in a better parallax way; new header.

**Done:** Floating pill header with active-link pill and a profile chip. Profile (name and photo) in `src/lib/profile.js`, stored only in the browser; photo cropped to 256px. Name and photo show in the header, the home hero greeting, the dashboard and the report hero, with pointer/scroll parallax (`src/lib/usePointerParallax.js`): outlined name watermark, glow orbs, photo and rank sticker moving at different depths.

**Open question:** "the name" was read as the student's own name. If the brand name PrepYodha was meant, tell me.

## Full-width test screen, score ring, tick/cross parallax (2026-12-26)
**Feedback:** Test screen should use the full width; question number, A-D and +/- marks need better styling; report should show marks like 78/100 inside something; ticks and crosses with parallax.

**Done:** Test screen is edge to edge (question card plus 360px palette), 2x2 option cards with coloured A-D chips and a tick when chosen, big gradient question number badge, "+2 correct / -0.5 wrong" pills, palette with answered progress. Report hero has a score ring with marks inside (23.5/40), floating ticks (one per correct, max 7) and crosses (one per wrong, max 7) that drift with pointer and scroll, and a large tick or cross behind each reviewed question that shifts on hover.

## Wide report and dashboard, brighter ticks and crosses (2026-12-27)
**Feedback:** Ticks and crosses were not visible in the report; try full width for report and dashboard.

**Done:** Floating ticks/crosses now brighter with a glow and slow float; question jump grid shows a tick or cross beside each number. Report and dashboard use the `container wide` layout (max 1680px): report has a three-panel stat row, two-column review cards and a 380px focus panel; dashboard has card grids for results and exam patterns. Restored `.slide-cta` button style on the dashboard banner.

**Note:** Floating marks only appear when the attempt has correct or wrong answers (a test with everything skipped has none; the dash icons show in the question grid).

## Question paper and answer keys in the report (2026-12-28)
**Request:** View question paper, your answer key, and the system's correct answer key in the report.

**Done:** Report has a bar of four buttons opening `src/components/PaperModal.jsx` (portal modal): Question paper (no answers, grouped by section), Your answer key (letter per question with tick/cross/dash), Correct answer key (from the question bank), Compare (table with marks). "Print / Save as PDF" uses the browser print dialog; print CSS shows only the open paper. Keys checked against the question data.

## GitHub (2026-12-29)
Repo initialised on branch main, remote origin = github.com/aksuhana/PrepYodhaTestSeries-Frontend-Web. First commit pushed with README.md only; the rest of the project is not committed yet.

## Question paper redesign with watermark (2026-12-29, branch development)
**Request:** Watermark on the question paper, a more beautiful paper, and better icons for the question paper and answer key buttons.

**Done:** The question paper is now an A4-style sheet: brand header, candidate name and photo, exam title, info strip, general instructions, coloured section bands (A to D), numbered questions with lettered option circles, footer. A diagonal watermark ("PREPYODHA" plus the candidate name and date) is an inline SVG so it prints; checked in a generated PDF. The four report buttons are now icon cards with new line icons (`src/components/PaperIcons.jsx`); the same icons are on the modal tabs and buttons.

**Gotcha:** The class name `sheet` is already used by the test screen's mobile palette overlay, so the paper uses `qp-sheet`.

**Not committed yet:** these changes are on the development branch, uncommitted.

## Language modes: ENG, हिन्दी, हिन्दी/ENG (branch development)
**Request:** Translation with three modes. ENG as before, Hindi where everything is Hindi, and Hindi/English showing both.

**Done:** A switch in the header (and in the start modal and the test bar) saves the choice in `py:lang`. The English sentence is the dictionary key: `src/i18n/hi.js` maps it to Hindi, `src/i18n/translate.js` (pure) fills `{vars}` and joins "hindi / english" in both mode, `src/i18n/LangContext.jsx` gives components `useLang()` (`t`, `name`, `word`, `title`, `kind`) plus `<Lx en hi>` for content and `<LangSwitch>`. Every page, the report, paper modal, charts, the "Where to focus" advice (`focusPlan(test, attempt, t)`), rank names and quotes are translated. Questions and revision notes carry Hindi in `src/data/questions.hi.js` and `material.js`. In both mode content shows Hindi first with a small English line under it.

**Checked:** `npm test` (15 pass, including a scan that every `t('...')` key exists in `hi.js`, placeholder parity, every question/note has Hindi), build, headless Chrome through all pages in hi and both modes at 1280px and 390px: no missing keys (`window.__missingHindi`), no horizontal overflow, no errors.

**Limits:** English-section questions (synonyms, grammar) stay English on purpose, with Hindi solutions. Only the 20 sample questions exist. Exam acronyms stay in Latin letters. In both mode the greeting in the report repeats the name ("Rahul, ... / Rahul, ..."). Hindi wording was written by Claude and should be reviewed by a native speaker.

**Not committed yet:** changes are on the development branch, uncommitted.
