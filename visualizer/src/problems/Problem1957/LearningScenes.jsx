// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, decisions } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows an input string, each letter marked kept or deleted, and the resulting answer.
function StringExample({ text, label }) {
  const { result, marks } = decisions(text);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label={label ?? 'Input letters'} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
      {[...text].map((ch, i) => <span key={i} style={{ ...chip, textDecoration: marks[i] === 'deleted' ? 'line-through' : 'none', opacity: marks[i] === 'deleted' ? 0.6 : 1 }}>{ch}</span>)}
    </div>
    <output aria-label="Answer for this example">{`${text} → ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the input row with the current letter marked, the two
// kept letters that the rule compares against, and the kept stack after this step.
function StepState({ step, run }) {
  const letters = run?.input?.s ?? ''
  const at = step.i ?? -1
  const isLoop = at >= 0
  const letter = isLoop ? letters[at] : null
  const kept = step.out ?? ''
  const wasKept = isLoop && step.status?.[at] === 'kept'
  const before = wasKept ? kept.slice(0, -1) : kept
  const top2 = before.slice(-2)
  const chipStyle = (hot, extra = {}) => ({
    minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
    border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
    background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)', ...extra,
  })
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {isLoop && <div aria-label="Input letters" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
      {[...letters].map((ch, index) => <span key={index} style={chipStyle(index === at, { opacity: index < at ? 0.5 : 1, textDecoration: index < at && step.status[index] === 'deleted' ? 'line-through' : 'none' })}>{ch}</span>)}
    </div>}
    {isLoop && <p>Current letter: <strong>{letter}</strong>. Last two kept: <strong>{top2.length ? top2.split('').join(' ') : 'none'}</strong>. {step.status[at] === 'deleted' ? 'Three in a row, so it is deleted.' : 'Not a third in a row, so it is kept.'}</p>}
    <div aria-label="Kept stack" style={{ display: 'flex', gap: 4, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
      <span>Kept (top on right):</span>
      {kept ? [...kept].map((ch, index) => <span key={index} style={chipStyle(index === kept.length - 1 && wasKept)}>{ch}</span>) : <small>empty</small>}
    </div>
    <small>{isLoop ? `position ${at}` : 'end of string'}</small>
    <output aria-label="Kept so far">{`Kept so far: ${kept || '(empty)'}`}</output>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: one string of 1 to 30 lowercase letters. Output: the string after the deletions, in the same order.</p>
    <StringExample text={run.input.s} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'rule-keep-or-delete') return <>
    <p>Each letter is kept or deleted, and the order never changes.</p>
    <StringExample text={run.input.s} />
  </>;
  if (id === 'rule-triple') return <>
    <p>Two equal letters in a row are fine. A third equal letter in the same run is the only thing that breaks the rule.</p>
    <StringExample text={edgeExamples.pairedRuns} />
  </>;
  if (id === 'edge-paired-runs') return <StringExample text={edgeExamples.pairedRuns} />;
  if (id === 'edge-long-run') return <StringExample text={edgeExamples.longRun} />;
  if (id === 'edge-single-letter') return <StringExample text={edgeExamples.single} />;
  if (id === 'edge-exact-triple') return <StringExample text={edgeExamples.exactTriple} />;
  if (id === 'edge-reset-after-break') return <StringExample text={edgeExamples.resetAfterBreak} />;
  if (id === 'edge-two-runs') return <StringExample text={edgeExamples.twoRuns} />;
  if (beat?.step) return <StepState step={beat.step} run={run} />;
  return null;
}
