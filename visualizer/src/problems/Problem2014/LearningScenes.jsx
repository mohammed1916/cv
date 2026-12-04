// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, answerOf, usableLetters, isRepeated } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const quote = text => (text ? `"${text}"` : 'the empty string');

// A small worked example: the string, k, which letters are usable, and the answer.
function ExampleCard({ input }) {
  const usable = usableLetters(input);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      <span style={chip}>s = "{input.s}"</span>
      <span style={chip}>k = {input.k}</span>
      <span style={chip} aria-label="Usable letters">usable: {usable.length ? usable.join(' ') : 'none'}</span>
    </div>
    <output aria-label="Answer for this example">Answer: {quote(answerOf(input))}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this frame.
function StepState({ step }) {
  const { level = [], best = '', s, k } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>s = "{s}" · k = {k}</small>
    <div aria-label="Candidates at this level" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {level.length ? level.slice(0, 24).map((seq, i) => <span key={i} style={{ ...chip, background: seq === best ? 'var(--primary-glow)' : chip.background }}>{seq || '(empty)'}</span>) : <em>no candidates</em>}
    </div>
    {level.length > 24 && <small>{level.length - 24} more candidates are not drawn.</small>}
    <output aria-label="Best so far">Best so far: {quote(best)}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>The input is a JSON object with a string s of 1 to 24 lowercase letters and an integer k from 2 to 6. The output is the longest subsequence that repeats k times in s, with ties broken by the lexicographically largest choice.</p>
    {run && <ExampleCard input={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{quote(run?.result)}</output>
  </>;
  if (id === 'repeat-rule') return <>
    <p>Repeating a candidate k times means writing it k times in a row, then checking that this longer string is a subsequence of s.</p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      <span style={chip}>ab × 2 = abab</span>
      <span style={chip}>abab in s = "{edgeExamples.order.s}": {isRepeated(edgeExamples.order.s, 'ab', 2) ? 'yes' : 'no'}</span>
    </div>
  </>;
  if (id === 'edge-none-usable') return <ExampleCard input={edgeExamples.none} />;
  if (id === 'edge-short-string') return <ExampleCard input={edgeExamples.short} />;
  if (id === 'edge-tie-largest') return <ExampleCard input={edgeExamples.tieLargest} />;
  if (id === 'edge-repeated-letters') return <ExampleCard input={edgeExamples.repeatedLetters} />;
  if (id === 'edge-exact-k') return <ExampleCard input={edgeExamples.exactK} />;
  if (id === 'edge-order') return <ExampleCard input={edgeExamples.order} />;
  if (id === 'edge-k-limit') return <p role="note">Only k from 2 to 6 is accepted. Other values are rejected by the input check.</p>;
  if (id === 'edge-invalid-characters') return <p role="note">Only lowercase letters a to z are accepted in s.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
