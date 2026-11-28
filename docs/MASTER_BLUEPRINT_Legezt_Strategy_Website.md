# LEGEZT STRATEGY — Mastermind Blueprint
## The prediction website (Dec 2026 mains) — Master Plan

**Owner:** Jibraan (Mohd Jibraan, Lords BE CSE, V Sem, LR24)
**Built by:** AGY (Antigravity CLI, Gemini 4 Hydrogen, XHigh) — one phase at a time, never all at once. Patrick does NOT write the website code.
**Deployed on:** AWS (literally). Backend like LezzFlow (Node.js + PostgreSQL).
**Exams:** BEFA Tue 1 Dec · OS Mon 7 Dec · AI Wed 9 Dec · BDS Fri 11 Dec · CN Tue 15 Dec 2026 (10 AM–1 PM)

---

## 1. Vision (one line)

A blank canvas that opens into a black-matte, neon-glow, glassy-3D "Legezt Strategy" frame — an award-winning, interactive prediction machine that makes a student feel the paper is already in their hands.

## 2. Sources of truth — NO hallucination

Everything on the site comes from these files only. AGY must never invent a question, a year, a mark, or a repeat count.

- `data/BEFA_analysis.json` — 6 papers, 83 questions, 41 topics (HIGH 24 / MEDIUM 11 / LOW 6 / NEW 5)
- `data/OS_analysis.json` — 8 papers extracted, 139 questions, 69 topics (HIGH 33 / MEDIUM 16 / LOW 20 / NEW 14)
- `data/AI_analysis.json` — 9 papers, 151 questions, 55 topics (HIGH 16 / MEDIUM 12 / LOW 27 / NEW 14)
- `data/BDS_analysis.json` — 5 core papers, 78 entries / 85 sub-questions, 44 topics (HIGH 19 / MEDIUM 12 / LOW 13 / NEW 10)
- `data/CN_analysis.json` — 4 papers (2 proper + 2 related DCN supporting-only), 69 questions, 45 topics (HIGH 3 / MEDIUM 11 / LOW 31 / NEW 13)
- `data/summary.json` — tier counts + top-5 HIGH per subject
- Imp sources (match-check base): BEFA QB + Model Papers 1–7 + CIE-2 QB · OS Long/Short QBs + SEE model papers SET-1/SET-2 · AI 63-question combined v2 + CIE-1 QB + Lords AI QB · BDS 76-question bank + official model paper SET-1/SET-2 · CN 30-question book + CIE-2 QB
- Honest limit on every screen: Dec 2026 is the FIRST LR24 V-sem SEE. Predictions use LR21 papers from other semesters (2023/2024/2025). Pattern-based prediction, NOT a guarantee. BEFA/OS strongest base, BDS strong, AI mixed semesters, CN thinnest (only 2 proper VI-sem papers).

## 3. Design system — "Legezt Strategy"

- **Canvas first:** the site opens on a full empty canvas. In a big frame, "LEGEZT STRATEGY" appears. Click it → the frame opens into the site.
- **Black matte finish** everywhere, with a soft glow. Not flat black — matte, premium, slightly luminous.
- **Glassy 3D glass angles:** cards and panels look like thick glass at an angle, glossy reflections, depth. Best UI, not a plain template.
- **Lords logo** on top, real and clean.
- **3D paper canvas:** questions sit on a paper that looks like a real 3D sheet — as if literally written on paper.
- **News-style top strip** (Times Now India feel): a live ticker band with the top predictions rolling.
- **Pointer magic (desktop):** on hover the mouse pointer's look changes; on a question the text glows neon. On mobile there is NO desktop-style pointer/taskbar — touch gets its own feel (tap = glow + open).
- **Name entry on first visit:** the visitor types their name in a beautiful style. The canvas then animates the name in big display type (no AI hallucination — exactly the name they typed). The name + visit is stored in the database (analytics: how many people the site reached, how they used it).
- **Green Answer button:** on a question, one more click shows a green "Answer" button. Clicking it opens the full exam-style answer in easy English — with the question, tables, and graphs/diagrams wherever needed. On top of the answer: unit, marks, and how many times the question repeated in previous years.
- **Ranks:** S / A / B / C / D / E. The site tells the student plainly: "if you study this much, this many marks out of 60 are confirmed" — per tier, per subject, and overall. The rank system must match the data, not decorate it.

## 4. Interaction — the question moment (the core loop)

1. Subject → Unit-wise list. **SAQ section separate, LAQ section separate.** Never all answers open at once.
2. A question shows ONLY the question first (no answer visible).
3. Hover (desktop) / single tap (mobile) → the text glows neon and a **graph animation** rises from the top: which years it appeared (2023 / 2024 / 2025, Main and Backlog separately), how many times it repeated, and its **prediction %**.
4. Click again → green **Answer** button → full easy-English exam-style answer (tables + diagrams where needed) + unit + marks + repeat history on top.

## 5. Information architecture

- **Home canvas** → name entry → subject grid (BEFA / OS / AI / BDS / CN, each with its own subject image)
- **Subject page** → its own dashboard (never merged with another subject): unit-wise SAQ list, unit-wise LAQ list, **Keywords**, **Keynotes**, **Formulas** (image-based formulas, NOT text formulas), **Diagrams & pictures** — ready to read.
- **Question detail** → repeat graph + prediction % + green Answer button + answer view
- **Settings → "Want to see my proof"** → a separate section listing every subject's model papers as **3D books** — page-flip on desktop, swipe slides on mobile. The proof PDFs live here (his own PDFs: official model papers SET-1/SET-2, previous papers, question banks). Nothing else is dumped on the main screens — the main site stays clean, the proof lives one tap away.
- **Rank & marks estimator** → per subject and overall: study-HIGH-only / HIGH+MEDIUM / everything → confirmed-marks estimate out of 60 + S/A/B/C/D/E rank.

