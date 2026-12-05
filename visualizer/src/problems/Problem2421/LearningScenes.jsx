// Scenes for the guided story. Edge-case scenes show an authored tree; implementation scenes draw from the trace beat.
import { edgeExamples, answerFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// A small textual picture of an authored tree: node values and edges, plus its answer.
function TreeSummary({ example }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Node values">
      {example.vals.map((value, node) => <span key={node} style={chip}>node {node}: {value}</span>)}
    </div>
    <small>{example.edges.length ? example.edges.map(([a, b]) => `${a}–${b}`).join(', ') : 'no edges'}</small>
    <output aria-label="Answer for this example">{`good paths: ${answerFor(example)}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { groups = [], count } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Groups so far">
      {groups.filter(group => group.length > 1 || group[0][1] > 0).map((group, i) => <span key={i} style={chip}>{group.map(([v, c]) => `${c} × ${v}`).join(', ')}</span>)}
    </div>
    <output aria-label="Running count">{`count ${count}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with vals and edges. Output: the number of good paths.</p>
    {run && <TreeSummary example={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? `good paths: ${run.result}` : ''}</output>
  </>;
  if (beat?.example) return <TreeSummary example={edgeExamples[beat.example]} />;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
