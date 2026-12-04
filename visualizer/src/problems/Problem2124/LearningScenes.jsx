// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, allAsBeforeBs } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// A string shown letter by letter, with the answer for that string.
function LetterRow({ s }) {
  const ok = allAsBeforeBs(s);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {[...s].map((letter, i) => <span key={i} style={chip}>{letter}</span>)}
    </div>
    <output aria-label="Answer for this example">{`${s} → ${ok ? 'true' : 'false'}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { i, seenB, result } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {i !== undefined && i !== null && i >= 0 && <small>letter at position {i}</small>}
    <small aria-label="Seen b flag">{seenB ? 'A b has been seen.' : 'No b seen yet.'}</small>
    {result !== null && result !== undefined && <output aria-label="Result">{result ? 'Answer: true' : 'Answer: false'}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a string of letters a and b, from 1 to 100 letters. Output: true or false.</p>
    <LetterRow s={run.input.s} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current string, the answer is:</p>
    <output aria-label="Expected answer">{run.result ? 'true' : 'false'}</output>
  </>;
  if (id === 'rule-a-before-b') return <>
    <p>Every a must come before every b. Equal letters may repeat, but no a may follow the first b.</p>
    <LetterRow s={edgeExamples.abab} />
  </>;
  if (id === 'edge-single-a') return <>
    <p>Example: one letter a. Nothing can come before it that breaks the order.</p>
    <LetterRow s={edgeExamples.singleA} />
  </>;
  if (id === 'edge-single-b') return <>
    <p>Example: one letter b. There is no a in the string.</p>
    <LetterRow s={edgeExamples.singleB} />
  </>;
  if (id === 'edge-all-a') return <>
    <p>Example: only a letters. No b exists, so the rule holds.</p>
    <LetterRow s={edgeExamples.allA} />
  </>;
  if (id === 'edge-all-b') return <>
    <p>Example: only b letters. No a exists, so no a can come late.</p>
    <LetterRow s={edgeExamples.singleB} />
  </>;
  if (id === 'edge-a-after-b') return <>
    <p>Example: the third letter is an a that follows a b.</p>
    <LetterRow s={edgeExamples.abab} />
  </>;
  if (id === 'edge-b-then-a') return <>
    <p>Example: the shortest failing string. The b comes first and the a comes last.</p>
    <LetterRow s={edgeExamples.ba} />
  </>;
  if (id === 'edge-ordered-mixed') return <>
    <p>Example: both letters appear, and every a is before the b.</p>
    <LetterRow s={edgeExamples.aab} />
  </>;
  if (id === 'edge-length-limit') return <p role="note">The input needs at least one letter and at most 100. Empty input is rejected before any step runs.</p>;
  if (id === 'chosen-strategy') return <>
    <p>The chosen method is one scan with a single flag.</p>
    <LetterRow s={edgeExamples.aab} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return beat?.narration ? <p>{beat.narration}</p> : null;
}