## 6. The 5 phases (AGY builds one at a time)

### Phase 1 — BEFA (first, exam 1 Dec)
Scaffold the project + design system + canvas + BEFA only: unit-wise SAQ/LAQ (questions only at first), the hover/tap repeat-graph + prediction %, green Answer button with easy-English exam-style answers (use the 7 Model Paper 1 LAQ answers already verified in chat where they match; draft the rest in the same style — tables/diagrams where needed), subject images, rank + marks estimator for BEFA, name entry + canvas animation. Done = BEFA fully usable on phone + desktop.
### Phase 2 — OS, AI, BDS, CN
Same pattern, one subject at a time. Each gets its own dashboard (keywords, keynotes, image-formulas, diagrams/pictures), its own subject image, its own rank estimator. No merging across subjects.
### Phase 3 — Proof library + Settings
"Want to see my proof" in Settings: 3D-book viewer (page flip / swipe), all subjects' model papers + previous papers + QBs. Polish the name-entry animation and the home canvas.
### Phase 4 — Backend + AWS deploy
Node.js + PostgreSQL backend (LezzFlow pattern): names + usage analytics in the database, marks/rank data served from the DB, admin view of how many people the site reached. Deploy on AWS (frontend static + backend on EC2, DB on RDS or EC2 — AGY to propose the exact shape and confirm before building).
### Phase 5 — AI integration + launch
AWS Bedrock — Kimi K3 model integrated into the site (plan to be given separately later). Final polish, performance, launch.

## 7. Assets

- Subject images: one strong image per subject (BEFA, OS, AI, BDS, CN), generated/selected to fit the black-matte + neon look.
- Formula images: every formula as an IMAGE (rendered, clean, readable) — never plain text formulas.
- Diagrams: from the existing answer books where they exist (CN diagrams, BDS Venn/five-steps, BEFA break-even), otherwise drawn as clean SVG by AGY.
- ChatGPT may be used to generate images for the site where they make it look best.

## 8. Rules for AGY (non-negotiable)

1. Data comes ONLY from `data/*.json` + the imp sources in §2. Never invent years, marks, repeats, or questions. Blocked/scanned papers stay excluded (see each JSON's `blocked[]`).
2. Easy English answers, exam style, with tables/diagrams where the topic needs them. No answers visible until the green button is clicked.
3. Mobile and desktop are different experiences by design (touch vs pointer) — never a desktop taskbar/pointer pasted onto mobile.
4. One phase at a time. Finish a phase, show it, wait for the go-ahead before the next.
5. Black matte + neon + glassy 3D throughout. No blue headings, no plain template look.
6. Performance: the site must feel instant on a phone.

## 9. Open items (decided later, not blockers)

- AWS shape (S3+CloudFront vs Amplify; EC2 vs RDS) — AGY proposes in Phase 4.
- Bedrock Kimi K3 integration plan — user will give it before Phase 5.
- Drive upload of all source papers (Main vs Backlog folders) — queued, runs alongside the build.
- **GitHub repo (created 29 Nov 2026 ~01:44 IST, public): https://github.com/legexzt/legezzt-strategy-website — first push `b72577e` (scaffold + data + blueprint). Push again after each phase so future changes stay versioned. gh authed as legexzt (HTTPS).**
- **ChatGPT blueprint from the user (coming):** the user will share a ChatGPT-made blueprint of how the site should look / what it should contain. When it arrives, merge it into this blueprint and brief AGY on the changes before the next phase.

## 10. UPDATE — 29 Nov 2026, 01:38 IST (user's voice note)

### 10.1 Scope change: ALL FIVE subjects now
Phase 1 is no longer BEFA-only. **Build all 5 subjects** (BEFA, OS, AI, BDS, CN) with the same pattern — each with its own dashboard, own SAQ/LAQ lists, own rank estimator. BEFA first, then OS, AI, BDS, CN, in that order — but do not stop after BEFA.

### 10.2 ML database + analysis (for everything)
Every subject, every topic, every question gets an **ML layer**:
- A learning database that records how students use the site (what they open, what they finish, which mode they pick, what they revise) and uses it to keep improving predictions and rankings.
- **Analysis per topic:** why this question matters, its repeat pattern, its weight in the paper — not just the prediction %, the reasoning behind it.
- The ML layer must stay honest: it learns from the real data in `data/*.json` + real usage. It never invents a repeat or a mark.

### 10.3 Memory tricks (Yaad karne ki trick) — for everything
Every topic gets **memorization tricks**: mnemonics, acronyms, keyword hooks, story links, visual hooks — in easy Hinglish + English. This is a first-class section on every question/topic, not an afterthought. If a topic has no good trick, AGY must say so honestly, not force a bad one.

### 10.4 Answers are NOT one-type — modes (three-dots ⋮ menu on top)
Every answer opens with a **⋮ (three-dots) menu on top** offering two mode pickers:
- **Difficulty mode (3 modes): Easy / Medium / Hard.** Easy = simplest words, shortest path to the core idea. Medium = standard exam answer. Hard = full depth, extra points, edge cases, examiner-level detail. Switching mode re-renders the SAME answer at that depth — the category/depth of the answer changes, not the question.
- **Length mode (3 modes): Short / Medium / Long.** Short = quick revision (key points only). Medium = balanced exam answer. Long = full detailed answer for someone who wants to read everything. The student picks how much they want to read.
- Both pickers remember the student's choice (stored with their profile in the ML database, Phase 4) so the site opens in their preferred mode next time.
