// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace frames.
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The bit just read, with the update it causes: the previous counts flow into the new ones.
function UpdateFlow({ step }) {
  const { binary, index, endsOne, endsZero, prev } = step.snapshot
  if (!prev) return null
  const bit = binary[index]
  const cell = (label, before, after) => <div style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
    <small>{label}</small>
    <span style={chip}>{before} → <strong>{after}</strong></span>
  </div>
  return <div aria-label="Count update" style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
    <span style={{ ...chip, borderWidth: 2 }}>read {bit}</span>
    {bit === '1'
      ? <>{cell('ends in 1', prev.endsOne, endsOne)}<small>= 1 + {prev.endsOne} + {prev.endsZero}</small></>
      : <>{cell('ends in 0', prev.endsZero, endsZero)}<small>= {prev.endsOne} + {prev.endsZero}</small></>}
  </div>
}

// The trace state after one operation: the bit read, the update it causes and the running counts.
function StepState({ step }) {
  const { binary, index, endsOne, endsZero, hasZero, total } = step.snapshot
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div aria-label="Binary string" style={{ display: 'flex', gap: 4, fontFamily: 'monospace' }}>
      {[...binary].map((ch, i) => <span key={i} style={{ ...chip, borderWidth: i === index ? 2 : 1, background: i < index ? 'var(--surface2)' : 'transparent' }}>{ch}</span>)}
    </div>
    <UpdateFlow step={step} />
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Running counts">
      <span style={chip}>ends in 1 → {endsOne}</span>
      <span style={chip}>ends in 0 → {endsZero}</span>
      <span style={chip}>lone 0 → {hasZero ? 'yes' : 'no'}</span>
      <span style={chip}>total → {total}</span>
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>{beat?.narration}</p>
    <output aria-label="Input example">{`binary = "${run?.input ?? edgeExamples.oneThenZero}"`}</output>
  </>;
  if (id === 'expected-answer') return <>
    <p>{beat?.narration}</p>
    <output aria-label="Expected answer">{`Answer: ${run?.result ?? 0}`}</output>
  </>;
  if (id.startsWith('edge-')) return <>
    <p>{beat?.narration}</p>
  </>;
  return <p>{beat?.narration ?? scene.title}</p>;
}
