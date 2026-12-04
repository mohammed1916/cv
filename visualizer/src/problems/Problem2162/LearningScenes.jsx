// Scenes for the guided story. Requirement scenes show an authored example; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, edgeScenes } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Every valid minute and second pair for an input, with its digits and cost.
function CandidateTable({ input }) {
  const { frames, result } = buildTrace(input);
  const rows = frames[frames.length - 1].rows;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>start {input.startAt} · move {input.moveCost} · push {input.pushCost} · target {input.targetSeconds}s</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {rows.map(row => <span key={`${row.minutes}-${row.seconds}`} style={chip}>{row.minutes}:{String(row.seconds).padStart(2, '0')} → {row.digits} costs {row.cost}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Minimum cost: ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { rows = [], best } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Priced candidates">
      {rows.length ? rows.map(row => <span key={`${row.minutes}-${row.seconds}`} style={chip}>{row.digits} → {row.cost}</span>) : <em>no candidate priced yet</em>}
    </div>
    <small>{Number.isFinite(best) ? `Cheapest so far: ${best}` : 'Cheapest so far: none'}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with startAt, moveCost, pushCost and targetSeconds. Output: one number, the minimum cost.</p>
    {run && <small>{JSON.stringify(run.input)}</small>}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the minimum cost is:</p>
    <output aria-label="Expected answer">{run ? run.result : ''}</output>
  </>;
  if (id === 'digit-rule') return <>
    <p>Each press costs the push. A move is added whenever the digit differs from the finger's current digit.</p>
    <CandidateTable input={edgeExamples.tiny} />
  </>;
  if (edgeScenes[id]) return <>
    <p>Example for this edge case:</p>
    <CandidateTable input={edgeExamples[edgeScenes[id]]} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'candidate-enumerate' || id === 'cost-price' || id === 'best-keep' || id === 'done-result') {
    return <p role="status">{beat?.narration ?? ''}</p>;
  }
  return null;
}
