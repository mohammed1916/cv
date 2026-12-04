// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, EDGE_SCENES } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The source string with optional highlighted index and the boundary of letters already passed.
function SourceLetters({ s, highlight = null, passed = -1, label = 'Source string' }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center', fontFamily: 'monospace' }}>
    {[...s].map((c, i) => <span key={i} style={{
      ...chip,
      border: `${i === highlight ? 2 : 1}px solid ${i === highlight ? 'var(--primary)' : 'var(--border)'}`,
      background: i <= passed ? 'var(--surface2)' : 'transparent',
    }}>{c}</span>)}
  </div>;
}

function Answer({ input }) {
  const { result } = buildTrace(input);
  return <output aria-label="Answer for this example">{`Answer: ${result}`}</output>;
}

function ExampleScene({ example }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <SourceLetters s={example.s} />
    <small>k {example.k} · letter {example.letter} · repetition {example.repetition}</small>
    <Answer input={example} />
  </div>;
}

// Suffix counts: for each index, how many copies of the letter remain after it. This is the feasibility check.
function SuffixCounts({ input }) {
  const { s, letter } = input;
  return <div aria-label="Copies of the letter after each index" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {[...s].map((c, i) => <span key={i} style={chip}>{c}@{i}: {s.slice(i + 1).split(letter).length - 1} after</span>)}
  </div>;
}

// Implementation beat: the state after this trace frame.
function StepState({ step }) {
  const { answer = [], prev = -1, j = null, ch = null, picked = 0 } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {typeof step.snapshot?.s === 'string' && <SourceLetters s={step.snapshot.s} highlight={j === -1 ? null : j} passed={prev} />}
    <output aria-label="Answer so far">{`Answer so far: ${answer.join('') || '(empty)'} · copies of ${step.snapshot?.letter ?? ''} chosen: ${picked}`}</output>
    {ch && <small>latest pick {ch} at index {j}</small>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a string s, an answer length k, a letter, and a repetition count. Output: the smallest subsequence of length k with enough copies of the letter.</p>
    {run && <SourceLetters s={run.input.s} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    {run && <output aria-label="Expected answer">{run.result}</output>}
  </>;
  if (id === 'required-letter-rule') return <>
    <p>Every answer slot is judged on two things: the letter it leaves and whether enough copies of the required letter can still follow.</p>
    {run && <SuffixCounts input={run.input} />}
  </>;
  if (EDGE_SCENES[id]) {
    const example = edgeExamples[EDGE_SCENES[id].example];
    return <>
      <p>{EDGE_SCENES[id].text}</p>
      <ExampleScene example={example} />
    </>;
  }
  if (id === 'earliest-copy' || id === 'letters-in-order' || id === 'reserve-slots') return <>
    <p>{beat?.narration}</p>
    {run && <SourceLetters s={run.input.s} />}
  </>;
  if (id === 'suffix-count-check') return <>
    <p>{beat?.narration}</p>
    {run && <SuffixCounts input={run.input} />}
  </>;
  if (id === 'brute-force-subsets' || id === 'monotonic-stack' || id === 'chosen-strategy') return <p>{beat?.narration}</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.narration) return <p role="status">{beat.narration}</p>;
  return null;
}
