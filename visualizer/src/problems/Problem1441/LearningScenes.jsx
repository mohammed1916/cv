// Scenes for the guided story. Edge scenes show a fixed example; implementation scenes show the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, EDGE_SCENES, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The stream 1..n, with the target values highlighted.
function StreamRow({ n, target, skipped = null }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {Array.from({ length: n }, (_, i) => i + 1).map(v => <span key={v} style={{ ...chip, fontWeight: target.includes(v) ? 700 : 400, outline: v === skipped ? '2px solid #0891b2' : 'none' }}>{v}</span>)}
  </div>;
}

function Operations({ ops }) {
  return <output aria-label="Operations">{ops.length ? ops.join(', ') : 'no operations'}</output>;
}

// Edge-case scene body: the fixed example, its stream and the operations the solver writes for it.
function EdgeExample({ example }) {
  const ops = buildTrace(example).result;
  return <>
    <p>Target [{example.target.join(', ')}], n = {example.n}</p>
    <StreamRow n={example.n} target={example.target} />
    <Operations ops={ops} />
  </>;
}

// Trace beat for the implementation scenes: the stack and operations after this operation.
function StepState({ step }) {
  const { stack = [], ops = [] } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <p>Stack: {stack.length ? `[${stack.join(', ')}]` : 'empty'}</p>
    <Operations ops={ops} />
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (EDGE_SCENES[id]) return <EdgeExample example={edgeExamples[EDGE_SCENES[id]]} />;

  if (id === 'input-output') return <>
    <p>The target is a strictly increasing list of values from 1 to n, and n is at most 100.</p>
    <Operations ops={run.result} />
  </>;
  if (id === 'stream-rule') return <>
    <p>Stream for this example, n = {run.input.n}:</p>
    <StreamRow n={run.input.n} target={run.input.target} />
  </>;
  if (id.startsWith('impl-')) {
    if (beat?.step) return <StepState step={beat.step} />;
    return <p role="status">No value in this input reaches this step, so nothing is written here.</p>;
  }
  return null;
}
