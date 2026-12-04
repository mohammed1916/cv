// Scenes for the guided story. Requirement scenes show a small hand-checked example; implementation scenes show the trace beat.
import { edgeExamples, digitSumsUpTo, countEven } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows each integer from 1 to num with its digit sum, and the even count at the end.
function SumRow({ num }) {
  const rows = digitSumsUpTo(num);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label={`Digit sums for 1 to ${num}`}>
      {rows.map(row => <span key={row.x} style={{ ...chip, background: row.even ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : chip.background }}>{row.x}: {row.total}</span>)}
    </div>
    <output aria-label="Answer for this example">{`${countEven(num)} of 1 to ${num} have an even digit sum`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <output aria-label="Count so far">{`Count so far: ${step.ans ?? 0}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: one positive integer num, at most 80 in this visualizer. Output: a count of integers.</p>
    {run && <SumRow num={run.input.num} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'digit-sum-rule') return <>
    <p>Example: 19 has digits 1 and 9, so its digit sum is 10, which is even.</p>
    <output aria-label="Digit sum example">{`19 → 1 + 9 = 10, even`}</output>
  </>;
  if (id === 'edge-smallest') return <>
    <p>Example: num is 1, so only the integer 1 is checked.</p>
    <SumRow num={edgeExamples.smallest} />
  </>;
  if (id === 'edge-first-even') return <>
    <p>Example: num is 2. The integer 2 is the first whose digit sum is even.</p>
    <SumRow num={edgeExamples.firstEven} />
  </>;
  if (id === 'edge-zero-excluded') return <>
    <p>Example: num is 9. Zero is not in the range, so it never enters the count.</p>
    <SumRow num={edgeExamples.nine} />
  </>;
  if (id === 'edge-power-of-ten') return <>
    <p>Example: num is 10. The integer 10 adds to the digit sum 1, which is odd.</p>
    <SumRow num={edgeExamples.powerOfTen} />
  </>;
  if (id === 'edge-two-digit-sum') return <>
    <p>Example: num is 19. The integer 19 counts because its digits sum to 10.</p>
    <SumRow num={edgeExamples.twoDigitSum} />
  </>;
  if (id === 'edge-cap') return <>
    <p>Example: num is 80, the largest value the visualizer accepts.</p>
    <output aria-label="Largest example answer">{`${countEven(edgeExamples.cap)} of 1 to ${edgeExamples.cap} have an even digit sum`}</output>
  </>;
  if (id === 'edge-invalid-low') return <p role="note">The input 0 is rejected by the input check, so there is no range to walk.</p>;
  if (id === 'edge-invalid-high') return <p role="note">The input 81 is rejected by the input check, because the visualizer caps num at 80.</p>;
  if (id === 'chosen-strategy') return <>
    <p>Example: num is 19. The direct walk checks each integer once.</p>
    <SumRow num={edgeExamples.twoDigitSum} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.narration) return <p>{beat.narration}</p>;
  return null;
}
