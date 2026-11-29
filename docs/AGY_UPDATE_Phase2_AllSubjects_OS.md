# AGY update — Phase 2 now covers ALL subjects, including OS (owner, 29 Nov ~11:46 IST)

## Scope change
Build ALL subjects now — BEFA (done) + AI + BDS + CN + **OS** (OS is added by this update; the earlier brief said OS is not in this phase — that is superseded).

## OS sources (new files in `proof-source/`)
- `user/files/Long_Answer_Questions.docx` — OS long QB, 75 questions, Units I–V.
- `user/files/Short_Answer_Questions.docx` — OS short QB, 100 questions, Units I–V.
- `user/files/OS_SEE_V_Sem_Model_Paper_1_-_Copy.docx` and `OS_SEE_V_Sem_Model_Paper_2_-_Copy.docx` — OS official model papers SET-1 + SET-2 (convert to PDF for the proof library, same as BDS/CN).
- Merge with `data/OS_analysis.json` questions[] (139), dedupe, unit-wise, HIGH first, rest in a separate section — same rules as §3/§4 of the Phase 2 brief. Answers in the same easy-English exam style. Set `isFullyBuilt: true` for OS only when it is actually complete.

## CN clarification — the files the owner sent this morning contain NO CN
The owner sent 4 files this morning (06:15 IST): `All_5_Papers_Combined.pdf`, `Basics_of_Data_Science.docx`, `BDS_SEE_Model_Question_Paper_CO6.docx`, `DOC-20261104-WA0001.docx`. All four are **BDS only** — there is no CN content in any of them. Do NOT look for CN there.
- CN bank comes from `data/CN_analysis.json` questions[] (69) + `proof-source/user/files/CIE-II_-_V__CN_Question_Bank_-_Nov_2026_for_students.docx` (CIE-2 QB, 30) — as in the Phase 2 brief §3.
- BDS bank: use the new files too — `Basics_of_Data_Science.docx` (BDS QB, SAQ with CO tags), `DOC-20261104-WA0001.docx` (BDS Unit III SAQs), `All_5_Papers_Combined.pdf` (BDS Model Papers 1–5 — same content as the 5 BDS model-paper PDFs already in `proof-source/`, dedupe, do not double-count).

## Deploy fast (owner: "pipeline se deploy kar do jaldi")
After building, push immediately — the GitHub pipeline auto-deploys on push to main. Do not wait for a perfect full pass to push the first subject batch: push per subject as each one is done and self-checked, so the live site updates quickly. After each push, verify the live CloudFront URL returns 200.
