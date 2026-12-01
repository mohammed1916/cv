# component_v2 implementation log

## 2026-12-01 — continuation: canonical package and live adapters

Scope: extend the shared system without editing individual problem files. Preserve the unique scene as primary. Build optional, accurately mapped supporting views below it; do not silently replace scenes or guess semantics from field names.

### Completed foundation

- Canonical implementations now live in `src/components/component_v2`. Previous `visualization/v2` imports forward here for compatibility; there is one implementation to maintain.
- Existing foundation: sequences, ranges, pointer lines, comparisons, transfer explanations, graphs, heaps, linked lists, histogram dividers, interval tracks and coordinate overlays.
- Workspace settings and goal-first display; 26 additional prerequisite concepts; catalogue source inventory covering 4,073 entries.

### First adapter batch — completed (see verification below)

- Explicit frame adapters for 53, 55, 69, 1606, 1608 and 1615.
- Optional supporting-view expansion below each unique scene, with settings controlling the new views.
- Correct current/best comparison operands from pre-update snapshots; no algorithm edits.
- Tests against actual traces, backward seeks and new runs, plus headless browser interaction checks.

### Initial candidates / constraints (1–6 completed in the expansion below)

1. 56: retain stable interval identity through merge; display input-to-result provenance.
2. 61: distinguish a temporary cycle from the final cut and preserve detached nodes.
3. 84: combine bar height, inclusive boundary width and stack-pop reason.
4. 103: preserve queue order independently from zigzag output order.
5. 1610: preserve equal x/y scale, coincident-point multiplicities and angular wraparound.
6. 1618: keep font-fit as the unique scene; add secondary search/comparison views only.
7. Semantic graph neighborhoods and explicit cluster membership/drill-down, without hiding decisive edges.
8. Stable object identity and interruptible transfer animation across views; captions remain usable with reduced motion.
9. Wire bounded frame context into the playground using the existing visualization context; VS Code host integration comes later.

Do not count a catalogue import or generated report as a reviewed visualization. Record adapter tests and actual workspace integration separately. Full production-build failures from the previous pass remain outside this batch unless changes make a fresh build necessary.

### Verified adapter expansion

- All 12 requested examples now have supporting adapters: 53, 55, 56, 61, 69, 84, 103, 1606, 1608, 1610, 1615 and 1618.
- Source IDs survive duplicate intervals and final list rotation. A final-frame list rename is mapped back to original node identity.
- Interval tracks and linked lists now page at 16 entries. List page-boundary links explicitly name the source/destination that is off page.
- Real-workspace browser checks passed for all 12: collapsed lazy views, timeline forward/backward, supported settings, mobile containment, and desktop portal context. A new input was also checked on 53.

### Motion request — implementation and verification

- Shared Framer Motion policy drives spring movement, short fades, and immediate updates when animation is disabled.
- EntityFlow uses stable layout IDs scoped to its instance and run. AnimatedStack and AnimatedQueue compose it; moving an entity changes its container without changing its identity.
- 84 moves bars into/out of the unfinished-rectangle stack; 103 moves tree nodes through unseen/queue/current/visited; 1606 moves servers through free/reserved/executing groups.
- Numeric pointers, array pointer labels, segment bounds, histogram heights/dividers, interval bounds, graph/heap/list positions, edges and coordinate points interpolate between states.
- New runs remount supporting visuals so objects cannot fly in from a previous run. Rapid seek remains frame-driven; animation callbacks never mutate algorithm state.
- Browser tests observed an intermediate transform during a real stack transfer. A runtime reduced-motion test exposed that the installed Framer hook only snapshots preference on mount; the shared hook now uses a live matchMedia subscription.
- Still to verify: final motion suite after the live-preference fix, complete regression checks, and audit regeneration.

### Final continuation status

Implemented in the canonical `component_v2` folder, with forwarding exports at the old path. Individual problem files remain unchanged.

