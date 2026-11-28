# AGY BRIEF — Phase 1: BEFA (read this first, then build)

You are building the **Legezt Strategy** prediction website. Read `docs/MASTER_BLUEPRINT_Legezt_Strategy_Website.md` in full before writing any code — it is the law for this project. Work in this folder: `/home/hatch/workspace/legezt-strategy-website`.

## Your model and effort
You are Gemini 4 Hydrogen (XHigh). Take your time, be precise, verify by running and rendering.

## Phase 1 scope — BEFA ONLY (exam Tue 1 Dec 2026)
Do NOT build other subjects yet. Do NOT build backend, login, or AI integration yet.

## Data (only source — never invent)
- `data/BEFA_analysis.json` — 41 topics with tier (HIGH 24 / MEDIUM 11 / LOW 6 / NEW 5), years [2023, 2024, 2025], papers, marks, CO, BTL, in_imp, in_model_paper, evidence. `questions[]` has every extracted question.
- `data/summary.json` — top-5 HIGH for BEFA.
- Verified BEFA answers already written (use these word-for-word where the question matches, same easy-English exam style):
  1. Business cycle + phases (Unit I, 6M)
  2. Define Economics + types of Economics — Robbins definition, Micro/Macro, Positive/Normative (Unit II, 6M)
  3. Demand Forecasting + methods — Survey (consumer survey, sales force opinion, Delphi) + Statistical (trend projection, regression, econometric, barometric) (Unit III, 6M)
  4. Break-Even Analysis — BEP = Fixed Cost / contribution, 5 assumptions, 5 importance points (6M; from CIE-2 QB, NOT Model Paper 1)
  5. Classification of markets with examples — by area, time, competition (perfect competition, monopoly, monopolistic competition, oligopoly), nature of goods (Unit III, 6M)
  6. Methods of Pricing — Cost-Plus, Marginal Cost, Target Return, Going-Rate, Sealed-Bid, Penetration, Price Skimming, Psychological Pricing (Unit III, 6M)
  7. Factors of Production — Land, Labour, Capital, Organisation/Entrepreneur (Unit III, 6M)
- For all other BEFA questions, draft the answer yourself in the SAME easy-English exam style, with a table and/or a simple diagram (SVG) wherever the topic needs one. Mark nothing as "coming soon" — every BEFA question in the JSON gets a full answer behind its green button.

## What to build in Phase 1
1. **Project scaffold** — modern, fast, mobile-first. Your choice of stack, but it must deploy cleanly to AWS static hosting later (Phase 4) and run perfectly on a phone. Keep the build simple (no heavy framework unless it earns its place).
2. **Home canvas** — full-screen blank canvas; big "LEGEZT STRATEGY" frame; click opens the site. Name entry (visitor types their name) → canvas animates the name in big display type. (Storage comes in Phase 4; for now keep the name in local state only.)
3. **BEFA subject page** — Lords logo on top; news-style top ticker strip with the top predictions; BEFA subject image (generate one fitting black-matte + neon, or draw a strong SVG/CSS visual).
4. **Unit-wise SAQ list and LAQ list, separate sections.** Questions ONLY visible at first — no answers on the list.
5. **The question moment:** hover (desktop) / single tap (mobile) on a question → text glows neon + a graph animation rises showing the years it appeared (2023/2024/2025, Main vs Backlog) + repeat count + prediction %. Click again → green **Answer** button → full answer view: question on top, then unit, marks, repeat history, then the easy-English exam-style answer with tables/diagrams where needed.
6. **BEFA rank + marks estimator:** study HIGH-only / HIGH+MEDIUM / everything → estimated confirmed marks out of 60 + S/A/B/C/D/E rank, computed from the JSON tiers and marks. Show the honest note: first LR24 V-sem SEE, pattern-based, not a guarantee.
7. **BEFA dashboard strip:** Keywords, Keynotes, Formulas (as IMAGES — render every formula as a clean image/SVG, never plain text formulas).

## Design (non-negotiable)
Black matte finish + soft glow + glossy 3D glass angles + neon hover glow + 3D-paper feel for questions. No blue headings, no plain template. Desktop pointer changes look on hover; mobile is touch-first (no desktop taskbar/pointer pasted on mobile).

## Done means
`npm run build` (or equivalent) passes; you render/check the key screens (home canvas, BEFA list, one question's graph + answer, estimator) and fix what looks broken; then report: what you built, how to run it locally, and what still needs a human eye. Wait for the go-ahead before Phase 2.
