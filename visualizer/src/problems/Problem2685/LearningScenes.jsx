// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, componentsOf } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Lists each component of an example graph and whether it is complete.
function ComponentRows({ graph }) {
  const { components, answer } = componentsOf(graph);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {components.map(c => <span key={c.vertices.join(',')} style={chip}>
        {`{${c.vertices.join(', ')}} ${c.edges} edge${c.edges === 1 ? '' : 's'} ${c.complete ? '✓ complete' : '✗ missing a pair'}`}
      </span>)}
    </div>
    <output aria-label="Answer for this example">{`Complete components: ${answer}`}</output>
  </div>;
}

// Trace beat for implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.current !== null && step.current !== undefined && <small>{step.neighbour !== null && step.neighbour !== undefined ? `edge ${step.current}-${step.neighbour}` : `vertex ${step.current}`}</small>}
    {step.result !== null && step.result !== undefined && <output aria-label="Result">{`Answer: ${step.result}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a vertex count n and a list of undirected edges, given as JSON. Output: how many connected components are complete.</p>
    <ComponentRows graph={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{String(run.result)}</output>
  </>;
  if (id === 'complete-rule') return <>
    <p>A component with k vertices needs k times (k minus 1) divided by 2 edges to be complete. Any missing pair breaks completeness.</p>
    <ComponentRows graph={edgeExamples.almostClique} />
  </>;
  if (id === 'edge-single-vertex') return <>
    <p>Example: one vertex and no edges. It is a complete component on its own.</p>
    <ComponentRows graph={edgeExamples.single} />
  </>;
  if (id === 'edge-no-edges') return <>
    <p>Example: three vertices and no edges. Each vertex is its own complete component.</p>
    <ComponentRows graph={edgeExamples.noEdges} />
  </>;
  if (id === 'edge-one-edge') return <>
    <p>Example: two vertices joined by one edge. That single pair is the whole requirement.</p>
    <ComponentRows graph={edgeExamples.pair} />
  </>;
  if (id === 'edge-edge-order') return <>
    <p>Example: the edge is written as [1, 0]. Endpoint order does not change which pair is joined.</p>
    <ComponentRows graph={edgeExamples.pair} />
  </>;
  if (id === 'edge-path') return <>
    <p>Example: a path of three vertices. It is connected, but the end vertices have no edge between them.</p>
    <ComponentRows graph={edgeExamples.path} />
  </>;
  if (id === 'edge-missing-clique-edge') return <>
    <p>Example: four vertices with five edges. The pair 2 and 3 is missing, so the component is not complete.</p>
    <ComponentRows graph={edgeExamples.almostClique} />
  </>;
  if (id === 'edge-triangle-component') return <>
    <p>Example: vertices 0, 1 and 2 are pairwise joined. That component is complete.</p>
    <ComponentRows graph={edgeExamples.mixed} />
  </>;
  if (id === 'edge-separate-components') return <>
    <p>Example: the complete triangle counts, while the path in the same graph does not.</p>
    <ComponentRows graph={edgeExamples.mixed} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
