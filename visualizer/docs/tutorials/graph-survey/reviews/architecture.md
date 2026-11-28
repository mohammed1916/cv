# Architecture feasibility review: GRAPH-STORY-TEMPLATE.md draft

Reviewer angle: can the draft be built on the code that exists today? Read-only review. All line numbers refer to the working tree as of 2026-11-27. The benchmark script is `scratchpad/review/bench.mjs`.

## 0. What the real contract is (facts the draft must build on)

- Frames are plain objects. The workspace consumes only `phase`, `kind`, `activeLine`, `pythonLine` and `message`. `AdaptiveStage.jsx:77` looks up `definition.phases` by `step.phase`, and `AlgorithmWorkspace.jsx:86-90` builds `phaseStarts` from `phase`. Everything else is free-form: 1971 puts state at the top level (`Problem1971/algorithm.js:75`), and 1105 puts it under `snapshot` (`Problem1105/algorithm.js:54-60`). Selectors bridge the two.
- The planner never reads `step.reads`, `step.writes` or `step.transfer`. Reads come only from `visual.reads(context)` (`planner.js:16`). Changes come only from deep-diffing `select(step)` against `select(previousStep)` (`planner.js:14-21`). Transfers come only from `visual.transfer(context)`, and the first valid one wins (`planner.js:59-75`).
- The planner runs per render for one frame pair. `planVisuals` is not memoised (`AdaptiveStage.jsx:72`), and on a reason beat `select` runs a third time (`AdaptiveStage.jsx:85`). The only whole-run pass is `buildAdaptiveSequence` (`planner.js:42-55`), which calls `explain` once per frame. It is called twice: once in `useMemo` (`AlgorithmWorkspace.jsx:63`) and again on each mode switch (`:82`).
- A transfer uses one key for both ends. The overlay looks up `transfer.item` in both regions (`AdaptiveStage.jsx:28-29`), and membership is checked in one `changedVisual` (`planner.js:66-71`).
- Adaptive beats are `{frameIndex, kind:'reason'|'impact', lesson}` (`planner.js:48-51`). Narration expects `beat.scene` and kinds `'code'` and `'effect'` (`tutorialNarration.js:18-31`, `tutorialSequence.js:11-16`).

## 1. Can `createGraphRecorder` sit on the existing frame contract? Yes, with two conditions

It needs no planner change, provided that:

1. **It emits plain frames, and the visual factories translate frame metadata into the planner's hooks.** For example, `reads: ({step}) => step.reads?.[id] ?? []` and `transfer: ({step}) => step.transfer?.to === id || step.transfer?.from === id ? step.transfer : null`. `writes` must not be consumed at runtime, because the planner already derives changes from the diff, and a second source would disagree. Use `writes` only as a **test oracle**: a shared `verifyTrace(run, visuals)` asserts, for every frame, that `planVisuals(...).changedKeys` equals the declared writes (per visual), and that each declared transfer is accepted by `planTransfer`. This is how "one operation per frame" gets enforced, not by API shape.
2. **Snapshots use copy-on-write per structure, not deep copies.** Benchmark (`bench.mjs`, 2,500 cells × 18,000 frames, 695-sized): full copies cost **364 MB of heap**. `planVisuals` costs 0.76 ms per frame and the sequence 1.4 ms, so the planner is not the problem; memory is. The recorder should hand out a new array only for the structure that was written and share references for the rest. Selectors should memoise by snapshot reference (a WeakMap inside the factory) so that `equal()` hits its `Object.is` fast path (`planner.js:3`). Without memoisation, `Object.fromEntries` in selectors (e.g. `Problem1971/visuals.jsx:5`) defeats that fast path on every render.

### Proposed API and location

Split a generic layer from a graph layer. Nothing in the recorder is graph-specific except its verbs.

```
src/components/shared/adaptive/trace.js         // generic, pure, node-testable
src/components/shared/adaptive/verifyTrace.js   // test oracle (planner diff == declared writes)
src/components/shared/adaptive/graph/recorder.js // BFS/DFS/Kahn/UF/Dijkstra verbs over trace.js
src/components/shared/adaptive/graph/visuals.jsx // registration factories
src/components/shared/adaptive/graph/tutorial.js // graphTutorial(family, overrides)
```

