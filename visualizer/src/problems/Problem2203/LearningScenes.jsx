// Scenes for the guided story. Each scene shows its narration, then the state it teaches.
import { edgeExamples, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// A compact summary of a graph: its size, the three named nodes and its edges.
function GraphSummary({ graph }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }} aria-label="Graph for this scene">
    <small>{graph.n} nodes · src1 {graph.src1} · src2 {graph.src2} · dest {graph.dest}</small>
    <div style={row}>{graph.edges.map(([u, v, w], i) => <span key={i} style={chip}>{u} → {v} ({w})</span>)}</div>
  </div>;
}

// The trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { value, total, best, meet, result } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    {step.index >= 0 && <small>merge node {step.index}</small>}
    {total !== undefined && total !== null && <output aria-label="Total for this node">{`Total ${total}`}</output>}
    {best !== undefined && best !== null && <small>best so far {best}{meet !== undefined && meet !== null && meet >= 0 ? ` at node ${meet}` : ''}</small>}
    {result !== undefined && <output aria-label="Result">{`Answer: ${result}`}</output>}
    {value !== undefined && <small>{value}</small>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const narration = beat?.narration ? <p>{beat.narration}</p> : null;

  if (id === 'input-output') return <>
    {narration}
    <GraphSummary graph={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    {narration}
    <output aria-label="Expected answer">{`Answer: ${run.result}`}</output>
  </>;
  if (id === 'two-routes-rule') return <>
    {narration}
    <GraphSummary graph={edgeExamples.sharedTail} />
  </>;
  if (beat?.example) return <>
    {narration}
    <GraphSummary graph={beat.example} />
  </>;
  if (beat?.step) return <>
    {narration}
    <StepState step={beat.step} />
  </>;
  return narration;
}
