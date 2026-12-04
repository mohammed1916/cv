// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples, EDGE_EXAMPLE } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// Bags as chips with a bar for each size, so the sizes can be compared at a glance.
function Bags({ beans, target, kept }) {
  const max = Math.max(1, ...beans);
  return <div style={{ ...row, alignItems: 'flex-end' }} aria-label="Bags">
    {beans.map((value, index) => <div key={index} style={{ display: 'grid', justifyItems: 'center', gap: 4 }}>
      <span style={chip}>{value}</span>
      <div aria-hidden="true" style={{ width: 28, height: `${(value / max) * 80}px`, background: target !== undefined && value >= target ? 'var(--primary)' : 'var(--surface2)', border: '1px solid var(--border)' }} />
      {kept !== undefined && <small>{value >= target ? `keeps ${target}` : 'emptied'}</small>}
    </div>)}
  </div>;
}

function ExampleScene({ beans, beat }) {
  const { result } = buildTrace({ beans });
  return <>
    <p>{beat.narration}</p>
    <Bags beans={beans} />
    <output aria-label="Answer for this example">{`Fewest beans to remove: ${result}`}</output>
  </>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step, beat }) {
  const { sorted = [], x, keep, cost, best, total } = step;
  return <>
    <p>{beat.narration}</p>
    <Bags beans={sorted} target={x} kept={x !== undefined && x !== null ? true : undefined} />
    {x !== undefined && x !== null && <small>{`Target ${x}: ${keep} bags keep ${x * keep} beans, so the cost is ${total} - ${x * keep} = ${cost}.`}</small>}
    <small>{`Best so far: ${Number.isFinite(best) ? best : '-'}`}</small>
  </>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>{beat.narration}</p>
    <Bags beans={run.input.beans} />
  </>;
  if (id === 'expected-answer') return <>
    <p>{beat.narration}</p>
    <output aria-label="Expected answer">{`Fewest beans to remove: ${run.result}`}</output>
  </>;
  if (id === 'bag-rule') return <>
    <p>{beat.narration}</p>
    <Bags beans={run.input.beans} />
  </>;
  if (EDGE_EXAMPLE[id]) return <ExampleScene beans={edgeExamples[EDGE_EXAMPLE[id]]} beat={beat} />;
  if (id === 'edge-empty-input') return <p role="note">{beat.narration}</p>;
  if (beat?.step) return <StepState step={beat.step} beat={beat} />;
  return <p>{beat?.narration ?? scene.title}</p>;
}
