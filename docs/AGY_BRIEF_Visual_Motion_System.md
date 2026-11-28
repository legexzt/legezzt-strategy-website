# AGY BRIEF — Visual & Motion System (29 Nov 2026)

**Source:** the owner's design brief (29 Nov 2026) + the two page-by-page design
references in `docs/design-references/`:
- `Legezt-Strategy-Desktop.pdf` — 16 pages, 960×560
- `Legezt-Strategy-Mobile.pdf` — 16 pages, 400×810 (portrait)

Read both PDFs before building. They are the visual reference for every screen
below. The text brief governs motion and behaviour; the PDFs govern look and
layout. Where they disagree, follow the text brief and note it.

**Scope:** apply this brief to the CURRENT phase (BEFA first, then OS, AI, BDS,
CN — all five subjects, per the 29 Nov scope update). Preserve working routes,
content, owner controls and every custom mode already configured.

## 1. Art direction

A carefully made study folio. Materials:
- **Matte charcoal** for the outer frame, **brushed gunmetal** for the sculptural
  Z, **warm ivory** for paper, **deep jade** for actions.
- Metal: fine directional grain, ONE readable bevel, ONE broad studio reflection.
- The Z must stay recognizable on a phone at normal brightness.

## 2. Hero artwork

`assets/hero-z.png` is generated: a folded gunmetal Z, brushed grain, silver
highlight on one folded edge, on a **white background (NOT transparent yet)**.
Your job: **prepare an isolated Z asset from it before applying motion**
(remove the white background cleanly — e.g. rembg — or rebuild the cut-out).
Keep as separate layers: Z, matte frame, ivory name slip, lettering, contact
shadow, rear light. Render the brand name and form as **live text** (sharp,
accessible, editable). Give the asset a well-lit resting appearance so it still
looks finished when motion is disabled.

## 3. Desktop entrance (1440px)

- At rest: Z inside a wide matte frame, faint rear light just strong enough to
  separate the frame from the dark canvas.
- Pointer enters the frame: at most **3° tilt** and **~4px travel**. Mask a soft
  moving reflection to the metal silhouette. Contact shadow shifts slightly in
  the opposite direction. Studio light stays upper-left throughout.
- Move the reflection ONLY while the pointer moves. On pointer exit, ease
  everything back to rest in **~250ms**.
- **Standard cursor across the page; pointer cursor only over the clickable
  frame and controls.**
- Click or keyboard activation: slide the dark sleeve aside over **~450ms**.
  Reveal the ivory name slip from inside the same physical frame. As the sleeve
  lifts, widen and soften the shadow beneath its edge. "What should we call
  you?" stays still and readable. **Focus the input when the reveal finishes.**
- Enter submits the name. Use the entered spelling in the welcome, then reveal
  the subject covers.
- **Top edge completely empty throughout the entrance and name-entry sequence.
  NO navbar, hamburger, account icon, or Study / Practice / Notes / Library
  links. The frame itself is the entrance.** (The sidebar nav in the PDFs
  appears only AFTER entering the app.)

## 4. Phone entrance (390px and 360px)

- Portrait composition. Z larger relative to the frame. Entry affordance within
  easy thumb reach. Dedicated mobile crop with room for the entire silhouette.
- Finger-down: compress the frame slightly and brighten one beveled edge.
  Release: open the sleeve in the same tap.
- A normal vertical swipe continues scrolling WITHOUT opening the frame.
- Reveal the name slip vertically, like a card drawn from a pocket. Keep the
  prompt, input and continue arrow visible when the software keyboard opens.
  **Test at 360px width.**
- Touch feedback directly under the finger. No simulated mouse cursors,
  hover-only actions, or gyroscope dependencies.

## 5. Materials through the website

- **BEFA cover:** dimensional ledger detail (open accounts ledger, books,
  pencil — see Desktop p3–4 / Mobile p3–4).
- **Computer Networks cover:** connected-node detail (nodes + links, globe +
  laptops on mobile — see Desktop p3, p5 / Mobile p3, p5).
- Desktop covers tilt gently on hover. Mobile: show a glimpse of the next cover
  when horizontal swiping is available.
- Once a student opens a question, settle the surface flat. Exam text, tables,
  graphs and formulas stay steady while reading.
- Desktop: hover or keyboard focus reveals the question-history panel. Mobile:
  the first tap reveals it. A separate green **"View Answer"** button opens the
  answer. **Preserve the student's scroll position when they return.**

## 6. Proof reader

- Page-curl effect ONLY for the corner being turned.
- Desktop: arrow keys + click controls. Mobile: one-page swipes.
- Zoomed pages pan naturally. Book (Spread) / Mobile (Single) view toggle and
  zoom controls as in Desktop p16 / Mobile p16.

## 7. Themes, modes and owner control

