# AGY UPDATE — 29 Nov 2026, 01:38 IST (read before continuing)

The user changed the scope. Read `docs/MASTER_BLUEPRINT_Legezt_Strategy_Website.md` §10 in full — it is now part of the brief. Summary of what changes for your build:

## 1. Scope: ALL FIVE subjects now (not BEFA-only)
Build BEFA first, then OS, AI, BDS, CN in that order, same pattern each. Data files are all in `data/`: `BEFA_analysis.json`, `OS_analysis.json`, `AI_analysis.json`, `BDS_analysis.json`, `CN_analysis.json` + `summary.json`. Do not stop after BEFA.

## 2. ML database + analysis (everything)
- Design the data layer so every subject/topic/question has an ML record: usage (opens, finishes, mode picked, revisions) feeding back into predictions and rankings.
- Per-topic **analysis**: why the question matters, repeat pattern, weight in the paper — the reasoning behind the prediction %, not just the number.
- Never invent repeats/marks. ML learns from `data/*.json` + real usage only.
- For Phase 1, build the ML-ready schema + the analysis display; the live learning loop wires up with the backend in Phase 4.

## 3. Memory tricks (Yaad karne ki trick) — every topic
Every topic gets a memorization-trick block: mnemonics, acronyms, keyword hooks, story links, visual hooks — easy Hinglish + English. First-class section on each question/topic page. If a topic genuinely has no good trick, write "no standard trick — learn it by the keyword hook" honestly instead of forcing one.

## 4. Answers are NOT one-type — ⋮ menu (three dots, top of every answer)
Every answer view has a **⋮ menu on top** with two pickers:
- **Difficulty: Easy / Medium / Hard.** Easy = simplest words, core idea only. Medium = standard exam answer. Hard = full depth + extra points + edge cases. Same answer re-rendered at that depth.
- **Length: Short / Medium / Long.** Short = key points only (quick revision). Medium = balanced exam answer. Long = full detailed answer.
- The answer content must exist in all 3 lengths × 3 difficulties where the topic supports it; where a topic is too small for a real Long/Hard version, say so in the UI instead of padding with filler.
- Remember the student's picked modes (local state for now; DB in Phase 4).

## 5. What stays the same
Black matte + neon + glassy 3D, canvas + name entry, hover/tap repeat-graph + prediction %, green Answer button, SAQ/LAQ separate, per-subject dashboards (keywords, keynotes, image-formulas, diagrams), rank + marks estimator per subject, proof library in Phase 3, AWS + backend in Phase 4, Bedrock Kimi K3 in Phase 5.