- Twelve reviewed, registered supporting adapters; original unique visuals remain primary.
- Framer Motion movement across stacks, queues, heaps, lists/graphs, requests and server states; animated pointers, ranges, bar/divider bounds, interval bounds, coordinates and numeric metrics.
- 1606 request conservation is tested for both strategies: every request has one location, assignments reach the correct server, and drops do not disappear into an unspecified state.
- Settings expose only supported controls. Live reduced-motion changes are honored. New runs reset animation origins; backward/rapid seeks preserve exact frame state.
- Bounded list/interval pagination, explicit off-page list links, and unique entity identities for repeated values.
- Catalogue audit regenerated: 4,073 entries, 12 registered shared adapters, 0 direct problem-level v2 imports. The latter is intentional because no individual problem file was edited.

Verification for this continuation: 35 unit/prerequisite tests; ESLint for the canonical component folder excluding macOS AppleDouble files; DOM-based browser suites for generic settings, all 12 actual supporting adapters, desktop portal integration, and actual intermediate Framer transforms. No screenshots. The full app production build was not repeated: the prior pass already established unrelated existing syntax blockers.

Remaining work is explicit, not counted as complete:

1. Expand reviewed adapters beyond these 12, prioritizing high-reuse shared consumers from the catalogue audit. Legacy custom animations are not automatically upgraded by this package.
2. Add semantic graph neighborhoods and cluster drill-down with preserved edge meaning; current oversized graphs still show a limit explanation.
3. Broaden transfer origins for grid/DP cells and algorithm-specific comparisons with stable entity mappings, not guessed names.
4. Wire bounded model context into the playground's existing host context, then define the later VS Code host bridge.
5. Add targeted accessibility and performance budgets as adapter coverage grows. The current caps are rendering budgets, not benchmarked guarantees for every problem.

API and motion extension guidance: `README.md` and `MOTION.md` in this folder.


### 2026-12-01 — broader shared-family adoption

- Versioned 45 substantive shared families under `adopted/`; old shared import paths forward public APIs. Added an `AdoptedFamilies` namespace entry point. Two story workspace shells now host shared settings. Individual problem implementations were not edited in this pass.
- Preserved public prop signatures and named exports with 46 compatibility checks. Families include matrices, tables, trees, graphs, tries, linked lists, stacks, heaps, union-find, segment/Fenwick trees, recurrence grids and comparison views. React composition supplies specialization rather than artificial inheritance declarations.
- Added mounted-family capability registration and teardown. Existing motion and dynamic geometry use the shared policy where migrated; CompareStrip numeric tweens honor live reduced-motion/settings. Cross-container identity transfers remain explicitly modeled, not inferred from generic geometry.
- IndexedSequence and RecordStateTable page at 32 entries; MatrixGrid pages at 12x12 while retaining global coordinates. Empty PagedGrid no longer creates negative pages. SvgViewport forwards family attributes and synchronizes its scale ref after commit.
- Static audit: 4,073 catalogue entries; 7,377 JSX specializations across 2,346 problem implementations. Common workspace dependencies make transitive reachability broader than actual rendered adoption. The report preserves source locations and makes this distinction explicit.
- Validation: 81 unit/prerequisite checks passed; final 46-family-contract subset passed after final edits. Canonical package and touched SvgViewport ESLint passed excluding macOS AppleDouble files. Browser suites passed for settings, all 12 supporting adapters, bounded legacy imports, capability cleanup, and actual Framer transforms/transfers. No screenshots.
- Broader browser sample: 110/120 passed; 10 unresolved cases retained in `docs/component-v2-browser-results.json`. These are not a green full-catalogue result.
- Unresolved sample IDs: #51, #132, #150, #381, #449, #1076, #1107, #1719, #1791, #3231. #150 and #449 parse already-parsed inputs again in their existing problem definitions; other failures did not expose a mounted upgraded family within the timeout. These require frame/route-specific investigation.
- Full application build was not rerun; previously recorded unrelated problem syntax blockers remain outside this pass. Remaining work: semantic graph clustering, additional identity-safe transfer adapters, broader goal explanations, and playground/VS Code context bridges. See ADOPTION.md.
