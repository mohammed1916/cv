# Guided learning: visuals first, text optional

Status: plan recorded 2026-12-10. Problem 2086 is the first integration; other guided visualizers are not migrated.

## Rules the user set

1. A guided scene never shows only a sentence. Every scene draws the array from the interactive view (`IndexedSequence`), or a case/flow visual built from it.
2. Narration words highlight the state they name (`narrationFocus.js`): "hamster" lights hamster cells, "bucket" lights bucket cells, "house" lights the house. The caption marks the same words.
3. Step i and step i+1 are both drawn. Cells that changed between them play an arrival animation.
4. Future: a control enables or disables the text narration, so the visuals must carry the lesson on their own. Animation must not depend on the sentence.

## Done (2086)

- `HamsterTracks` (`src/problems/Problem2086/HamsterRowVisual.jsx`) draws the hamster and bucket rows with `IndexedSequence`, the interactive view's array. The interactive view's `renderVisual` uses it too.
- `HamsterRunStepper` plays a real trace one frame at a time. Edge scenes, Problem-stage scenes, the intuition scene and the alternatives all use it.
- Rule scenes reuse the case visuals (`RULE_CASE`).
- Alternatives draw the padded or inspected string as an array, next to their code.

## Open

- **Text-off mode:** add a control (`narration: on | off`) to `GuidedLearningJourney`. With text off, the caption shows only the step title and the visual. Every scene must still show the lesson when text is off. Test each scene in both modes.
- **Position highlights:** "the hamster at the end" or "two hamsters between" need position terms (`end`, `between`) that map to cell indices. Not built.
- **Other problems:** each guided visualizer needs a `terms` map and visual scenes. Problems that still use text-only scenes must be migrated before text-off can ship.
- **Shared component:** `HamsterTracks` is problem-specific. Move the focus-role logic into a shared array helper once a second problem needs it.
- **Browser check:** the guided view was not opened in a browser after this change.

## Acceptance

- Every guided scene in the problem renders an array, not only a caption.
- Narration words highlight the matching state in the same step.
- Step i and step i+1 both show, and the changed cells are visible in step i+1.
- With text off, each scene still makes sense from its visual.

## Requirements and intuition (2026-12-10 revision)

- The **Requirements** stage shows only requirements derived from the question: each hamster needs a bucket, the bucket is adjacent, only empty cells take buckets, and no empty neighbour means -1. Each scene highlights the `.algorithm-sequence__cell` elements the requirement is about. No placement or rule is drawn.
- The **Intuition** stage is derived from the requirements. Its one scene plays a single pass and shows that each hamster is decided once. It does not repeat the rules.
- Edge-case and rule scenes were removed from Requirements. They show solutions, so they belong in a later stage, if at all.
- Not built: a per-step "introduce / do not re-introduce" rule. Highlights currently pulse whenever a cell gains a focus role.

## Overview scenes (2026-12-13)

- The overview stage of a guided problem must draw data, not its question. `GuidedProblemWorkspace` takes a `renderOverview` prop; when it is missing, the stage falls back to the question text, so every problem that still uses the fallback is unmigrated.
- Problem 3732 is migrated: `renderOverview` draws the first example's array with `IndexedSequence`.
- Remaining work: give each other guided problem a `renderOverview` built from its own data, then check text-off mode once it exists.
- The CSS for these stages is shared by class name (`template-stage`, `tpl-scene__*` in `TemplateStage.css`), not by inheritance. Problems reuse the classes; they do not extend a base class.

## Status: migration is HALF DONE (not complete, not verified)

- The bulk migration of `index.jsx` files to `createProblemPage` was reverted. Those changes are in `git stash` (`stash@{0}`, "guided-migration index.jsx changes"). They were not reviewed or built, and they dropped working `AlgorithmWorkspace`, `StepModeWorkspace`, `storyGuide.json` and `LearningScenes` wiring, so do not reapply them as-is.
- Only the guided workspace and the 16 problems already using it are migrated. Problem 3732 remains the reference.
- Known gaps in the guided view that block further migration: no visual tied to the learning input on the problem and overview scenes; the timeline is not linked to the scene's playback index; narration appears twice (caption and trace scene).
- Committed in the follow-up commit, unreviewed: about 1,159 `templates.js` files from the bulk run, `edgeCases.js` files from the stopped 15-problem run (Problems 121, 206, 217, 417, 3658, 3983–3992), `src/problems/Problem133/templates.js` (changed by the bulk run), and `docs/tutorials/guided-migration/` (batch lists and status files). The `templates.js` files may contain copied statement text; review them before use.
- Not committed: stray `index.jsx-E` backup files (Problems 140, 843, 3905) and macOS `._` metadata files. Delete them.
- The `docs/tutorials/guided-migration/` status files record the bulk run's claims. Treat them as unverified.