- **Appearance under Settings.** Three curated themes:
  - **Graphite** (charcoal, gunmetal, ivory)
  - **Paper** (warm off-white, graphite, forest green)
  - **Midnight** (deep navy, cool silver, pale blue)
- Preview each theme using the actual Z, a paper sample and an action button.
  Save the student's choice between visits. Theme switcher lives in Settings so
  the opening canvas stays clear.
- **Owner-only admin area** (create it — it does not exist yet): let the owner
  replace artwork, adjust the accent, rear-light strength and motion intensity,
  choose the default theme, and enable/disable individual effects. Provide
  **Preview, Publish and Restore Defaults**.
- **Keep existing custom mode names and behaviour intact** — the answer ⋮ menu
  (Easy / Medium / Hard difficulty + Short / Medium / Long length), the ML usage
  database + per-topic analysis, and memory tricks (29 Nov scope update).
  Appearance preferences work independently of study modes. An owner's new
  default theme applies to students who have not already chosen one.

## 8. Screens (from the PDFs — build these, in this order)

Desktop (16): 1 Entrance · 2 Your name · 3 Choose a subject · 4 BEFA
dashboard · 5 Computer Networks dashboard · 6 Unit question bank (SAQ/LAQ
toggle) · 7 Model paper questions · 8 Question history (hover/focus panel +
View Answer) · 9 Exam answer (Law of demand, table, Exceptions) · 10 Revision
Desk (Keywords / Key Notes / Formulas / Diagrams, formula cards) · 11
Reference card (Break-even point, zoom, Previous/Next) · 12 Study planner
(30 min / 1 hour / 2 hours, Start session) · 13 My preparation (Hello,
[target grade S/A/B/C/D/E], progress, Resume revision) · 14 Settings (Display
name, Reduced motion toggle, "Want to see my proof?") · 15 Proof Library
(subject picker, BEFA Model Papers, Open original) · 16 Original paper reader
(spread, curl corner, Book/Mobile toggle, zoom, Previous/Next).

Mobile (16): same flow, portrait: 1 Entrance (Tap to enter) · 2 Your name
(vertical slip) · 3 Choose a subject (book covers, swipe) · 4 BEFA dashboard
· 5 CN dashboard (Units I–V, roman numerals) · 6 Unit question bank (unit
chips, SAQ/LAQ) · 7 Model paper questions · 8 Question history (tap + View
Answer) · 9 Exam answer (paper sheet, Back to question) · 10 Revision Desk
(swipe cards) · 11 Reference card (Card 12 of 48, pinch to zoom) · 12 Study
planner (time chips, session list, Start session) · 13 My preparation (ring,
Revised 2 / To revise 3) · 14 Settings (Account / Preferences / About) ·
15 Proof Library (BEFA / CN segmented control) · 16 Original paper reader
(single page, curl corner, swipe one page at a time, pinch to zoom).

## 9. DATA TRUTH — the mocks contain placeholder content. Never copy it blindly.

- Mock covers say **"6 Units"** — WRONG for BEFA. Real unit counts come from
  `data/*_analysis.json` (BEFA = 5 units; OS/AI/BDS/CN per their JSONs).
- Mock marks ([12 Marks], [2], [4], [6]) are placeholders — use the real marks
  from the JSONs (`questions[]` / `topics[]`).
- **"Backlog history pending"** — our source papers DO have Main vs Backlog
  classification. Use real backlog evidence where it exists; never show
  "pending" for data we have.
- **"Grade thresholds pending"** — compute from data or omit; never invent
  thresholds.
- Mock question texts are examples — real questions come from
  `data/*_analysis.json` + the 7 verified BEFA answers (see AGY_BRIEF_Phase1).
- Mock "Model set 1" maps to the REAL model papers in the data (BEFA Model
  Papers 1–7, etc.). Model Sets keep their original question order.
- "Card 12 of 48" — card counts come from real data.
- Session times in the mock (35 min, 50 min) are estimates — derive from the
  student's real pace (1 question = 30–60 min, ~6/day) or label as estimates.
- The laurel-Z crest / shield-Z is a secondary mark — use it only where the
  mock shows it (unit bank header, model set header). The hero Z stays the
  folded gunmetal one.

## 10. Implementation and review (STOP before the next phase)

- Layered image approach. Load the entrance artwork first; defer subject
  artwork until needed.
- **Respect reduced-motion preferences** with an immediate reveal or short
  fade (also honour the in-app Reduced motion toggle). Every action must remain
  available by keyboard AND touch.
- **Review gates — do not move to the next phase until the owner has seen:**
  1. Entrance at **1440px** desktop width and at **390px and 360px** phone
     widths.
  2. A short motion recording for EACH device: resting Z → pointer/touch
     response → sleeve opening → name entry → arrival at the subject covers.
  3. One theme change and the reduced-motion entrance.
  4. **Then PAUSE for owner review.**
