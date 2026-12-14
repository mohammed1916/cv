import IndexedSequence from './IndexedSequence';

// Shared edge-case authoring for guided problems, extracted from the Problem 3732 reference.
//
// A problem supplies only its data; this kit supplies the shape GuidedProblemWorkspace expects:
//   requirements / strategy: case lists (see the case shape below)
//   tags:                    the filter names shown above the cases
//   build(inputText) -> run: the solver's trace run for one case input (expected output comes from here)
//   arrayOf(run, frame) -> { values, label?, active?, roleAt?, note? }
//       the array to draw for a case, taken from the run's final frame. roleAt(i) returns a role name
//       such as 'replaced' or 'picked'. note is an optional line drawn under the array.
//
// Case shape: { id, title, origin: 'requirements' | 'strategy', tag, derivationTrace, inputExample,
//               description, testCriteria }
//
// Usage:
//   const edgeCases = makeEdgeCases({ requirements, strategy, tags, build, arrayOf })
//   <GuidedProblemWorkspace edgeCases={edgeCases} ... />

export function makeEdgeCases({ requirements = [], strategy = [], tags = [], build, arrayOf }) {
  if (typeof build !== 'function') throw new Error('makeEdgeCases needs build(inputText) -> run');
  if (typeof arrayOf !== 'function') throw new Error('makeEdgeCases needs arrayOf(run, frame) -> { values, ... }');
  return {
    requirements,
    strategy,
    tags,
    build,
    renderVisual: (item, run) => {
      const frame = run.frames.at(-1);
      const view = arrayOf(run, frame) ?? { values: [] };
      return <>
        <IndexedSequence label={view.label ?? 'values'} length={view.values.length} valueAt={i => view.values[i]}
          active={view.active ?? frame?.at} roleAt={view.roleAt ?? (() => '')} />
        {view.note && <p aria-label="Case note">{view.note}</p>}
      </>;
    },
  };
}
