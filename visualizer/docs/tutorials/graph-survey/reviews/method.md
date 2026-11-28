# Throughput review of GRAPH-STORY-TEMPLATE.md: a new authoring and verification method

Scope: read-only review. The only files written are in this `review/` scratchpad: `method.md`, `jsx-loader.mjs`, `register.mjs`, `ssr1971.mjs`, `meta-cost.mjs` and `proto/{storyKit,story743,run743}.mjs`. Other files in `review/` belong to other reviewers. Every number below was measured in this session unless it is marked as given.

## 0. Baseline: what one directed integration costs today

| Integration | Files | Lines | Where the lines go |
|---|---|---|---|
| 1606 | 10 | 2,624 | visual 541, CSS 761, algorithm 559, tests 314 |
| 100 | 9 | 1,302 | visual 432, CSS 292, algorithm 241, tests 118 |
| 1105 | 12 | 441 | spread across 12 small files |
| 1971 (graph reference) | 8 | 391 | algorithm 99, tests 80, BfsTutorial 58, tutorial 50, index 34, storyGuide 31, visuals 28 |

743 currently has 1,032 lines, and 610 of them are a dead legacy component (`NetworkDelayTime.jsx/.css`). 286 has 333 lines.

1971 shows the problem. After subtracting shared pieces, about 250 of its lines are hand-written per problem:
- hard-coded reason table;
- hand focus logic, `incidentEdges`;
- a bespoke `FocusedGraph` crop;
- hand-written per-kind `variables`;
- ad-hoc tests that re-assert the same invariants every problem needs.

The draft template's recorder (section 3a) fixes how frames are made. It still leaves four separate per-problem artefacts: the tutorial adapter (3c), the visuals (3b), hand tests, and a narration route entry in `scripts/build-tutorial-narration.mjs`. That script imports eight routes statically, so every new tutorial also edits a shared script. At 20 graph problems, this is where the cost goes.

## 1. New authoring pipeline: one story spec per problem

**Principle:** each problem authors **one declarative file**. Everything else is derived from it: frames, line mapping, tutorial scene, spoken text, narration script and contract tests. The draft has rec/tutorial/visuals as three layers. Here they collapse into one spec plus shared family kits.

### 1a. Files for one graph problem

```
src/problems/Problem743/
  meta.js            (unchanged, 9)
  story.js           (~75)  code + python text, kinds{line, py, title, why, show, say}, state(), solve(input, s, rec)
  presets.js         (~25)  authored inputs only (no statement examples)
  index.jsx          (~10)  export default graphStoryRoute(story, presets, { family: 'dijkstra' })
  story.test.mjs     (~6)   import { story } ...; storyContract(story, { presets, random: gen.weightedDigraph(200), oracle: ref.bellmanFord })
  __snapshots__/743.narration.txt  (generated, reviewed in diff)
shared (written once per family):
  src/components/shared/story/storyKit.js        defineStory, recorder, tutorial adapter, storyContract
  src/components/shared/story/families/dijkstra.js  visuals [graph, heap, dist, settled, result] + item keys + default reasons
  src/components/shared/story/gen.js, ref.js     seeded input generators + independent oracles (BFS, UF, Bellman-Ford, Kahn)
```

The per-problem total is about **125 lines**, against 391 for 1971 and 1,032 for 743 today. `storyGuide.json` and `withProblemStory` are removed. The phase list is derived from `kinds`.

### 1b. Worked example for 743 (prototype, runs today)

The prototype is in `review/proto/`:
- `storyKit.mjs` (59 lines): shared.
- `story743.mjs` (78 lines, 30 of them code and python text): per problem.
- `run743.mjs`: harness.

One kind entry looks like this:

