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
// Cards are the sorted characters. The current card is outlined, cards sharing its attack form the group,
// checked cards are shaded, weak cards are marked, and a bar shows the best defense of stronger attacks.
function StepState({ step }) {
  const { sorted = [], index = -1, row = -1, maxDefense = 0, weak = 0, weakSet = [] } = step.snapshot ?? {};
  const groupAttack = row >= 0 ? sorted[row]?.[0] : null;
  const barMax = Math.max(1, ...sorted.map(([, d]) => d), maxDefense);
  return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div aria-label="Best defense of stronger attacks" style={{ display: 'grid', gap: 4, justifyItems: 'start', width: '100%', maxWidth: 360 }}>
      <small>best defense of stronger attacks: {maxDefense} · weak so far: {weak}</small>
      <div style={{ width: '100%', height: 8, borderRadius: 4, background: 'var(--surface)', border: '1px solid var(--border)' }}>
        <div style={{ width: `${(maxDefense / barMax) * 100}%`, height: '100%', borderRadius: 4, background: 'var(--primary)' }} />
      </div>
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Sorted characters">
      {sorted.map(([a, d], i) => {
        const isCurrent = i === row;
        const inGroup = groupAttack !== null && a === groupAttack;
        const isWeak = weakSet.includes(i);
        const checked = i <= index;
        return <div key={i} aria-label={`Order ${i}, attack ${a}, defense ${d}${isWeak ? ', weak' : ''}`} style={{
          minWidth: 64, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
          border: isWeak ? '2px solid var(--danger, #c0392b)' : '1px solid var(--border)',
          outline: isCurrent ? '2px solid var(--text)' : 'none',
          background: inGroup ? 'var(--primary-glow, var(--surface2))' : checked ? 'var(--surface2)' : 'var(--surface)',
          color: 'var(--text)', opacity: checked || i === index + 1 ? 1 : 0.55,
        }}>
          <div style={{ fontSize: 11, opacity: 0.7 }}>#{i}</div>
          <div>a {a}</div>
          <div>d {d}</div>
          {isWeak && <div style={{ fontSize: 11 }}>weak</div>}
        </div>;
      })}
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
