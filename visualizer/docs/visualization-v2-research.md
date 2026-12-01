# Versioned visualization architecture and catalogue research

> Continuation: canonical code now lives in `src/components/component_v2`; the old path forwards exports. See `src/components/component_v2/WORK_LOG.md` for the current implementation ledger. Twelve supporting adapters (53, 55, 56, 61, 69, 84, 103, 1606, 1608, 1610, 1615, 1618) are now registered in the shared workspace. The sections below describe the original foundation pass unless noted otherwise.

## Scope and evidence

This pass inventories all 4,073 entries in the local catalogue and reads their JS/JSX/TS sources recursively. The machine-readable report is `visualization-v2-audit.json`; regenerate it with `node scripts/audit-visualization-v2.mjs`. All catalogue entries have source files. 2,733 reference AlgorithmWorkspace. Import and keyword signals describe source, not correctness, route reachability, animation quality, or educational acceptance. There are zero problem-level v2 adoptions in this pass: individual problem files remain untouched.

The catalogue tags are coarse (only 16 distinct tags); `General` remains intentionally unclassified. Mapping every General problem to a fabricated prerequisite would hide missing knowledge. The extended taxonomy includes concept-only lessons without claiming they have verified visual examples. A complete specialist taxonomy and manual teaching review of every scene remain future work.

## Findings from the requested examples

| Problem | Current visual/contract | Reusable extension | Preserve as problem-specific |
|---|---|---|---|
| 53 | MaxSubarrayScene has inline indices, running/best membership and current lift | Sequence + independently labeled segments + current pointer | Restart/extend decision and current-versus-best recurrence |
| 55 | JumpGameScene tracks reachable frontier | Sequence + reach segment + comparison operands + pointer | Why an unreachable index terminates the scan |
| 56 | MergeIntervalsScene | IntervalTrack with explicit domain | Merge decision and output interval provenance |
| 61 | RotateListScene | Graph node/edge render slots; list layout adapter | Circular connection followed by the exact cut |
| 69 | SqrtxScene animates numeric bounds and retained midpoint | PointerLines + Comparison | Inclusive bounds, floor result, square comparison |
| 84 | LargestRectangleScene | Histogram extending Sequence + boundary segments | Height × width calculation and stack-pop reason |
| 103 | ZigzagStory is a binary-tree traversal, not a general graph problem | Graph plus queue/level and direction overlays | Alternate output direction without confusing queue order |
| 1606 | BusiestServersVisual; two strategies, free/busy state, goal/rules already authored | GoalFirst + explicit request transfer + comparisons | Circular assignment and release-before-allocation; heaps are secondary explanation |
| 1608 | Local ThresholdBars and shared AnswerRangeBar | Histogram threshold divider + candidate/count Comparison | Distinguish each value ≥ x from count == x |
| 1610 | Shared CoordinatePlane and IndexedSequence | CoordinatePlane overlay slot + angular Sequence | Equal spatial scaling, angular wraparound and coincident points |
| 1615 | Local CityMap; separate degree display | Graph degree/weight options and active edges | Rank = degree(a) + degree(b) − shared edge |
| 1618 | FontFitView draws glyph widths and a bounded screen | Comparison, PointerLines as supporting views | Keep the font-fit scene: glyph overflow conveys meaning better than generic bars |

Existing IndexedSequence, PointerRail, CoordinatePlane, HeapView, ListPointerView, IntervalView, GraphTraversalView, WeightedGraphView and AlgorithmStatePrimitives already cover much of the vocabulary. Their property conventions, caps and annotation controls differ. Replacing these globally would change thousands of scenes without validating their assumptions.

## Implementation and extension model

`src/components/visualization/v2` is a separate API. React composition provides the extensibility intended by inheritance without a hierarchy of stateful scene subclasses. Sequence owns pagination and cells; segment/pointer descriptors supply independent overlays; renderCell replaces only cell content. Histogram composes Sequence. Graph accepts renderNode/renderEdge, stable IDs, coordinates and semantic annotations. Heap and LinkedList compose Graph with pure bounded layouts; explicit links retain cycles and detached nodes. Directed, curved, dashed and self-loop edges are supported. CoordinatePlane accepts an overlay renderer using the same coordinate projection as the points. IntervalTrack owns a bounded domain.

Algorithms remain the authority for current/best segments, node degree, edge direction and comparison operands. A renderer must not infer these from colors, variable names or arbitrary snapshots. Duplicate values are safe because sequence slots use indices; moving entities across containers require stable algorithm entity IDs rather than value-based identity.