```js
relax: { line: 'dist[v] = d + w', py: 'dist[v] = d + w',
  title: 'Record the faster arrival', why: 'A shorter route was found, so the neighbour time improves.',
  show: ({step}) => `dist[${step.v}]: ${step.old} → ${step.dist[step.v]}`,              // on-screen notation
  say:  ({step}) => `Going through node ${step.u} costs ${step.d} plus ${step.w}, which beats ${t(step.old)}, so node ${step.v} now arrives at time ${step.dist[step.v]}.` },
```

The solver calls the recorder at the exact operation:

```js
if (d > s.dist[u]) { rec('stale', { reads: ['dist'], at: { d, u } }); continue }
s.settled.push(u); rec('settle', { reads: ['dist'], writes: ['settled'], at: { d, u } })
...
} else rec('keep', { reads: ['dist','graph'], at: { d, u, v, w } })
```

**Measured result:** `node run743.mjs` takes **0.24 s**. It ran 3 authored presets and 200 seeded random digraphs, with **0 contract failures**. All 8 kinds were reached, including `stale` and `keep`, the two outcomes that the 743 report found missing. The results agree with the existing solver on every input. Spoken lines are generated from structured fields, for example *"Going through node 3 costs 2 plus 3, which beats time 8, so node 2 now arrives at time 5."*

The 743 report flagged a settle shown one frame late, a silent stale-pass, a missing relax-fail frame and a missing popped distance. All four disappear by construction, because each `rec()` call sits on the branch it describes.

The prototype found one limitation. The oracle in it is the legacy 743 solver. A real `ref.bellmanFord` must be independent, as 1971's union-find check already is.

### 1c. Recorder rules enforced at record time (throw, not lint)

- Each kind resolves `line`/`py` from code text. A missing line throws, so code-to-trace drift fails immediately. This catches the 133/684/721/1514 mismatch class if the displayed code is the spec's `code`.
- At most one entry in `writes` per frame.
- The snapshot is a `structuredClone` of `state`, so frames are immutable.
- Unknown kinds throw.
- `transfer` items carry stable keys (`${d}-${u}` for the heap, `r-c` for grid cells).

### 1d. Family kits remove the visuals and focus code

`families/<family>.js` exports `visuals(story)`, built from the planner contract: `select`, `reads` derived from `step.reads`/`step.writes`, and `transfer` taken straight from the frame. It also exports default `why` texts, so a spec may omit `why` for standard kinds.

There are 5 kits: bfs, dfs, kahn, union-find and dijkstra. They cover the 20 surveyed problems. Unique mechanics are spec fields, not forks of the kit:
- 1129 colour state goes in `state` plus a `skip-colour` kind;
- 695/1192 return values use a `ret` kind with `transfer.operation: 'value'`.

### 1e. 286 in the same shape (sketch)

- `kinds`: `seed`, `dequeue`, `discover`, `set`, `enqueue`, `skip`, and `done`, with a `skip` reason field set to wall, gate or taken.
- Family kit: `bfs` with `grid: true`. The item key is `r-c`.
- `solve` is the current 30-line loop with `rec()` calls.

The estimate is 80 to 90 lines of spec. The 49-line `WallsAndGatesScene` grid renderer becomes the kit's `gridVisual` and is reused by 542, 994 and 1162.

## 2. Verification without a vite build per problem

Run these three layers in order. Each one is a node process scoped to one folder.

| Layer | Command (proposed) | Measured | Catches |
|---|---|---|---|
| A. Contract | `node --test src/problems/Problem743/story.test.mjs` | 0.24 s (prototype) / 0.31 s for current 1971 tests | wrong answers (oracle and random inputs), unreachable kinds, symbols in speech, empty scene fields, frame flood (`maxFrames`), line drift |
| B. SSR render | `node --import ./register.mjs ssr.mjs 743` | **0.42 s total** for 1971 (0.25 s imports, 18 ms to render 18 views over 9 frames) | render-time ReferenceErrors, bad props, focus nodes missing from the DOM (`data-node` check) |
| C. Narration snapshot | `story.test.mjs` writes `<id>.narration.txt` and fails on diff unless `UPDATE=1` | <0.1 s | wording regressions, unreadable speech; reviewers read prose, not code |

