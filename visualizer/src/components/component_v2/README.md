# component_v2

Canonical shared visualization package. Extend these implementations; the former `components/visualization/v2` files only forward exports for compatibility.

The broader shared migration now includes **45 versioned families**. See [ADOPTION.md](ADOPTION.md) for coverage, extension contracts and limitations. Existing shared imports forward to these implementations.

## Composition instead of scene inheritance

Algorithms produce immutable frames. Pure adapters turn reviewed frame contracts into data models. Components render those models and read presentation settings. Workspace integration adds an optional supporting view below the existing primary scene. A display component never mutates an algorithm or derives algorithm semantics from colors.

| Extension point | Responsibility |
| --- | --- |
| `Sequence` | Bounded pages, cells, indices, active cell, named pointer and segment descriptors; `renderCell(value, index)` replaces cell content. |
| `Histogram` | Composes Sequence with magnitude bars and optional threshold divider. Labels retain signed values; it is not a signed-axis histogram. |
| `PointerLines` | Interpolates named numeric positions in an explicit domain; null values have no marker. |
| `Comparison` | Names both operands, their actual relation and the decision reason. |
| `Transfer` | Static source → destination explanation, entity label and reason. |
| `EntityFlow` | Actual shared-layout movement across named containers using stable entity IDs. `AnimatedStack` and `AnimatedQueue` provide operation-specific composition. |
| `Graph` | Stable node/edge IDs and supplied positions; `renderNode` and `renderEdge` replace shape rendering. Node labels/degrees and edge weights are independent. |
| `Heap` / `LinkedList` | Compose Graph with pure layouts. Lists take explicit links; adjacency never implies a link. |
| `IntervalTrack` | Ranges on an explicit domain, preserving original endpoint labels. |
| `CoordinatePlane` | Equal-unit coordinate scaling and `renderOverlay(project)` for wedges/areas. |
| `SupportingVisuals` | Lazy, collapsed-by-default adapter host. Unreviewed frames fail closed rather than borrowing a renderer. |

### Sequence example

```jsx
<Sequence
  label="Array"
  values={nums}
  active={currentIndex}
  segments={[
    { id: 'current', label: 'Running segment', start, end, tone: 'current' },
    { id: 'best', label: 'Best segment', start: bestStart, end: bestEnd, tone: 'best' },
  ]}
  pointers={[{ id: 'left', label: 'L', index: start }, { id: 'right', label: 'R', index: end }]}
/>
```

Indices are array positions; entity IDs are separate. Duplicate values must not become duplicate keys. Supply exact inclusive segment endpoints. If a value has not been added to the current sum yet, the segment must not include it.

### Add a reviewed adapter

1. Read the trace builder and unique scene together. Record frame timing: before comparison, after update, after allocation, and after release are different states.
2. Add an explicit ID descriptor in `adapters/registry.js`: title, prerequisite IDs and only supported controls. Definitions without a number require an explicit reviewed URL mapping.
3. Return a serializable model from `adaptFrame`. Use the supplied frame index and the same run's previous frame when a comparison needs a pre-update operand. Never borrow a frame from another run.
4. Reuse an existing rendering kind or add a component extension. Keep the unique primary scene intact. Do not add an adapter just to check a coverage box.
5. Test real traces, trivial inputs, repeated values, zero, finished states, backward seeks and foreign frames. For segments, test that included values sum to the displayed metric. For degree counts, test counted edges against degree totals.
6. Add the real problem to the browser workspace fixture. Test visibility settings, timeline movement, new input and both mobile/desktop behavior where relevant.
7. Update `WORK_LOG.md` with completed changes, evidence, remaining constraints and the next concrete candidates. Regenerate the catalogue audit; direct imports and shared-adapter registrations are distinct measures.

## Presentation and limits

Wrap standalone consumers in `VisualizationProvider`; the shared AlgorithmWorkspace already does this. `VisualizationSettings` accepts optional `supportedControls`; unsupported controls are disabled, while the goal preface remains available. Preferences are validated and saved under `visualization-v2`. OS reduced motion takes precedence over the animation switch.

Sequence renders 32 cells per page. Graph caps 80 nodes / 160 edges; heap layout caps 63 nodes; list display pages 16 nodes with explicit boundary links; intervals page 16 rows; plane points cap 100. These are display budgets, not solver constraints. Large graph/plane inputs currently receive explicit limit messages; there is no automatic clustering or drill-down yet. Do not pretend a truncated graph is the full input.

Motion uses a shared spring/fade policy, a live OS reduced-motion subscription and run-scoped layout IDs. Do not mutate algorithm state from animation callbacks. Primitive transitions and EntityFlow are implemented; unadapted legacy scenes retain their existing motion.

The adapter models are transport-safe data suitable for a future playground/host context bridge. No LLM message or VS Code webview is wired by this package yet. `visualContext` is the bounded context helper from the first pass.

## Verification commands

```sh
node --test src/components/component_v2/model.test.mjs src/components/component_v2/adapters/registry.test.mjs src/data/learningGraph.test.mjs
npx eslint src/components/component_v2 --ignore-pattern '**/._*'
node scripts/audit-visualization-v2.mjs
npx vite --host 127.0.0.1 --port 5198
# In another terminal, with Playwright available:
node tests/visualization-v2/e2e.mjs
node tests/visualization-v2/adapters.e2e.mjs
node tests/visualization-v2/motion.e2e.mjs
```

The browser scripts also accept `PLAYWRIGHT_MODULE` for an external installation and `VIZ_TEST_URL` for a different server URL. They assert DOM behavior and take no screenshots.
