# AGY BRIEF — Onboarding Slides + User Profile (Preview Only)

Owner instruction (29 Nov 2026 ~23:12 IST, user message in Hindi, paraphrased):
first-time visitors must understand the site before exploring; returning users must never
re-enter their name.

## Rules
- Work on a NEW branch `onboarding-profile`, branched from `audit-redesign` (NOT main).
  Preview only: do NOT push to main, do NOT deploy to production. Owner reviews first.
- Use ONLY real numbers from `data/*_analysis.json` and the subject banks. Never invent
  counts, years, marks, or percentages.
- Keep the existing design system (folded gunmetal Z, matte charcoal frame, ivory paper,
  Graphite/Paper/Midnight themes, reduced-motion support). Keep the existing name slip
  where it fits; do not break the entrance.

## 1. Onboarding — 4–5 slide presentation on first entry
- Shows BEFORE the main site, on a first visit only (until submitted).
- Big headlines, one idea per slide, swipe/scroll or Next button, final slide has
  Submit — then the site opens for exploring.
- Slide content (real data only):
  1. What this is: Legezt Strategy — Semester V exam prep from real Lords papers,
     3 years (2023, 2024, 2025), 43 papers.
  2. The numbers: 5 subjects (BEFA, OS, AI, BDS, CN), 1,144 questions total
     (BEFA 198, AI 291, BDS 207, CN 112, OS 336), 14 real proof PDFs.
  3. How prediction works (honest labels only): HIGH / MEDIUM / LOW tiers from repeat
     evidence — "Appeared in X of Y archived papers" with years; never
     "confirmed / guaranteed / lock".
  4. Features inside: full question banks HIGH-first, "Sabse Important — Exam Mein
     Aane Wale", easy-English answers, handwritten formula/diagram images, real
     proof PDFs, rank projection per unit.
  5. Name + start: "What should we call you?" (optional) — Submit — explore.
- Keyboard + touch accessible; respects reduced-motion; works at 360/390/768/1440px.
- After submit, never show the onboarding again for that profile (unless the profile
  is removed).

## 2. User profile — sign up once, stay signed in
- One-time name entry (from the onboarding final slide, or the existing name slip).
  Store the profile LOCALLY now (localStorage) so the name persists across visits on
  the same device/browser — no re-entry, ever.
- Profile menu (visible after sign-in): display name shown; two actions:
  - Disconnect / Sign out — clears the active session but KEEPS the saved name, so
    next visit the name is already there (one tap to continue).
  - Remove profile / Delete my name — deletes the saved name entirely; next visit
    shows onboarding + name entry again.
- Design the profile store as a small module with a clear seam (e.g.
  `src/data/profileStore.ts`) so a server-side user database can replace local
  storage in Phase 4 (backend) without touching the UI — the server database is
  what will carry the name across devices. Do NOT build the server backend in this
  pass; do NOT invent a backend.
- No passwords, no emails, no OTP — name only.
- Add to the verification matrix: onboarding flow at 360/390/1440, name persists
  after reload, disconnect keeps name, remove deletes name, reduced-motion entrance.

## Deliver
- Commit on `onboarding-profile` only. Update the preview report / before-after
  screenshots for this feature. Wait for owner review.