Layer B notes. `review/jsx-loader.mjs` is a 22-line Node module hook. It compiles `.jsx` with `rolldown/experimental` `transformSync`, which is already installed through vite 8, so no new dependency is needed. It stubs `.css` imports and resolves vite-style extensionless imports. Rendering uses `react-dom/server` `renderToStaticMarkup` inside `TutorialContext.Provider`. This works today on 1971 (`review/ssr1971.mjs`): every frame renders in both normal and scene modes, and there were zero missing focus nodes. Add `eslint --rule no-undef` limited to the changed folder (what `scripts/verify-visualizers.mjs` checks) for paths SSR does not execute.

The existing scripts already show why Layer C pays off. In `public/tutorial-audio/scripts/100.json`, an impact line reads *"Call isSameTreep with q."* That is the result of `speakable` collapsing `isSameTree(p, q)`, and no test noticed. A reviewed `.narration.txt` diff would have.

Narration build: replace the static imports in `scripts/build-tutorial-narration.mjs` with a scan for `src/problems/*/story.js`, or add a 1-line `narration: true` flag in the spec. New tutorials then never touch the shared script.

Keep `vite build` for acceptance batches, for example every 10 problems or once before deploy, plus the browser spot-check. Do not run it per problem.

## 3. Build/dev speed fixes, ranked by gain/risk

### Measured facts

- `/Volumes/S` is exFAT with an **allocation block of 262,144 bytes** (`diskutil info`). A 2.3 KB file therefore occupies 256 KB. Example: `public/problems` holds 4,091 pages of about 2 KB each, but `du` reports **4.0 GB** for it. `dist` reports 6.7 GB on disk.
- **94,529** `._*` files exist outside node_modules, plus 13,313 inside it and **47,265** in the parent `.git`. Git prints a `non-monotonic index .git/objects/pack/._pack-*.idx` error on every command.
- The vite root also contains the git-ignored `solution/` folder: 33.8k files plus 38.7k AppleDouble files. Neither `functions/` (14k files, with its own node_modules) nor `local-reference/` (8.9k) is ignored by the vite watcher, and `dist` holds 23k files.
- `build-seo-pages.mjs` **already writes only when content changes** (committed in 8648f837). The "rewrites ~4.1k pages" premise is out of date. Its remaining churn is that `lastmod` is set to `TODAY` on every one of the 4,092 sitemap URLs. `public/sitemap.xml` is dirty right now with 4,092 changed lines. Importing 4,089 `meta.js` files takes 0.48 s serially when warm (0.31 s in parallel), and reading 4.1k pages takes 0.6 s. Most of the 4.4 s measured earlier is therefore cold exFAT metadata I/O, not CPU.
- Dev: `problemRoutes.js` and `implementedProblems.js` each eager-glob `../problems/*/meta.js`. The dev server serves those **4,089 modules as separate requests** on first page load. This is the main reason dev cold load is slow. The build copes because it bundles them into `problem-catalog`.

### Ranked fixes

