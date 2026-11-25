# Migrating visualizers to the shared AlgorithmWorkspace

Goal: every problem visualizer renders through `src/components/shared/AlgorithmWorkspace.jsx`
(input, examples, playback, code panel, phase navigation, docking), while keeping the
problem's own unique scene. Balance: shared shell for consistency; bespoke scene for teaching.

## How coverage is measured

`queue.txt` lists the 540 folders whose `index.jsx` import graph does NOT reach
`AlgorithmWorkspace.jsx` or `AlgorithmStoryWorkspace.jsx` (Problem17 was the pilot).
The audit is an import-graph reachability check, not a grep. Re-run it after each batch:

    node scripts/audit-workspace-migration.mjs

Progress is recorded in `PROGRESS.md` (one line per problem).

## The recipe (one problem)

1. Read the old `XVisualizer.jsx` (or `Visualizer.jsx`), its `storyGuide.json`, and its
   `config/examples/*.js` presets. Keep the presets; do not add copied LeetCode examples.
2. Create `algorithm.js` with:
   - `phases` — `{id,label,description}` for each state the visual shows.
   - `parseInput(text)` — validates; throws a clear Error for invalid input and for
     official-constraint violations.
   - `buildTrace(parsed)` — the real algorithm, deterministic, returns
     `{input, result, frames}`. Each frame is a complete snapshot (no shared mutable
     arrays): `phase`, `activeLine` (pseudocode line), `message`, plus whatever the scene needs.
     Frames must never reference later state.
   - `code` — language-neutral pseudocode lines (array of strings).
   - `python` — complete, runnable Python solution.
   - `pythonLineMap` — pseudocode line → Python line for every line a frame highlights.
   Solver logic stays unrestricted; any visual limit must be labelled as a visual limit.
3. Create `algorithm.test.mjs`:
   - an independent oracle (brute force or a different formulation, not the solver's own code);
   - `assertWorkspaceRun` on representative inputs (validates phases and lines);
   - the Python solution run with python3 against the oracle, if python3 exists.
4. Create the scene `<Name>Scene.jsx` taking `{run, step}`. Move the unique visual from the old
   component into it. It must read only `step`/`run` (no hooks, no own playback, no own input).
   Put styles in the scene's `<style>` or a `.css` file it imports.
5. Rewrite `index.jsx`:
   ```jsx
   const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })
   const definition = { ...algorithm, number, parse: parseInput,
     build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
     inputLabel, examples, complexity, question, approaches }
   export default withProblemStory(() => <AlgorithmWorkspace definition={definition}
     renderVisual={({run, step}) => <Scene run={run} step={step} />} />, storyGuide)
   ```
   Keep `withProblemStory` and `storyGuide.json` (the narrative panel).
6. Delete the old visualizer `.jsx`/`.css` only after `grep` shows nothing else imports it.
7. Verify: `node --test src/problems/<Name>/algorithm.test.mjs`.

## Shared helpers

- `src/components/shared/workspaceAlgorithm.js`: `defineWorkspaceAlgorithm`
  (normalises code lines) and `assertWorkspaceRun` (fails fast on unknown phase or missing line).
- Do not edit existing shared components inside a batch. If a visual pattern repeats across
  problems, add a NEW shared component file and reuse it; report it in the batch summary.

## Rules

- Do not publish LeetCode statement text or examples. Use authored presets and wording.
- Keep the algorithm's real state visible: active item, candidate, best, processed/unprocessed,
  each labelled in text as well as colour.
- Do not commit from a batch agent. The coordinator commits each verified batch.
- Do not touch folders outside the assigned batch, `public/`, `scratchpad/`, or the dirty
  `public/sitemap.xml`.
- Browser acceptance is not available in this environment (no Playwright). Record it as
  pending; do not count tests or a build as browser acceptance.
