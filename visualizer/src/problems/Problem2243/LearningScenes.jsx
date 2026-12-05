// Scenes for the guided story. Edge cases use authored inputs; implementation scenes draw from the trace beat.
import { EDGE_EXAMPLE, edgeExamples, roundsOf } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (active, extra = {}) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
  ...extra,
});

// The digit string with its groups of k marked. The active range (start, end) is highlighted when given.
function Digits({ text, k, active }) {
  return <div aria-label="Digit string" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
    {[...text].map((ch, i) => <span key={i} data-group={Math.floor(i / k) + 1}
      style={chip(active ? i >= active.start && i < active.end : false, { marginLeft: i % k === 0 && i > 0 ? 8 : 0 })}>{ch}</span>)}
  </div>;
}

// The strings produced round by round for the given input.
function Rounds({ s, k }) {
  const states = roundsOf(s, k);
  return <ol aria-label="Strings after each round" style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 6, justifyItems: 'center' }}>
    {states.map((state, i) => <li key={i}><small>{i === 0 ? 'start' : `round ${i}`}</small> <span style={chip(false)}>{state}</span></li>)}
  </ol>;
}

// Trace beat for the implementation scenes: the current string, the group being summed, and the message.
function StepState({ step, k }) {
  const current = step.current ?? '';
  const start = step.at ?? -1;
  const groups = step.groups ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <Digits text={current} k={k} active={start >= 0 ? { start, end: start + k } : null} />
    {groups.length > 0 && <ul aria-label="Group sums" style={{ listStyle: 'none', padding: 0, display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {groups.map((g, i) => <li key={i} style={chip(false)}>{`${g.part} = ${g.sum}`}</li>)}
    </ul>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a digit string s and a group size k, given as JSON. Output: the string that remains after the rounds.</p>
    <Digits text={run.input.s} k={run.input.k} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'round-rule') return <>
    <p>Each round cuts the string into groups of k digits, sums each group, and joins the sums. For the current input the rounds are:</p>
    <Rounds s={run.input.s} k={run.input.k} />
  </>;
  if (EDGE_EXAMPLE[id]) {
    const example = edgeExamples[EDGE_EXAMPLE[id]];
    return <>
      <p>Authored example, s = {example.s} with k = {example.k}:</p>
      <Rounds s={example.s} k={example.k} />
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} k={run.input.k} />;
  if (id === 'merge-sums' || id === 'sum-groups') return <p role="status">This input already fits within k, so this step does not run.</p>;
  return null;
}
