# Graph story template — draft from a 20-problem survey (2026-11-27)

Status: **draft for review, nothing migrated.** Built from read-only analyses of 20 graph visualizers. Per-problem reports (trace runs, gaps, proposed kinds, spoken lines) are in [graph-survey/](graph-survey/) (`<ID>.md`); reviews in [graph-survey/reviews/](graph-survey/reviews/). Reference integration: 1971.

Surveyed: 133, 207, 210, 261, 286, 310, 323, 399, 433, 547, 684, 695, 721, 743, 785, 797, 1129, 1192, 1514, 1976.

## 1. What the 20 share

Five mechanisms cover all 20. Each has the same skeleton: *take an item from a frontier → look at one neighbour → either skip it (condition only) or change one structure → move an item between structures*.

| Family | Problems | Frontier | Per-node table | Core event kinds |
|---|---|---|---|---|
| BFS / state BFS | 1971, 286, 433, 1129, 133, 785 | queue | visited / dist / colour / clone map | seed, dequeue, scan, skip, mark, enqueue, done |
| DFS / backtracking | 323, 695, 797, 399, 207, 1192 | stack / call stack / path | visited / state / disc+low | enter, scan, skip, call, **return(value)**, finish, done |
| Kahn / peeling | 210, 310 | queue or layer | indegree / degree | seed, dequeue, decrement, wait, ready, done |
| Union-find | 261, 547, 684, 721 | edge list / matrix | parent (+rank) | take-edge, find-hop, compress, compare, union, same, done |
| Dijkstra | 743, 1514, 1976 | heap | dist (+ways) / settled | pop, stale, settle, edge, improve, keep, tie, done |

## 2. Defects that repeat (fix in the recorder, not per problem)

| Defect | Seen in | Consequence |
|---|---|---|
| No `kind` field; one `phase` covers two outcomes | all 20 | Reason-first cannot explain skip vs take separately |
| Failing condition has no frame (skip, keep, wait, relax-fail, bridge test false) | ~17 | The decision that teaches the rule is invisible |
| One frame performs several writes (pop+mark+push, mark+answer+enqueue) | 323, 1129, 210, 310, 547 | Effect cannot be tied to one code line |
| Recursive return / unwind not traced | 207, 399, 695, 797, 1192 | Values computed by returns (area, product, low, false) appear from nowhere |
| Displayed code differs from traced algorithm | 133 (Python is DFS), 684 & 721 (Python path-halves, JS does not), 1514 (heap code, linear-scan trace), 1976 (claims heap) | Code→Effect correspondence is false |
| Wrong label after mutation | 1976 (improvements labelled ties), 743 (settle shown one frame late) | Story states the wrong cause |
| Stale `storyGuide.json`, legacy `withProblemStory` | ~15 / 6 | Story dock duplicated or misleading |
| Frame flood | 433 (~90% bank misses), 547 (218 frames for 12 nodes), 695 (~18k on 50×50) | Narration becomes unbearable |
| Shared view limits | GraphTraversalView: no edge colour, parallel/antiparallel overlap, duplicate keys (1129), 24-node cap (310); DisjointSetView assumes `size` (261, 547, 684) | Unique mechanics hidden |
| Copied statement examples in presets | 797, 1606 label "Official" | Violates website content rule |
| Preset never reaches the interesting branch | 261 (cycle preset rejected by edge-count gate) | Feature untestable from UI |

## 3. Template

### 3a. Trace recorder (`createGraphRecorder`)
One shared helper owns frame emission so every problem gets kinds, line mapping and condition-only frames by construction.

```js
const rec = createGraphRecorder({ code, python, structures: { graph, queue, visited, dist } })
rec.seed(node)                    // kind 'seed'   write queue
rec.take(node)                    // kind 'dequeue'|'pop'  remove frontier → transfer
rec.scan(u, v, {edge})            // kind 'scan'   read graph
rec.skip(v, 'visited')            // kind 'skip'   condition-only, reads visited[v]
rec.write('dist', v, value, {old}) // kind given by caller ('mark','relax','decrement'), exactly one write
rec.push(v)                       // kind 'enqueue'|'push'  insert frontier → transfer
rec.call(u, v) / rec.ret(v, value, {into})   // DFS call/return with value flow
rec.find(x, chain) / rec.union(winner, loser, {rankUp})
rec.result(value)
```

