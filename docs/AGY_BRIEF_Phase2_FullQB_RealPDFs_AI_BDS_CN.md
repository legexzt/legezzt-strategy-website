# AGY brief — Phase 2: Full question banks, real proof PDFs on S3, prediction-% box, rank on unit, AI + BDS + CN

## Context — owner review, 29 Nov ~11:38 IST
The owner checked the live site (https://ds8kyv01sufpf.cloudfront.net/) himself. Verdict: BEFA-only depth is not enough. The changes below are mandatory, in this order. **Stop the verification-suite CDP probe loop now — do not run more probes until the build in this brief is done.** The probe loop has failed 5 times on the same navigation hang; park it and build.

## 1. Real proof PDFs on Amazon S3 (proof library) — owner's top complaint
- The proof library / model-paper reader must show the REAL PDFs, not mock content. Where the site shows syllabus / model-paper viewing, the real PDFs were missing.
- Source files are already on this machine in `proof-source/`:
  - `answers-output/Legezt_Strategy_BEFA_Model_Paper_1.pdf` … `_7.pdf` — BEFA model papers 1–7 (real PDFs, use as-is).
  - `user/files/BDS_SEE_Model_Question_Paper_CO6.docx` — BDS official model paper SET-1 + SET-2 (convert to PDF).
  - `user/files/SEE-Que_paper_CN_26-27.docx` — CN official model paper (convert to PDF).
  - `user/files/AI_CIE-1_Question_Bank_-2026-27_0_c23d.docx` — AI CIE-1 question bank, Units I–III (convert to PDF; AI has NO official LR24 model paper — do not invent one, this bank is the AI proof item).
- Convert docx → PDF on this machine (LibreOffice headless if available, else a python renderer — keep the original question order, black text).
- Put the finished PDFs in `public/proof/` (Vite copies `public/` → `dist/` automatically). The pipeline already syncs `dist/` to S3, so the PDFs deploy with the site and are served from CloudFront at `/proof/<file>.pdf`. This IS the Amazon storage the owner asked for — the site's S3 bucket, `proof/` prefix. Do NOT create a second bucket. Do NOT put PDFs anywhere else.
- Wire the proof reader to these real files: subject picker → paper list → open the real PDF (spread/curl on desktop, single-page swipe on mobile, zoom + pan, per the visual brief §16). Keep the original question order in every paper.

## 2. Prediction-% square box on the PDF reader
- When a model paper PDF is opened, show a small SQUARE box at the top of the reader, over the PDF, showing the prediction number for what is on the page — e.g. "98% — ye aa sakta hai" / "Unrelated".
- Data source: `data/*_analysis.json` — every question has tier (HIGH/MEDIUM/LOW), years, papers, `is_new`. The % comes from the existing prediction-% logic (repeat history across 2023/2024/2025 + IMP + model paper). Map each proof PDF's questions to their %; show the % for the current page's questions (highest % on the page, or per-question where the layout allows).
- Labels: HIGH → "aa sakta hai"; MEDIUM → "aa sakta hai (medium)"; LOW / NEW / `is_new` → "random — yaad kar liye to aa sakta hai" / "unrelated" where the data says so. Never invent a % — if a question has no repeat evidence, show "no repeat data" instead of a number.

## 3. FULL question bank per subject (not just model papers)
- The owner found Unit 1 showing only 4–6 BEFA questions — the bank currently shows model-paper questions only. Fix: the question bank must contain EVERY question, unit-wise, complete.
- BEFA: `proof-source/answers-output/build-befa-zeeshan/extracted.json` = the FULL BEFA QB (154 questions: SAQ 69 + LAQ 85) — this is the file the owner re-sent today (`BEFA_Question_Bank_2026_0_x3t7.docx`, byte-identical to the earlier QB). Merge it with `data/BEFA_analysis.json` questions[] (83 paper questions), dedupe, unit-wise.
- AI: `data/AI_analysis.json` questions[] (151) + `proof-source/answers-output/AI_SAQ_LAQ_Questions_Units_I_V_Combined_v2.pdf` (63: SAQ 24 + LAQ 39, CIE-1 reconciled) — merge, dedupe, unit-wise.
- BDS: `data/BDS_analysis.json` questions[] (78) + `proof-source/answers-output/Legezt_Strategy_BDS_Model_Papers_With_Answers.pdf` (76 questions with answers: CIE-1 + CIE-2 + syllabus-gap) — merge, dedupe, unit-wise.
- CN: `data/CN_analysis.json` questions[] (69) + `proof-source/user/files/CIE-II_-_V__CN_Question_Bank_-_Nov_2026_for_students.docx` (CIE-2 QB, 30 questions) — merge, dedupe, unit-wise.
- OS is NOT in this phase — do not build OS content now (its catalog data stays as-is).
- Answers: reuse the 7 verified BEFA answers word-for-word. For every other question, draft in the SAME easy-English exam style as the BEFA answers (short, direct, tables/diagrams where needed). HIGH questions get full answers first; MEDIUM/LOW get at least a core answer. Never invent questions, years, marks or repeats — everything comes from the sources above.

## 4. Ordering: HIGH first, random ones separate
- In every unit's question bank: HIGH-priority questions FIRST (top section, clearly marked). Then a SEPARATE section below for the rest — headed so the student understands these are "yaad kar liye to randomly aa sakta hai" (MEDIUM/LOW/NEW). Never mix the two sections.

## 5. Rank projection on unit click
- When the student clicks a unit, show RIGHT THERE on the unit view: "If you study these answers → X marks out of 60 → Rank S / A / B / C / D / E".
- Extend the existing marks estimator (`src/data/estimator.ts`, BEFA) to every unit of BEFA, AI, BDS, CN using the real data (question marks, tier weights, repeat history). Rank bands must match the data — never invent thresholds; if a band cannot be computed from data, say so.

## 6. Build AI, BDS, CN fully (like BEFA)
- Same depth as BEFA for AI, BDS, CN: dashboards, question bank (SAQ/LAQ separate, unit-wise), answers with Easy/Medium/Hard + Short/Medium/Long menu, memory tricks (Hinglish + English), formulas as images, keywords/keynotes, revision desk, study planner, proof library, settings/themes.
- Set `isFullyBuilt: true` for AI, BDS, CN in `src/data/subjectsCatalog.ts` ONLY when that subject is actually complete. OS stays `false`.
- Keep all existing BEFA work intact. Do not change the design brief, the data JSONs, or the verified BEFA answers.

## 7. Self-check before pushing (owner's explicit instruction)
- After building, CHECK IT YOURSELF before pushing: `npm run build` must pass cleanly (tsc zero errors); run the review-gate suite (desktop 1440 + mobile 390/360 + reduced-motion + one theme change) and inspect the screenshots yourself; fix what is wrong; only then commit + push. The pipeline auto-deploys on push — verify the live CloudFront URL returns 200 after the push.
- Do not download or run `modern-web-guidance` (denied before — supply-chain risk). Do not put any credential/key/secret in the repo, workflow, or logs.

## Order of work
1. Proof PDFs (§1) + % box (§2) first — the owner's top complaint.
2. Full question banks + ordering (§3, §4).
3. Rank on unit (§5).
4. AI + BDS + CN full build (§6).
5. Self-check + push (§7). Push after each milestone.
