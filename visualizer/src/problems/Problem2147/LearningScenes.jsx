// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const cell = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The corridor as one cell per letter, with the seats drawn in the primary tint.
function Corridor({ text, marks = {} }) {
  return <div aria-label={`Corridor ${text}`} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
    {[...text].map((letter, index) => <span key={index} style={{
      ...cell,
      background: letter === 'S' ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
      outline: marks[index] ? '2px solid var(--text)' : 'none',
    }}>{letter}</span>)}
  </div>;
}

// A worked example: the authored corridor, its seats, and the answer the trace produces for it.
function Example({ text }) {
  const { result } = buildTrace({ corridor: text });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Corridor text={text} />
    <output aria-label="Answer for this example">{`${text} → ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this frame.
function StepState({ step }) {
  const marks = step.marks ?? {};
  const seatCount = Object.values(marks).filter(role => role === 'seat' || role === 'pair end' || role === 'next pair start').length;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {Object.keys(marks).length > 0 && <small>{`${seatCount} marked positions`}</small>}
    <output aria-label="Running product">{step.ways === null || step.ways === undefined ? 'Running product: not yet' : `Running product: ${step.ways}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a corridor string of S and P, from 1 to 40 letters. Output: one number, the count of valid divider placements.</p>
    <Corridor text={run.input.corridor} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current corridor, the answer is:</p>
    <output aria-label="Expected answer">{String(run.result)}</output>
  </>;
  if (id === 'section-rule') return <>
    <p>Each section between dividers needs exactly two seats. Plants never change the seat count.</p>
    <Corridor text={run.input.corridor} />
  </>;
  if (id === 'edge-no-seats') return <Example text={edgeExamples.noSeats} />;
  if (id === 'edge-single-seat') return <Example text={edgeExamples.oneSeat} />;
  if (id === 'edge-odd-seats') return <Example text={edgeExamples.oddSeats} />;
  if (id === 'edge-two-seats') return <Example text={edgeExamples.twoSeats} />;
  if (id === 'edge-adjacent-seats') return <Example text={edgeExamples.adjacentPair} />;
  if (id === 'edge-plants-between') return <Example text={edgeExamples.plantsBetween} />;
  if (id === 'edge-one-place-gap') return <Example text={edgeExamples.adjacentPair} />;
  if (id === 'edge-invalid-length') return <p role="note">Strings outside 1 to 40 letters, or with any letter other than S and P, are rejected. The check runs before any step.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'return-result') return <output aria-label="Result">{String(run.result)}</output>;
  return null;
}