```js
// trace.js
const t = createTrace({ code, python, phases })       // phases list is re-exported for definition.phases
t.track('dist', initialArray)                         // named structure, copy-on-write
t.set('dist', v, value)                               // returns old value; marks dist dirty
t.insert('queue', item) / t.remove('queue', item)     // keyed collections, stable item ids
t.frame({ kind, phase, at: 'queue.push(v)', py: 'queue.append(v)',  // resolved like 1971's L()/P()
          message, reads: { dist: [v], graph: [u, `${u}-${v}`] },
          transfer: { from, fromItem, to, toItem, operation, value } })
t.result(value) ; t.run(input)                        // -> { input, result, frames }
```

`frame()` snapshots the tracked structures (sharing the untouched ones), records `writes` from the dirty set, throws if `at` or `py` does not resolve (the guard already in `Problem1971/algorithm.js:44-45`), and resets the dirty set. Graph verbs such as `seed`, `take`, `skip`, `relax` and `find` are 3-line wrappers in `graph/recorder.js`. Keep them optional; a problem can call `t.frame` directly.

Union-find: do not reimplement it. Wrap `AuthoredUnionFind` (`src/problems/families/collectionStories/authoredUnionFind.js:4-25`), which already records find chains and repoints, and emit one frame per op from `takeOps()`. That class uses path halving, so 684 and 721 must pick one rule and make JS and Python agree (684.md, 721.md).

## 2. Required changes

### 2a. Planner: value transfer (and separate item keys for every operation)

The single-key design is the real blocker, more than the missing `'value'` case. 1129 queues `(node, colour)` states and needs graph item `"2"` → queue item `"2:red"`. Dijkstra heaps hold duplicate stale entries per node and need entry ids (e.g. `"e7"`) that are not node ids. 1192 low-link flows from `low` item `"5"` to `low` item `"3"`. 133 sends a node into the clone map. None of these work with `transfer.item` used for both ends.

`planner.js:59-75`:
- Accept `{from, fromItem, to, toItem, changedVisual = to, operation, value}`. Keep `item` as shorthand for `fromItem = toItem = item`, so 1971 is untouched.
- `insert`: as now, on `toItem` in `changedVisual`. `remove`: as now, on `fromItem`.
- `value`: require that `toItem` is in `changed.changedKeys` and is present both before and after (`Object.hasOwn(previousData, toItem) && Object.hasOwn(data, toItem)`), and that `fromItem` is present in the source plan's `data`. If the value did not change (e.g. 1192 `return` where `min` keeps `low[u]`), there is no arrow; the frame's `reads` highlights both cells. Document this in ADAPTIVE-SCENE-PLANNER.md, whose Limits section currently forbids inferring value transfers.
- Also let `planTransfer` consider `context.step.transfer` before iterating `visual.transfer`. Then the recorder's transfer needs no per-visual plumbing.

`AdaptiveStage.jsx`:
- `:28-29`: look up `fromItem` in the source region and `toItem` in the target region.
- `:56`: add `fromItem`, `toItem` and `value` to the effect dependencies.
- `:58`: give the aria-label a value form ("value 4 flows from low 5 to low 3").
- `:61-62`: for `'value'`, render the token as a label carrying `value`, not a bare circle. When `from === to` (same table), draw a curved path so the line does not run across neighbouring cells.

Tests to add in `planner.test.mjs`: value accepted only when the target changed; unchanged target gives `null`; a fromItem/toItem insert with different keys; the existing `'a declared transfer requires a real insertion or removal'` test (`planner.test.mjs:52-59`) must still pass unchanged.

### 2b. GraphTraversalView (`GraphTraversalView.jsx`, 62 problem files import it, so additive only)