Rules enforced: one write per frame; every branch of a condition emits a frame; `activeLine`/`pythonLine` resolved from code terms; snapshots are immutable copies; frames carry `reads`, `writes`, `transfer`.

Batching: `rec.summary(kind, items)` collapses runs of identical condition-only frames (433 bank misses, 547 zero cells). Story mode plays the summary once; full mode can expand.

### 3b. Visual registrations (adaptive planner)
Factories returning `{id, title, select, reads, transfer, render}`:
`graphVisual({directed, weighted, edgeColour, layout})`, `gridVisual()`, `frontierVisual('queue'|'stack'|'heap')`, `tableVisual('dist'|'indegree'|'colour'|'low')`, `forestVisual({rank|size|none})`, `resultVisual()`.

Needed planner extension: **value transfer** (`operation: 'value'`) for return values, low-link, products, ways counts — currently only insert/remove are drawn.

### 3c. Story adapter (`graphTutorial`)
Family defaults + per-problem overrides:

```js
export const tutorial = graphTutorial('bfs', {
  reasons: { skip: 'A vertex is marked when queued, so a second path to it can never be shorter.' },
  unique:  { 'skip-colour': {...} },      // 1129 alternation rule
  speak:   { terms: [[/\bv(\d+)/g, 'vertex $1']] },
})
```

- Reason per kind, explained once (shared sequence now dedupes by `reasonKey`).
- Focus derived from the frame's `reads`/`writes`, not a hand table.
- Spoken effect generated from structured fields (indices, IDs, old→new values) with `speakable()` as fallback: "dist of vertex 4 drops from 9 to 6", never `dist[4]=6`.

### 3d. Story shape per family (spoken skeleton)
- BFS: *big picture* → "We start from …" → per pop: "Vertex 3 leaves the front of the queue." → per neighbour: "Vertex 5 is new, so we mark it and add it to the back." / "Vertex 1 was already marked, so we skip it." → "The queue is empty, so …".
- DFS: enter → "go deeper into …" → return: "that call hands back 4, so the area so far becomes 7".
- Kahn: "Course 2 now waits on one fewer course; one still remains." / "…drops to zero, so it is ready."
- Union-find: "Following parents from 4 reaches root 1." → "Different roots, so we join them; root 3 now points to 1."
- Dijkstra: "The smallest entry is vertex 2 at distance 5." → stale: "That entry is out of date, so we drop it." → relax: "Going through 2 costs 5 plus 3, which beats 9, so distance of 6 becomes 8."

## 4. Unique mechanics that must stay problem-specific
133 two graphs + edge-carrying transfer; 207 in-progress vs finished revisit and cycle path; 261 n−1 edge gate; 286 all gates seeded together, INF as visited; 310 layer frontier, stop at ≤2; 323 restart counter; 399 reciprocal arcs, multiplicative product; 433 implicit neighbour generator; 547 matrix upper triangle; 684 first closing edge; 695 area from returned sums; 721 string interning, owner at root; 743 answer = max dist; 785 odd-cycle witness; 797 enumerate all paths, deliberate re-exploration; 1129 (node, colour) states; 1192 low-link value flow, edge-anchored bridges; 1514 multiplicative max-heap, reversed stale test; 1976 ways counting with tie rule.

## 5. Suggested first wave (lowest effort, highest reuse)
743 (S), 286 (S), 261 (S, needs cycle preset), 210 (M, shares Kahn with 310), 684 (M, defines union-find kit). Then DFS return-value kit with 695 and 1192.

## 6. Review round (3 reviewers) — what changes

Full reviews: [architecture](graph-survey/reviews/architecture.md), [narration](graph-survey/reviews/narration.md), [method](graph-survey/reviews/method.md).