Settings are persisted, validated and resettable. The native modal provides keyboard focus containment and Escape dismissal. Indices may be below, inside or hidden; labels, overlays, degrees, weights, animation and goal preface are independent. The shared AlgorithmWorkspace receives the provider/settings button and goal-first wrapper. Legacy custom scenes retain their existing appearance; the modal explicitly says which controls require v2 adoption. Other workspace shells are not integrated in this pass.

PointerLines interpolates numeric positions; Sequence animates active-cell lift. Both honor reduced motion and the animation preference. Transfer deliberately uses an explicit labeled arrow and reason; it does not fake object travel between unrelated DOM positions. Full shared-element transitions need stable entity identity, source/destination anchors, interruptible seek handling and run identity before adoption. Backward seek must show the supplied frame, never replay mutations.

## Goal-first teaching, especially 1606

The workspace exposes the authored question or goal before the unique visual, with optional rules/example below the summary. For 1606 the existing rules explain preferred server i mod k, wraparound, unavailable servers and dropped requests. This improves ordering without inventing a new problem statement.

A subsequent 1606 adapter should use four explicit beats: (1) arrival and preferred server, (2) release finish times ≤ arrival, (3) walk clockwise to the first free server or visibly drop, (4) increment only the selected server's count. Show one request and one decision before exposing the free-set/busy-heap implementation. An object transfer should identify request ID, source, destination and finish time. This pass does not claim that rearranging the goal alone solves the full teaching problem.

## Limits and honest aggregation

Sequence renders 32 slots per page with bounded horizontal scrolling, Previous/Next, and Follow current. The pure pagination contract caps configurable pages at 64. Segment labels retain original bounds when clipped by a page. There is no infinite list or automatic unreadable shrink. Graph currently caps 80 nodes/160 edges, intervals 64 rows, plane 100 points, and displays an explicit limit message rather than silently dropping data. These are initial rendering budgets, not algorithm input constraints or performance benchmarks.

Graph clustering is semantic work: an adapter must provide cluster membership, edge aggregation semantics, counts and drill-down. Never merge a bridge, repeated edge, self-loop or selected path away without explanation. Spatial points may be grouped by an explicit region; clustered counts must preserve coincident points. No automatic clustering plugin is introduced. Oversized graph/plane adapters and drill-down controls remain to be implemented; the current fallback states that limitation.

## Prerequisites and host context

Added indexing/boundaries, comparison invariants, current versus best, histogram area, circular assignment, angular wraparound, degree/shared-edge correction, list rotation, threshold counting and font metrics. Broader additions include structure design, relational queries, asynchronous scheduling and missing sorting, sampling, graph, iterator and streaming techniques. Curated picks are checked against existing routes; empty picks stay honest concept-only entries.

`visualContext` provides a versioned transport-safe summary boundary: problem, goal, entities, comparisons, transitions, prerequisites and explicit omitted-entity count. It is a starting contract, not a wired playground integration. A future LLM adapter should send this structured state plus the selected source range, algorithm frame/run ID and user-selected entity; never infer state from screenshots. Problem input is untrusted content. Keep source text separate from instructions and expose only necessary bounded state.

For the later VS Code host, retain pure frame renderers and define host capabilities (speech, editor selection, state transport, resource loading). Native browser speech cannot be assumed in a webview. Use text captions as the baseline, explicit message schemas, CSP-compatible assets and host-controlled navigation. No VS Code extension is created in this pass.

## Adoption gates

Each future adapter should preserve its unique primary scene, move optional implementation details below it, and declare which settings it supports. Test duplicate values, zero/one item, empty intervals, backward seeks, new runs, reduced motion, page boundaries and hidden annotations. Do not claim adoption from a shared import alone. No problem is certified by this inventory.

## Verification

Unit checks cover preference sanitization, bounded paging, pointer projection and context truncation. Existing prerequisite tests check unique IDs, acyclic hierarchy/prerequisites, route picks and capability integrity. Browser tests under `tests/visualization-v2` exercise actual controls and DOM behavior without screenshots. Run Vite on 5198 and execute `node tests/visualization-v2/e2e.mjs` with Playwright installed or PLAYWRIGHT_MODULE pointing to an existing installation.

The full production build is blocked by six reported errors, including pre-existing syntax errors in Problem462, Problem800, Problem801, Problem802 and Problem804. The shared workspace also has existing React lint failures involving refs and effect state updates. Neither is repaired here because this pass preserves unrelated code.

Final checks: 16 unit/prerequisite tests passed. The headless browser flow passed both the v2 fixture and the real Problem1606 workspace on mobile and desktop viewports, including the goal/rules preface and its settings toggle. The new v2 directory passes ESLint when macOS AppleDouble files are excluded. No screenshots were taken. Existing shared imports are also counted in the audit: IndexedSequence appears in 1,598 problem source sets and StepModeWorkspace in 1,103 (these counts overlap other workspace/import counts).
