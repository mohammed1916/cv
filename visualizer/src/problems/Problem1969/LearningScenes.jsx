// Scenes for the guided story. Pictures use the same bit widths as the narration, and implementation scenes use the trace frames.
import { edgeExamples, edgeP } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Every value 1 through 2^p-1 written in p bits; the top value is marked.
function ValueRow({ p }) {
  const top = (1 << p) - 1;
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label={`Values for ${p} bits`}>
    {Array.from({ length: top }, (_, i) => i + 1).map(v => <span key={v} style={{ ...chip, fontWeight: v === top ? 700 : 400 }}>
      {v} = {v.toString(2).padStart(p, '0')}
    </span>)}
  </div>;
}

// Implementation beat: the frame's own state after this operation.
// Pair frames highlight the two values of the pair (x and top - x) inside the full value list.
function PairValues({ step }) {
  const hi = new Set([step.x, step.top - step.x]);
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label={`Pair ${step.x} with ${step.top - step.x}`}>
    {step.values.map(v => <span key={v} style={{ ...chip, fontWeight: v === step.top ? 700 : 400, background: hi.has(v) ? 'var(--accent, #3b82f6)' : chip.background, color: hi.has(v) ? '#fff' : chip.color }}>
      {v} = {v.toString(2).padStart(step.p, '0')}
    </span>)}
  </div>;
}

function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.x !== null && step.x !== undefined && <PairValues step={step} />}
    {step.x !== null && step.x !== undefined && <small>pair {step.x} with {step.top - step.x}, after swaps {step.pairValue} and 1</small>}
    {step.power !== undefined && <output aria-label="Power">{`Power: ${step.power}`}</output>}
    {step.result !== undefined && <output aria-label="Result">{`Result: ${step.result}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Bit width p = <strong>{run?.input.p ?? edgeExamples.twoBits}</strong>.</p>
    <ValueRow p={run?.input.p ?? edgeExamples.twoBits} />
  </>;
  if (id === 'expected-answer') return <output aria-label="Expected answer">{`Answer: ${run?.result ?? ''}`}</output>;
  if (id === 'range-rule') return <ValueRow p={run?.input.p ?? edgeExamples.threeBits} />;
  if (id === 'edge-bit-limit') return <p role="note">Widths above 5 are rejected by this visualizer before any trace is built.</p>;
  if (id === 'edge-large-width') return <p role="note">Large widths use BigInt and modular reduction at every multiplication.</p>;
  if (edgeP[id] !== undefined) return <ValueRow p={edgeP[id]} />;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'pairs') return <p role="status">No pairs exist for this width, so the loop does not run.</p>;
  return null;
}
