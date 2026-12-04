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

// Trace beat for the implementation scenes: the state after this step.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>position {step.i >= 0 ? step.i : 'end'}</small>
    <output aria-label="Kept so far">{`Kept so far: ${step.out || '(empty)'}`}</output>
  </div>;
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
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
