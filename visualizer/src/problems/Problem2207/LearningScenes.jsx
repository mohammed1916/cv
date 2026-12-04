// Scenes for the guided story. Edge cases show their authored input; implementation scenes show the trace step.
import { edgeExamples, answerFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (active = false) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6,
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
  color: 'var(--text)',
});
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// The text with its letters marked: first pattern letter, second pattern letter, and the current position.
function TextRow({ text, pattern, current = -1 }) {
  return <div role="img" aria-label={`Text ${text} with pattern ${pattern}`} style={row}>
    {text.split('').map((c, i) => <span key={i} style={chip(i === current)}>
      {c}{c === pattern[0] ? ' (1st)' : ''}{c === pattern[1] && c !== pattern[0] ? ' (2nd)' : ''}
    </span>)}
  </div>;
}

// A small example: the text, the pattern, and the answer that the scene's narration states.
function ExampleCard({ example }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <TextRow text={example.text} pattern={example.pattern} />
    <output aria-label="Answer for this example">{`Pattern ${example.pattern} → answer ${answerFor(example)}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <TextRow text={step.text} pattern={step.pattern} current={step.index} />
    <small>earlier {step.pattern[0]}: {step.seen0} · pairs: {step.pairs}</small>
    {step.total0 !== undefined && <output aria-label="Insertion options">{`Options: insert ${step.pattern[1]} at the end adds ${step.total0}; insert ${step.pattern[0]} at the start adds ${step.total1}.`}</output>}
  </div>;
}

const EXAMPLE_SCENES = {
  'edge-single-letter': edgeExamples.single,
  'edge-no-pattern-letters': edgeExamples.none,
  'edge-same-letter-pattern': edgeExamples.sameLetter,
  'edge-only-first-letters': edgeExamples.onlyFirst,
  'edge-only-second-letters': edgeExamples.onlySecond,
  'edge-tie-counts': edgeExamples.tie,
};

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: a text of 1 to 12 lowercase letters, and a two-letter pattern.</p>
    <TextRow text={run.input.text} pattern={run.input.pattern} />
  </>;
  if (id === 'expected-answer') return <output aria-label="Expected answer">{`Answer: ${run.result}`}</output>;
  if (id === 'edge-empty-text') return <p role="note">An empty text is rejected by the input check. The answer needs at least one letter to count.</p>;
  if (id === 'edge-longest-text') return <>
    <p>The text is limited to 12 letters, and the same single pass handles it.</p>
    <TextRow text={run.input.text} pattern={run.input.pattern} />
  </>;
  if (EXAMPLE_SCENES[id]) return <ExampleCard example={EXAMPLE_SCENES[id]} />;
  if (run?.input) return <TextRow text={run.input.text} pattern={run.input.pattern} />;
  return null;
}
