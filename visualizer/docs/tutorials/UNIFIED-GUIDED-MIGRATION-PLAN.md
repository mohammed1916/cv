# Unified guided-learning migration plan

Status: plan written 2026-12-13. Owner: assistant, with the user approving each phase.

## Goal

Every guided problem shows visuals on every stage and narrates every step, with one shared mechanism. No problem gets its own bespoke pipeline when a shared default can carry it. A problem-specific piece is added only where the shared default cannot show its mechanics.

## Scope (measured 2026-12-13)

- 4,073 problem folders.
- 13 problems use `GuidedProblemWorkspace` (217, 3658, 3732, 3983–3992).
- 467 problems use the older `LearningScenes` path.
- 1,547 problems have a `storyGuide.json`.

## The unified contract

Each guided stage declares, in one place:

1. **Overview visual:** the data the problem works on (an array, grid, graph or string), drawn from the first example's input. Default: `exampleArray` in `GuidedProblemWorkspace.jsx`. Override with `renderOverview`.
2. **Scene narration:** every scene has a narration for each beat. Narration names the state it refers to and the code that causes it.
3. **Bridge:** each stage ends with one line: what is established, what is still open, and why the next stage answers it.
4. **Alternatives:** each approach is a sequence: motivation, idea, state and operations, small trace on the shared example, correctness, cost and limit, bridge. The comparison and recommendation is one scene inside the Alternatives stage.
5. **Implement:** the chosen approach is built from parts (state, loop, condition, update, return). Each part gives reason → code line → effect on the trace. The finished code is not shown at the start.
6. **Patterns and transfer:** after the built solution, not before. (Pending the user's decision; the code currently puts them before Alternatives.)

## Phases

**Phase 0 — shared default (done 2026-12-13, uncommitted):** `GuidedProblemWorkspace` draws the first array in the first example as the overview when no `renderOverview` is given. Builds clean.

**Phase 1 — the 13 workspace problems.** For each: check the overview, the Alternatives narration, the trace narration (state / decision / consequence / invariant), and the bridges. Fix 3732's parser and algorithm limits first (the statement allows 10^5 elements).

**Phase 2 — Alternatives and Implement shared scenes.** Replace the full-code block in `GuidedAlternativeScene.jsx` with the sequence above. Add one shared comparison scene. Add a shared "build from parts" scene driven by the problem's step data.

**Phase 3 — the 467 `LearningScenes` problems.** Apply the same overview default and narration rules through the shared path. Do not write per-problem scenes unless the shared default fails the acceptance checks.

**Phase 4 — the remaining storyGuide problems.** Migrate in batches, checking each batch against the acceptance checks.

## Acceptance checks (every problem)

- The overview shows data, not only a sentence.
- Every scene's narration names the state and the code that caused it.
- Each stage ends with a bridge.
- Each approach has a visual trace and a stated limit.
- The approach chosen in the comparison is the one built and traced.
- No narration is inferred from state alone where the code reads or branches without a mutation. Those reads are authored explicitly.

## Risks

- Scale: 4,073 problems cannot each get hand-written scenes in one pass. The shared default and the batches are the only realistic path.
- Problem-specific numeric limits (such as 3732's 10^5) can break a shared trace. Each batch checks its parser against the recovered statement.
- Browser checks were not run for these changes. Each phase needs one.

## Next step

Phase 1, starting with 3732 (limits, then the recommended approach). Then the other 12 workspace problems in order.

## Status update (2026-12-14)

- **Input presets:** `src/components/shared/inputPresets.jsx` holds the array and string presets. The guided workspace overview uses them, reusing `IndexedSequence` with no new CSS. Problem 3732's duplicate overview is removed.
- **Patterns:** moved after Implement in `guidedTemplate.js`.
- **Bridges:** `BRIDGES` in `guidedTemplate.js` gives each stage a generic "why next" line, appended to the scene's last caption.
- **Not done:** problem-specific bridge wording; the Alternatives comparison scene; the Implement "we chose this approach" line; the keyword-to-visual resolver; the create-new-component rule in CLAUDE.md; the enforcement script; all Phase 1–4 migration work.
- **Not verified:** no build, test or browser check has run since the presets and bridges were added.