| # | Fix | Gain | Risk | User action? |
|---|---|---|---|---|
| 1 | **Move the working copy to APFS.** Either the internal disk (16 GB free) or an APFS sparsebundle on the USB disk: `hdiutil create -size 40g -type SPARSEBUNDLE -fs APFS -volname viz ~/viz.sparsebundle` then `git clone`/`rsync -a --exclude '._*'`. This ends the AppleDouble files, the 256 KB clusters, the build error -70 and the git pack errors in one step. | very high (all I/O) | low; one-time move. The dirty tree must be preserved: rsync it, do not re-clone over it. | **yes.** The user picks the location and disk space. |
| 2 | **Clean the AppleDouble files:** `dot_clean -m` on the repo and on `.git`, or `find . -name '._*' -delete` plus `git` `multi-pack-index write`/`gc`. This fixes the git index errors and the `vite build` public-copy failure until they are recreated. | high | low (metadata-only files), but they come back on exFAT | **yes**, destructive on the tree. Also suggest `defaults write com.apple.desktopservices DSDontWriteNetworkStores true` (this does not stop AppleDouble on exFAT; only #1 does). |
| 3 | **Build output on APFS:** `build.outDir: process.env.VITE_OUT_DIR ?? 'dist'`, with the local loop using `VITE_OUT_DIR=/tmp/viz-dist`. `emptyOutDir` then deletes 23k files on APFS in milliseconds instead of on exFAT. The deploy keeps `dist`. | high (7.3 s given vs. failing) | low | config change; deploy unchanged |
| 4 | **Filter the public copy:** `build.copyPublicDir: false` plus a 15-line `closeBundle` plugin that copies `public/` with `fs.cpSync(..., { filter: p => !path.basename(p).startsWith('._') })`. This fixes the error -70 failure without user action. | high (build works) | low | no |
| 5 | **Watcher ignore:** `server.watch.ignored: ['**/._*', '**/solution/**', '**/functions/**', '**/local-reference/**', '**/docs/**', '**/dist/**', '**/scratchpad/**', '**/public/problems/**']`. This cuts about 150k watched paths. | high for dev start and RAM | very low | no |
| 6 | **Replace the dev meta glob with one module:** a vite plugin `virtual:problem-metas` (or a prebuild-generated `src/data/metaIndex.js`) that reads the 4,089 meta files once and emits one module. Both `problemRoutes.js` and `implementedProblems.js` import it. Lazy `index.jsx` globs stay. Dev drops from about 4k module requests to 1. | high (dev cold load) | medium: `ALL_PROBLEMS` ordering and keys, and the duplicate-key logic in `problemRoutes.js`, must be retested | no |
| 7 | **Take `build:seo` out of `prebuild`.** Run it only in `build:firebase`/deploy (`predeploy`). Set `lastmod` from the meta file's git date, or drop `lastmod`. | 4.4 s saved per local build; ends the daily 4,092-line `sitemap.xml` diff | low (crawlers do not need daily lastmod) | no |
| 8 | **Skip the definition-groups prebuild when unchanged.** `build-definition-groups.mjs` rewrites `baseAlgorithms.js`, `definitionGroups/*.js`, `definitions.js` and the index on every `predev`/`prebuild`. Make it write only on change, or skip it when the inputs' mtimes are older than the outputs. | 0.5 s plus fewer HMR and full reloads at dev start | low | no |
| 9 | **Narrow dependency scanning:** set `optimizeDeps.entries: ['index.html']` and keep `include`. This stops the first-run scanner from crawling every lazy `index.jsx` when the lockfile changes. | medium (cold `vite` start) | low | no |
| 10 | Keep `bundleReportPlugin` and `manifest` only for `check:bundles` runs (`--mode audit`). | small | low | no |

Order of work without user action: 4 → 5 → 3 → 7 → 8 → 6 → 9. With user action: do **1** first, which also makes 2 unnecessary and removes most of the reason for 3 and 4.

## 4. Changes I would make to the draft template

1. Merge 3a, 3b and 3c into **one spec per problem** (section 1 above). The recorder, tutorial adapter and narration all read the same `kinds` table. Delete `storyGuide.json` for migrated problems.
2. Add **generated contract tests** (`storyContract`) to the template. They must include "every kind reachable from some preset". This would have caught 261, where the cycle preset is rejected by the edge-count gate.
3. Add an **independent oracle per family** in `ref.js`, plus seeded random generators in `gen.js`, shared across the 20 problems.
4. Make the **narration snapshot** the review artefact. The user can approve story wording without running the app.
5. The definition of done per problem should be: Layers A, B and C green, plus the `no-undef` lint on the folder. Batch the vite build and the browser check per wave, not per problem.
