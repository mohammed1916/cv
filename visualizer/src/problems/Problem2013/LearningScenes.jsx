// Scenes for the guided story. Requirement scenes show their authored example; implementation scenes show the trace frame.
import { edgeInputFor, getLearningSteps, EDGE } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function Operations({ ops }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Operations">
    {ops.map(([kind, [x, y]], i) => <span key={i} style={chip}>{kind} ({x}, {y})</span>)}
  </div>;
}

// The stored points and the answers, for the trace frame of an implementation scene.
function StepState({ step }) {
  const { counts = [], results = [], extra = {} } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Stored points">
      {counts.length ? counts.map(([key, c]) => <span key={key} style={chip}>({key}) × {c}</span>) : <em>no points stored</em>}
    </div>
    {extra.query && <output aria-label="Query answer">{`Query (${extra.query[0]}, ${extra.query[1]}) → ${extra.found}`}</output>}
    <small>Answers so far: {results.length ? results.join(', ') : 'none'}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>{beat?.narration}</p>
    <Operations ops={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>{beat?.narration}</p>
    <output aria-label="Expected answer">{run.result.join(', ') || 'none'}</output>
  </>;
  if (beat?.step) return <>
    <p>{beat.narration}</p>
    <StepState step={beat.step} />
  </>;
  const input = edgeInputFor(id);
  if (input) return <>
    <p>{beat?.narration}</p>
    <Operations ops={input} />
    <output aria-label="Answer for this example">{`Answer: ${EDGE[id].answer.join(', ')}`}</output>
  </>;
  return <p>{beat?.narration}</p>;
}
