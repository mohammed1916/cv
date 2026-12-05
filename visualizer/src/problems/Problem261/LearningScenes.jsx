// Scenes for the guided story. Each edge case has its own scene; implementation scenes reuse the normal graph view.
import { buildTrace } from './algorithm';
import { edgeExamples, edgeScenes } from './learningSteps';
import GraphValidTreeScene from './GraphValidTreeScene';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// A small readout of one graph: its node count, its edges, and the edge count a tree would need.
function GraphSummary({ n, edges }) {
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      <span style={chip}>{`n = ${n}`}</span>
      {edges.length ? edges.map(([a, b], index) => <span key={index} style={chip}>{`${a} – ${b}`}</span>) : <em>no edges</em>}
    </div>
    <small>{`${edges.length} edge${edges.length === 1 ? '' : 's'}; a tree needs ${n - 1}`}</small>
  </div>;
}

function Verdict({ example }) {
  const { result } = buildTrace(example);
  return <output aria-label="Answer for this example">{result ? 'Valid tree → true' : 'Not a tree → false'}</output>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a node count n and a list of edges, given as JSON. Output: true or false.</p>
    <GraphSummary n={run.input[0]} edges={run.input[1]} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result ? 'true' : 'false'}</output>
  </>;
  if (edgeScenes[id]) {
    const example = edgeExamples[edgeScenes[id]];
    return <>
      <GraphSummary n={example[0]} edges={example[1]} />
      <Verdict example={example} />
    </>;
  }
  if (beat?.step) return <GraphValidTreeScene run={run} step={beat.step} />;
  if (id.startsWith('impl-')) return <p role="status">This input has no cycle, so the cycle step does not run.</p>;
  if (id === 'rule-tree-shape') return <>
    <p>A tree on n nodes has n − 1 edges and no cycle.</p>
    <GraphSummary n={edgeExamples.reversedPair[0]} edges={edgeExamples.reversedPair[1]} />
  </>;
  return null;
}
