# Shared family adoption

This pass versions 45 existing shared families without editing individual problem implementations. Old imports forward to the versioned implementations. React props, render callbacks and composition supply specialization; these are not 100 artificial class subclasses.

The catalogue scan covers 4,073 entries and records 7,377 JSX usages in 2,346 problem implementations. Transitive reachability includes common workspace helpers and does **not** prove that every route mounts an upgraded scene. See `docs/component-v2-adoption.json` for source locations and `docs/component-v2-browser-results.json` for observed mounts.

## Extension contracts

- Keep frames immutable. Supply stable IDs for objects that move; duplicate values are not identities.
- Put presentation policy in `useAdoptedView`, and declare supported settings in `familyContracts.js`. Mount registration removes unavailable controls when a scene unmounts.
- Extend a family through its existing props or render callbacks. Compose overlays, pointers and segments around a base view. Add a new family only for a genuinely different representation.
- Use `EntityFlow` for movement between containers. Position interpolation alone does not prove an object moved between two data structures.
- Sequence and record tables render at most 32 entries per page; MatrixGrid renders at most 12 by 12 cells. Coordinates remain global. Other families retain their existing size behavior; universal clustering is unfinished.
- Keep the original unique scene as the primary explanation. The twelve reviewed supporting adapters remain separately counted.

## Versioned implementations

- [IndexedSequence](adopted/IndexedSequence.jsx)
- [RecordStateTable](adopted/RecordStateTable.jsx)
- [MatrixGrid](adopted/MatrixGrid.jsx)
- [AnswerRangeBar](adopted/AnswerRangeBar.jsx)
- [BinaryTreeLane](adopted/BinaryTreeLane.jsx)
- [GraphTraversalView](adopted/GraphTraversalView.jsx)
- [PointerRail](adopted/PointerRail.jsx)
- [HashMapView](adopted/HashMapView.jsx)
- [IntervalView](adopted/IntervalView.jsx)
- [HeapView](adopted/HeapView.jsx)
- [FrequencyCountTable](adopted/FrequencyCountTable.jsx)
- [RecurrenceGrid](adopted/RecurrenceGrid.jsx)
- [DPDependencyView](adopted/DPDependencyView.jsx)
- [DistanceMatrixView](adopted/DistanceMatrixView.jsx)
- [WeightedGraphView](adopted/WeightedGraphView.jsx)
- [DisjointSetView](adopted/DisjointSetView.jsx)
- [StackOperationView](adopted/StackOperationView.jsx)
- [SegtreeView](adopted/SegtreeView.jsx)
- [GridBoard](adopted/GridBoard.jsx)
- [PagedGrid](adopted/PagedGrid.jsx)
- [FenwickView](adopted/FenwickView.jsx)
- [FrequencyComparison](adopted/FrequencyComparison.jsx)
- [GridRayOverlay](adopted/GridRayOverlay.jsx)
- [LinkedListGraph](adopted/LinkedListGraph.jsx)
- [TrieStateDiagram](adopted/TrieStateDiagram.jsx)
- [StackqView](adopted/StackqView.jsx)
- [TreeWalkView](adopted/TreeWalkView.jsx)
- [TrieView](adopted/TrieView.jsx)
- [CoordinatePlane](adopted/CoordinatePlane.jsx)
- [LinkedListLane](adopted/LinkedListLane.jsx)
- [RootedTreeDiagram](adopted/RootedTreeDiagram.jsx)
- [BinaryTreeView](adopted/BinaryTreeView.jsx)
- [TreeTraversalView](adopted/TreeTraversalView.jsx)
- [PointerStateBand](adopted/PointerStateBand.jsx)
- [PrefixChain](adopted/PrefixChain.jsx)
- [SubsequencePath](adopted/SubsequencePath.jsx)
- [CharacterComparison](adopted/CharacterComparison.jsx)
- [FlatIndexBounds](adopted/FlatIndexBounds.jsx)
- [StateTransitionDiagram](adopted/StateTransitionDiagram.jsx)
- [AlgorithmStatePrimitives](adopted/AlgorithmStatePrimitives.jsx)
- [TreeDiagram](adopted/TreeDiagram.jsx)
- [ListPointerView](adopted/ListPointerView.jsx)
- [HeapTreeView](adopted/HeapTreeView.jsx)
- [RecursiveCallTree](adopted/RecursiveCallTree.jsx)
- [CompareStrip](adopted/CompareStrip.jsx)

## Remaining work

Review the browser failures by exact problem ID; distinguish absent mounted families from runtime errors. Add semantic transfer models for additional algorithms, graph neighborhood drill-down, and bounded playground context. Shared adoption does not yet give every problem a reviewed goal explanation or identity-safe cross-container animation.
