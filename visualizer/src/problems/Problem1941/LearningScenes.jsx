// Scenes for the guided story. Scene text and examples come from learningSteps.js; implementation scenes show their trace beat.
import { CASES, countLetters, answerFor, edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Letter counts for one example string, with the answer it produces.
function Example({ s }) {
  const counts = [...countLetters(s)];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <code aria-label="Example string">{s}</code>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {counts.map(([ch, n]) => <span key={ch} style={chip}>{ch} × {n}</span>)}
    </div>
    <output aria-label="Answer for this example">{answerFor(s) ? 'Every count matches → true' : 'Counts differ → false'}</output>
  </div>;
}

// Bars for the frequency table: one row per letter seen so far. The letter just read is highlighted.
function CountBars({ count, letter }) {
  const entries = Object.entries(count ?? {}).sort(([a], [b]) => a.localeCompare(b));
  if (!entries.length) return <em>no letters counted yet</em>;
  return <div aria-label="Letter counts" style={{ display: 'grid', gap: 4, width: '100%', maxWidth: 320 }}>
    {entries.map(([ch, n]) => <div key={ch} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <strong style={{ width: 20, fontFamily: 'monospace' }}>{ch}</strong>
      <div style={{ height: 14, width: n * 20, borderRadius: 4, border: '1px solid var(--border)', background: ch === letter ? 'var(--primary)' : 'var(--surface2)' }} />
      <span>{n}</span>
    </div>)}
  </div>;
}

// Compare beat: the letters grouped by their count, so equal counts visibly sit together.
function CountGroups({ count }) {
  const groups = new Map();
  for (const [ch, n] of Object.entries(count ?? {})) groups.set(n, [...(groups.get(n) ?? []), ch]);
  const sorted = [...groups].sort(([a], [b]) => a - b);
  return <div aria-label="Counts grouped" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
    {sorted.map(([n, letters]) => <span key={n} style={{ ...chip, background: sorted.length === 1 ? 'var(--primary)' : chip.background }}>
      count {n}: {letters.join(' ')}
    </span>)}
  </div>;
}

// Implementation beat: the state after this trace frame.
function StepState({ step }) {
  const isCompare = step.phase === 'compare' || step.distinct;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {isCompare ? <CountGroups count={step.count} /> : <CountBars count={step.count} letter={step.letter} />}
    {step.distinct && <small>distinct counts: {step.distinct.join(', ')}</small>}
    {step.result !== undefined && <output aria-label="Result">{step.result ? 'true: one shared count' : 'false: more than one count'}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'problem-input-output') return <>
    <p>{CASES[id].text}</p>
    <Example s={edgeExamples.equalPairs} />
  </>;
  if (id === 'problem-expected-answer') return <>
    <p>{CASES[id].text}</p>
    <output aria-label="Expected answer">{run?.result ? 'true' : 'false'}</output>
  </>;
  const example = CASES[id];
  if (example?.s) return <>
    <p>{example.text}</p>
    <Example s={example.s} />
  </>;
  return <p>{example?.text ?? scene.title}</p>;
}
