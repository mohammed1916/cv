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

// Implementation beat: the state after this trace frame.
function StepState({ step }) {
  const counts = Object.entries(step.count ?? {});
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Letter counts">
      {counts.length ? counts.map(([ch, n]) => <span key={ch} style={chip}>{ch} → {n}</span>) : <em>no letters counted yet</em>}
    </div>
    {step.distinct && <small>distinct counts: {step.distinct.join(', ')}</small>}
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
