// Scenes for the guided story. Edge-case scenes use authored examples; implementation scenes draw from the trace beat.
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';
import { buildTrace } from './algorithm';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows an authored string, its answer from the trace, and the string after the moves.
function Example({ s }) {
  const result = buildTrace({ s });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <span style={chip} aria-label="Example string">{s}</span>
    <output aria-label="Answer for this example">{`${result.result} move(s)`}</output>
  </div>;
}

// Trace beat: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <span style={chip} aria-label="Letters now">{step.cs.join('')}</span>
    <small>Moves so far: {step.ans}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a string of lowercase letters. Output: the fewest adjacent swaps that make it a palindrome.</p>
    {run && <span style={chip} aria-label="Current input">{run.input.s}</span>}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? `${run.result} move(s)` : ''}</output>
  </>;
  if (id === 'palindrome-rule') return <>
    <p>A palindrome reads the same both ways. Its outer letters must match, then the next pair must match, and so on inward.</p>
    <Example s={edgeExamples.palindrome} />
  </>;
  if (id === 'edge-single-letter') return <>
    <p>Example: one letter. It is already a palindrome, so no swap is needed.</p>
    <Example s="a" />
  </>;
  if (id === 'edge-palindrome') return <>
    <p>Example: an input that already reads the same both ways.</p>
    <Example s={edgeExamples.palindrome} />
  </>;
  if (id === 'edge-repeated-letter') return <>
    <p>Example: every letter is the same, so every pair matches at once.</p>
    <Example s={edgeExamples.repeatedLetter} />
  </>;
  if (id === 'edge-odd-at-boundary') return <>
    <p>Example: the first letter has no partner, so it is the odd letter.</p>
    <Example s={edgeExamples.oddAtBoundary} />
  </>;
  if (id === 'edge-odd-travels') return <>
    <p>Example: the first letter is odd and travels toward the middle, and the rest pair up.</p>
    <Example s={edgeExamples.oddTravels} />
  </>;
  if (id === 'edge-adjacent-pair') return <>
    <p>Example: two equal letters on the left must cross the other pair to reach the right end.</p>
    <Example s={edgeExamples.adjacentPair} />
  </>;
  if (id === 'edge-one-swap-match') return <>
    <p>Example: the right-hand match is one step from the end, so one swap fixes it.</p>
    <Example s={edgeExamples.oneSwapMatch} />
  </>;
  if (id === 'edge-letter-limit') return <p role="note">The visualization accepts at most 12 lowercase letters. Longer strings and other characters are rejected before the trace runs.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'odd-to-middle') return <p role="status">This input has no letter without a partner, so the odd-letter step does not run.</p>;
  return null;
}
