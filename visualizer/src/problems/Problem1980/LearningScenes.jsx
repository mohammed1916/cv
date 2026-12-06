// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, solve } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The rows with the diagonal shaded. The active cell is bold when a step is showing one.
function Grid({ nums, index = -1 }) {
  return <table aria-label="Input rows" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', margin: '0 auto' }}>
    <tbody>{nums.map((row, r) => <tr key={row}>
      {[...row].map((bit, c) => <td key={c} style={{
        border: '1px solid var(--border)', padding: '4px 8px', textAlign: 'center',
        background: r === c ? 'var(--surface2)' : 'transparent',
        color: 'var(--text)', fontWeight: r === c && r === index ? 700 : 400,
      }}>{bit}</td>)}
    </tr>)}</tbody>
  </table>;
}

// A worked example: its rows, and the answer the diagonal flip gives for them.
function Example({ nums, label }) {
  const answer = solve(nums);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Grid nums={nums} />
    <output aria-label={label ?? 'Answer for this example'}>{`Answer: ${answer}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
// Shows the read (row index, diagonal bit) and the write (opposite bit) as cells, plus the answer strip filling left to right.
function StepState({ step }) {
  const { nums, index, answer = '' } = step.snapshot;
  const n = nums.length;
  const read = index >= 0 ? nums[index][index] : null;
  const written = index >= 0 ? answer[answer.length - 1] : null;
  const slots = Array.from({ length: n }, (_, i) => answer[i]);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <Grid nums={nums} index={index} />
    {index >= 0 && <p aria-label="Diagonal read and write">{`Read row ${index} position ${index} = ${read}, write ${written}`}</p>}
    <div aria-label="Answer strip" style={{ display: 'flex', gap: 4 }}>
      {slots.map((bit, i) => <span key={i} style={{
        ...chip, minWidth: 22, textAlign: 'center',
        fontWeight: i === index ? 700 : 400,
        borderStyle: bit === undefined ? 'dashed' : 'solid',
        opacity: bit === undefined ? 0.5 : 1,
      }}>{bit ?? '_'}</span>)}
    </div>
    <output aria-label="Answer so far">{`Answer so far: ${answer || '(empty)'}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: n distinct binary strings, each of length n, given as a JSON array. Output: one binary string of length n that is not in the list.</p>
    <Example nums={edgeExamples.twoRows} label="Example input and output" />
  </>;
  if (id === 'expected-answer') return <>
    <p>The visualizer builds the answer one bit per row from the diagonal, so the result is fixed by the input.</p>
    <Example nums={edgeExamples.sharedPrefix} />
  </>;
  if (id === 'answer-rule') return <>
    <p>The answer must have n bits and must differ from every row in the list.</p>
    <Example nums={edgeExamples.twoRows} />
  </>;
  if (id === 'edge-one-bit') return <>
    <p>Example: a single row of length one. The flip gives the only other bit.</p>
    <Example nums={edgeExamples.oneBit} />
  </>;
  if (id === 'edge-two-rows') return <>
    <p>Example: rows 11 and 00 leave two valid answers, 01 and 10. The flip produces 01.</p>
    <Example nums={edgeExamples.twoRows} />
  </>;
  if (id === 'edge-shared-prefix') return <>
    <p>Example: rows that share leading bits still differ at their own diagonal position.</p>
    <Example nums={edgeExamples.sharedPrefix} />
  </>;
  if (id === 'edge-all-ones') return <>
    <p>Example: every diagonal bit is 1, so every flipped bit is 0.</p>
    <Example nums={edgeExamples.allOnes} />
  </>;
  if (id === 'edge-all-zeros') return <>
    <p>Example: every diagonal bit is 0, so every flipped bit is 1.</p>
    <Example nums={edgeExamples.allZeros} />
  </>;
  if (id === 'edge-largest') return <>
    <p>Example: sixteen rows, each with one 1 in a different column. The flip gives sixteen zeros.</p>
    <Example nums={edgeExamples.largest} />
  </>;
  if (id === 'edge-avoid-rows') return <>
    <p>Example: the answer 01 must not be either row, and it is not.</p>
    <Example nums={edgeExamples.twoRows} />
  </>;
  if (id === 'edge-duplicates') return <p role="note">Repeated strings are rejected by the input check before any step runs. Each row must be unique.</p>;
  if (id === 'diagonal-idea') return <>
    <p>Row i has a bit at position i. Taking that bit from each row gives one bit per row.</p>
    <Grid nums={edgeExamples.allOnes} index={0} />
  </>;
  if (id === 'differs-at-diagonal') return <>
    <p>Writing the opposite bit at position i makes the answer disagree with row i there.</p>
    <Example nums={edgeExamples.allZeros} />
  </>;
  if (id === 'no-search') return <p>The diagonal flip never compares the answer with the list, so no membership search runs.</p>;
  if (id === 'exhaustive') return <p>Listing every string of length n and checking each against the list is correct but grows as 2 to the power n.</p>;
  if (id === 'random-candidate') return <p>Trying random strings is cheap per try, but the number of tries is random and unbounded in principle.</p>;
  if (id === 'diagonal-flip') return <>
    <p>The diagonal flip reads each row once and needs one pass over the rows.</p>
    <Example nums={edgeExamples.sharedPrefix} />
  </>;
  if (id === 'chosen-strategy') return <p>The visualizer uses the diagonal flip because it needs one pass and no search.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