**Corrections to sections 3a–3c**
1. Transfers need separate `fromItem` / `toItem` keys (1129 node → `2:red` state, Dijkstra node → heap entry id, 133 node → clone map), plus `operation: 'value'` accepted only when the target item changed (695 area, 399 product, 1192 low, 1976 ways). Keep `item` as shorthand so 1971 is unchanged (`adaptive/planner.js:59-75`, `AdaptiveStage.jsx:28-29`).
2. "One write per frame" becomes **one semantic operation per frame** (union, path halving and 1971's own enqueue write several cells).
3. Recorder snapshots must share unchanged state between frames: full copies at 695 scale measured 364 MB. Planner cost is fine (0.76 ms/frame). Declared `writes` are a test oracle (`verifyTrace`), not planner input; focus already comes from the planner diff.
4. Summaries are one real frame in every mode (all modes share one frame index); no "expand in full mode".
5. View work is additive: GraphTraversalView (62 callers) gets edge ids/anchors, curved parallel edges, colour tokens, weight labels and a `positions` prop to lift the 24-node cap; DisjointSetView gets rank/none modes (`size[i]` crashes today); heap frontier keyed by entry id.

**Method v2: one story spec per problem.** Each problem authors a single `story.js`: code and Python text, a kind table (line, title, reason, on-screen text, spoken text) and a `solve()` that calls the recorder at each operation. Frames, line mapping, tutorial scenes, narration script and contract tests are derived from it. Prototype: [prototype-743/](graph-survey/prototype-743/) — 59-line kit plus a 78-line spec. It ran 3 presets and 200 random graphs in 0.24 s, reaching every kind including stale and keep. Today 1971 costs 391 lines and 743 costs 1,032. The prototype's oracle still uses the old 743 solver; a real one needs an independent solver (e.g. Bellman-Ford).

**Verification without `vite build`:** node contract tests (answers, every kind reached, no symbols in speech, frame cap, line drift), a rolldown JSX loader SSR check (all 1971 frames in 0.42 s), and narration-script snapshots reviewed as diffs (the committed `100.json` already contains "Call isSameTreep with q", which nothing caught).

**Spoken grammar for graph families** (from the narration review): nouns before numbers, old → new values, comparison plus verdict, at most about 25 words per beat. Connectives chosen by relation to the previous beat (so / instead / again / but / none), not rotated. Code beat as the question with live values, effect beat as its answer; merge redundant pairs. Structured templates are primary; `speakable()` is only a fallback (it still mangles nested brackets, `min(`, `i-1`, `/`, `^`).

## 7. Next actions

**Status**
1. **Done.** Planner: `fromItem`/`toItem` and `value` transfers. `planTransfer` now requires a real change for `value`, removals default their changed item to the source, and `AdaptiveStage` anchors each endpoint separately. Tests: [planner.test.mjs](../../src/components/shared/adaptive/planner.test.mjs) (10 pass), 1971 algorithm tests (6 pass).
3. **Partly done (743 only).** The kit is now [graphStory/storyKit.js](../../src/components/shared/graphStory/storyKit.js) and the spec is [Problem743/story.js](../../src/problems/Problem743/story.js). The oracle is an independent Bellman-Ford, not the legacy solver, and the contract test ([story.test.mjs](../../src/problems/Problem743/story.test.mjs), 3 pass) covers the presets and 200 random graphs. **Not wired:** the visualizer and narration still use the legacy 743 code; the spec is node-tested only.

**Still open**
2. **Partly done.** Structural sharing and `verifyTrace` now live in [storyKit.js](../../src/components/shared/graphStory/storyKit.js): unchanged keys reuse the previous frame's object, and `verifyTrace` checks that every changed key is declared in `writes` (743 passes on presets and 200 random graphs). Graph verbs (`scan`, `relax`, `find`) and the separate `trace.js` module are still open.
3. Port 286, 261 (needs an n−1-edge cycle preset), 210/310 (Kahn kit) and 684 (union-find kit) to the spec method, then wire 743 into the UI.
4. Shared view extensions listed in 6.5.
5. Spoken-grammar rewrite of 1606 beats (question/answer code beats, relation connectives).
