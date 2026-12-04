// Scenes for the guided story. Requirement and edge scenes show an authored example; implementation scenes show the trace frame.
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows each character with its locked or unlocked state.
function Pattern({ s, locked }) {
  return <div aria-label="Input pattern" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {[...s].map((ch, i) => <span key={i} style={{ ...chip, borderColor: locked[i] === '1' ? 'var(--text)' : 'var(--border)' }}>
      {ch}<small style={{ color: 'var(--text-dim)' }}>{locked[i] === '1' ? ' fixed' : ' free'}</small>
    </span>)}
  </div>;
}

function ExampleAnswer({ example, result }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Pattern s={example.s} locked={example.locked} />
    <output aria-label="Answer for this example">{result ? 'Valid fill-in exists → true' : 'No valid fill-in → false'}</output>
  </div>;
}

// Implementation scene: the state after this trace frame.
function FrameState({ step }) {
  const rows = step.rows ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>balance range: {step.lo} to {step.hi}</small>
    <div aria-label="Balance range rows" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {rows.length ? rows.map(row => <span key={row.index} style={chip}>{row.index}:{row.char} → {row.lo}..{row.hi}</span>) : <em>no characters read yet</em>}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: two strings of equal length, s and locked.</p>
    {run?.input && <Pattern s={run.input.s} locked={run.input.locked} />}
  </>;
  if (id === 'expected-answer') return <output aria-label="Expected answer">{run ? (run.result ? 'true' : 'false') : ''}</output>;
  if (beat?.example) return <ExampleAnswer example={beat.example} result={beat.result} />;
  if (id === 'length-and-balance-rule') return <Pattern s={edgeExamples.freeStart.s} locked={edgeExamples.freeStart.locked} />;
  if (beat?.step) return <FrameState step={beat.step} />;
  if (id === 'impl-reject' || id === 'impl-done' || id === 'impl-step' || id === 'impl-start') return <p role="status">{beat?.narration}</p>;
  return null;
}
