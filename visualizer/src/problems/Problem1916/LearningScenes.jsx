// Scenes for the guided story. Every picture is drawn from the same input or trace the walkthrough uses.
import { buildTrace } from './algorithm';
import { edgeCases } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// Parent pointers as chips: "room 3 waits for room 0".
function ParentList({ prevRoom, label }) {
  return <div style={row} aria-label={label}>
    {prevRoom.map((parent, room) => <span key={room} style={chip}>{room} ← {parent < 0 ? 'start' : parent}</span>)}
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={row} aria-label="Subtree sizes">
      {step.size.map((size, room) => <span key={room} style={chip}>room {room}: {size}</span>)}
    </div>
    {step.factor !== null && <small>dividing by {step.factor}</small>}
    {step.result !== null && <output aria-label="Running answer">Running answer: {step.result}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const edge = edgeCases.find(c => c.id === id);
  if (edge) {
    const { result } = buildTrace({ prevRoom: edge.input });
    return <>
      <p>{edge.note}</p>
      <ParentList prevRoom={edge.input} label="Example parents" />
      <output aria-label="Answer for this example">{result} build order(s)</output>
    </>;
  }
  if (id === 'input-output') return <>
    <p>Input: a prevRoom array with room 0 as the root. Output: the number of build orders, modulo 1000000007.</p>
    <ParentList prevRoom={run.input.prevRoom} label="Current parents" />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'chosen-formula') return <>
    <p>Divide n! by every subtree size. The current input gives this answer:</p>
    <output aria-label="Formula answer">{run.result}</output>
  </>;
  if (id === 'order') return <>
    <p>The prerequisite map for the current input:</p>
    <ParentList prevRoom={run.input.prevRoom} label="Prerequisite map" />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.narration) return <p>{beat.narration}</p>;
  return null;
}