- **Edge objects.** At `:51`, accept `[u,v]` or `{u, v, id, colour, label, tone}`. Today's arrays must render the same.
- **Duplicate keys.** `:56` uses `key={`${u}-${v}`}`, which duplicates for parallel edges (1129.md §4). Key by `id ?? index`, and add `data-adaptive-item={id}` to edges so that edges can be transfer and focus anchors (1192 bridges are edge-anchored; 1976 and 1514 read the relaxed edge).
- **Parallel and antiparallel edges.** In the pure model (`graphTraversalModel.js`), compute the multiplicity of each unordered pair and give each edge an offset index. Render `<path>` quadratic curves (offset ±k·12px) when the multiplicity is above 1; keep straight `<line>` otherwise so existing snapshots are unchanged.
- **Edge colour.** Use a `data-colour` attribute plus CSS tokens in `GraphTraversalView.css:5-6` for red/blue/tone, defined for both themes. Do not use inline colours. Add edge legend entries next to `:73`.
- **Edge labels (weights).** Add a midpoint `<text>` (the same as `WeightedGraphView.jsx:33`). This lets one adaptive graph component cover weighted graphs. `WeightedGraphView` bundles table, PQ and op sentences into one region (`WeightedGraphView.jsx:46-68`), which defeats per-visual focusing, and its nodes have no `data-adaptive-item` (`:38`). In the adaptive template the dist table and heap are separate registrations anyway. Leave `WeightedGraphView` alone for its 19 legacy users.
- **More than 24 nodes.** `:5` and `:22-25` replace the drawing with text. With a fixed r=19 (`:63`) and radius ~120 (`graphCircleLayout`, `graphTraversalModel.js:5-12`), 24 is a real crowding limit for a circle. Fix: add a `positions` prop (precomputed by pure layout helpers such as `graphLayeredLayout(n, edges, roots)` for 310's tree and BFS layers), and scale the viewBox with n. The existing focus camera (`:33-35,49`) then zooms to the causal nodes in adaptive mode. Raise the cap only when `positions` is given or the mode is focused; keep 24 for the circle default.
- **Focus.** Edges are hidden unless both endpoints are focused (`:56`). For an edge-anchored read, the focus set must include edge ids as well as nodes. Accept `focusEdges` too.

### 2c. DisjointSetView (`DisjointSetView.jsx`, 10 problem users)

- `:32` dereferences `size[i]` unconditionally, so a forest without size crashes (261, 547, 684 pass none). Fix: `roleAt = parent[i]===i ? (size ? `root, size ${size[i]}` : rank ? `root, rank ${rank[i]}` : 'root') : ''`. Add a `rank` prop.
- `disjointSetModel.js:12-16` always describes union by size. Branch on `op.by` (`'size' | 'rank' | 'none'`). 547 has no rank, which is exactly why its compression matters (547.md §3).
- There are no adaptive anchors. Neither `IndexedSequence` (`:24` has only `data-index`) nor `RootedTreeDiagram` emits `data-adaptive-item`. Add an optional `itemAttr` so that parent cells and tree nodes carry `data-adaptive-item`. Without it, `forestVisual` cannot be a transfer endpoint.

### 2d. HeapView

`HeapView.jsx:16-17` switches to `TutorialHeap` when inside a `TutorialScene`. AdaptiveStage has no such provider, so it renders the normal view. That is fine, but cells are keyed by array position, so each sift changes several keys and the diff will report every swapped slot as a write. `frontierVisual('heap')` should key by entry id (push sequence) and present position as a value, so that a push or pop is one membership change. 1514 and 1976 need this for stale entries.

### 2e. Narration (missing from the draft)

`narrationLine` destructures `beat.scene` (`tutorialNarration.js:18`), but adaptive beats carry `lesson` (`planner.js:48`) with kind `'impact'`. `buildNarrationScript` uses `buildTutorialSequence`, not the adaptive one (`tutorialNarration.js:35`). Any adaptive graph problem given a `narration` prop would therefore throw at `scene.spoken`. 1971 passes no `narration` (`Problem1971/index.jsx:28-33`), which hides this. Section 3c ("spoken effect generated from structured fields") cannot be heard until narration accepts `{lesson}` beats and the audio scripts are regenerated with the adaptive keys.

## 3. Risks

- **Memory and frame count.** See §1: 364 MB for full copies at 695 scale. Copy-on-write plus parser caps are required, not optional. Playback has one beat per frame and reason-first adds more, so 18k frames is unplayable regardless of cost. Cap presets and inputs (433 and 547 already cap; 695 must).
- **Planner cost.** This is negligible per frame (0.76 ms at 2,500 keys). `explain` runs over all frames on every mode switch (`AlgorithmWorkspace.jsx:82`). A family adapter that scans edges per frame (like `incidentEdges`, `Problem1971/tutorial.js:12-20`) is O(F·E): fine at 1971's caps (n≤16, E≤30), but precompute adjacency once per run (WeakMap on `run`) in `graphTutorial`.
- **Bundle.** Problems are lazy chunks (`src/data/problemRoutes.js:5`). Import the factories and recorder by path, not through `components/shared/index.js`, so the shell chunk does not grow. framer-motion is already a dependency of the stage.
- **1971 regression.** 1971's `enqueue` frame does two writes, mark plus push (`Problem1971/algorithm.js:89-92`), and its transfer keys the queue by vertex id. A literal "one write per frame" rule would make the reference integration non-compliant. Either leave 1971 on its hand-written trace (recommended, since it is verified) or migrate it in its own commit with its `algorithm.test.mjs` unchanged. The `item` shorthand in §2a keeps its `visuals.jsx:18-22` working as is.
- **1105 regression.** 1105 is untouched if planner changes are additive. Re-run `planner.test.mjs` and 1105's `algorithm.test.mjs`.
- **GraphTraversalView regression across 62 users.** The key change from `${u}-${v}` to index alters React identity only. Curves apply only when the multiplicity is above 1. Add model tests in `graphTraversalModel.test.mjs` for the offsets and for array-edge passthrough.

## 4. What in the draft is wrong or over-engineered

1. **"One write per frame"** (§3a) is wrong as stated. Real atomic operations write several cells: union writes `parent[b]` and `size[a]` (`authoredUnionFind.js:23`), path halving re-points several nodes in one `find` (`:11`), 1976 `improve` writes `dist[v]` and `ways[v]` (1976.md §5), and 1971 enqueue marks and pushes. Replace it with: **one semantic operation per frame, its writes confined to one code line or group, checked by `verifyTrace`**.
2. **Summary frames that "full mode can expand"** (§3a, batching). Full view and directed modes share one `run.frames` array, and mode switching maps positions by `frameIndex` (`AlgorithmWorkspace.jsx:64-67,82-83`). Two granularities would break that mapping and the narration keys (`tutorialNarration.js:6`). Make the summary one real solver frame (with `reads` listing every miss) in all modes.
3. **"Focus derived from reads/writes, not a hand table"** (§3c). The planner already does this (`focusKeys = reads ∪ changedKeys`, `planner.js:22`). The adapter should only plumb `reads`; it should not compute focus.
4. **"Shared sequence now dedupes by reasonKey"** (§3c) cites the legacy path (`tutorialSequence.js:5-14`, an uncommitted edit). The adaptive path already dedupes at `planner.js:47`. Say so, so that nobody edits the wrong module.
5. **`graphVisual({weighted})` over WeightedGraphView.** Extend GraphTraversalView with edge labels instead (§2b). Bundling table, PQ and graph contradicts the per-region planner.
6. **Recorder verb list mixes families** (`take` is either `dequeue` or `pop`, and so on). Ship the generic `trace.js` plus thin per-family verbs. Do not make one 12-method object the gate for a 20-problem migration.
7. **Missing from the draft:** fromItem/toItem keys (§2a), the narration incompatibility (§2e), DisjointSetView anchors, heap entry ids, and memoised selectors. `transfer` is a single object per frame, so the multi-item handoffs in 310 (layer to next) and 399 (two arcs) must be split into frames or rely on membership diff only. State this.

## 5. Suggested order

1. `trace.js` + `verifyTrace.js` with tests, and the planner fromItem/toItem/value change with tests (no view changes). Run against 1971 by writing `verifyTrace` assertions over its existing trace; the declared writes reveal the two-write enqueue, so the oracle needs per-frame allowance.
2. Additive GraphTraversalView (edge objects, ids, curves, colour, labels, positions) and the DisjointSetView size/rank and anchors fixes, with model tests.
3. 743, then 286 (draft §5 order is fine). Then 684 on wrapped `AuthoredUnionFind`. Fix narration before enabling any `narration` prop on an adaptive problem.
