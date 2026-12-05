// Scenes for the guided story. Edge cases use authored inputs; implementation scenes draw from the trace frames of their phase.
import { edgeExamples, validWindows } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The subarrays whose score is below k, as their values and score.
function Windows({ input }) {
  const { nums, k } = input;
  const windows = validWindows(input);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label="Input values" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {nums.map((value, i) => <span key={i} style={chip}>{value}</span>)}
    </div>
    <small>limit k = {k}</small>
    <div aria-label="Counted subarrays" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {windows.map(([a, b]) => <span key={`${a}-${b}`} style={chip}>{nums.slice(a, b + 1).join(', ')}</span>)}
    </div>
    <output aria-label="Answer for this example">{`${windows.length} subarray${windows.length === 1 ? '' : 's'} score below ${k}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the window and totals after this operation.
function StepState({ step }) {
  const windowText = step.l >= 0 && step.r >= 0 ? `window ${step.l}..${step.r}, sum ${step.total}, length ${step.r - step.l + 1}` : 'no window left';
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small aria-label="Window state">{windowText} · count {step.count}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an object with nums and k, for example {JSON.stringify(run.input)}. Output: one count.</p>
    <Windows input={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'score-rule') return <>
    <p>Score = sum × length. For the example with 3 and 1 and k = 8, the pair scores 8, which is not below 8.</p>
    <Windows input={edgeExamples.equality} />
  </>;
  if (id === 'edge-equality') return <Windows input={edgeExamples.equality} />;
  if (id === 'edge-low-threshold') return <Windows input={edgeExamples.lowThreshold} />;
  if (id === 'edge-large-threshold') return <Windows input={edgeExamples.largeThreshold} />;
  if (id === 'edge-single-value') return <Windows input={edgeExamples.single} />;
  if (id === 'edge-all-ones') return <Windows input={edgeExamples.allOnes} />;
  if (id === 'edge-shrink-run') return <Windows input={edgeExamples.shrinkRun} />;
  if (id === 'edge-empty-window') return <>
    <p>Example: each value is at or above the limit, so no window survives at any right end.</p>
    <Windows input={edgeExamples.lowThreshold} />
  </>;
  if (id === 'edge-whole-array') return <>
    <p>Example: with a large limit, the whole array passes its own score test and is counted with every shorter window.</p>
    <Windows input={edgeExamples.largeThreshold} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return <p role="status">{scene.title}: this run has no frame for this step.</p>;
}
