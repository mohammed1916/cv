// Scenes for the guided story. Edge scenes show their authored example; implementation scenes show the trace state.
import { edgeExamples, answerOf, EDGE_SCENES } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

function ValueRow({ label, values }) {
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <small>{label}</small>
    <div style={row} aria-label={label}>
      {values.map((value, index) => <span key={index} style={chip}>{value ?? '·'}</span>)}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const narration = beat?.narration ?? '';
  if (id === 'lookup' || id === 'done') {
    const frame = beat?.step;
    return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
      <p>{narration}</p>
      {frame && <ValueRow label="Answer so far" values={frame.ans} />}
    </div>;
  }
  if (id === 'input-output' || id === 'expected-answer') {
    const nums = run?.input.nums ?? edgeExamples.threeCycle;
    return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
      <p>{narration}</p>
      <ValueRow label="Input nums" values={nums} />
      {id === 'expected-answer' && <ValueRow label="Answer ans" values={answerOf(nums)} />}
    </div>;
  }
  const edge = EDGE_SCENES[id];
  const example = edge?.example ? edgeExamples[edge.example] : null;
  return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p>{narration}</p>
    {example && <ValueRow label="Example nums" values={example} />}
    {example && <ValueRow label="Answer ans" values={answerOf(example)} />}
  </div>;
}
