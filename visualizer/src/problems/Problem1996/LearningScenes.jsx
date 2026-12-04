// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, countWeak } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows an example's characters and the count of weak ones it produces.
function ExampleRow({ props }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {props.map(([a, d], i) => <span key={i} style={chip}>a {a} · d {d}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Weak characters: ${countWeak(props)}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { sorted = [], index, row, maxDefense, weak } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>best defense of stronger attacks {maxDefense} · weak so far {weak}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Sorted characters">
      {sorted.map(([a, d], i) => <span key={i} style={{ ...chip, outline: i === row ? '2px solid var(--text)' : 'none', opacity: i <= index ? 1 : 0.6 }}>{a}/{d}</span>)}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: characters as [attack, defense] pairs. Output: the number of weak characters.</p>
    <ExampleRow props={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{String(run.result)}</output>
  </>;
  if (id === 'edge-equal-attack') return <>
    <p>Example: the two characters have the same attack, so neither is weak.</p>
    <ExampleRow props={edgeExamples.equalAttack} />
  </>;
  if (id === 'edge-equal-defense') return <>
    <p>Example: the defense values match, but attack is higher for only one character, so nothing is weak.</p>
    <ExampleRow props={edgeExamples.equalDefense} />
  </>;
  if (id === 'edge-no-dominator') return <>
    <p>Example: each character is stronger than the other in one stat, so no character has a dominator.</p>
    <ExampleRow props={edgeExamples.noDominator} />
  </>;
  if (id === 'edge-tied-group') return <>
    <p>Example: two characters share attack 10 and both are compared against stronger attacks only.</p>
    <ExampleRow props={edgeExamples.tiedGroup} />
  </>;
  if (id === 'edge-identical') return <>
    <p>Example: identical characters never make each other weak.</p>
    <ExampleRow props={edgeExamples.identical} />
  </>;
  if (id === 'edge-two-characters') return <>
    <p>Example: with two characters, only the weaker one can be weak.</p>
    <ExampleRow props={edgeExamples.twoCharacters} />
  </>;
  if (id === 'edge-largest') return <>
    <p>Example: the largest allowed values are compared like any other numbers.</p>
    <ExampleRow props={edgeExamples.noDominator} />
  </>;
  if (id === 'edge-limits') return <p role="note">Inputs outside 2 to 20 characters, or with values outside 1 to 100000, are rejected before any step runs.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
