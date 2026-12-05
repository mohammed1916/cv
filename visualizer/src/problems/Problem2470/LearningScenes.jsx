// Scenes for the guided story. Implementation scenes draw from the trace frame; the rest use authored examples.
import { edgeExamples, edgeSceneExample, matchingSpans, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = active => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
});

// The values of one input, the k they are compared with, and how many subarrays reach an LCM of k.
function Example({ input }) {
  const count = matchingSpans(input).length;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label="Values" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {input.nums.map((value, i) => <span key={i} style={chip(false)}>{i}: {value}</span>)}
    </div>
    <small>k = {input.k}</small>
    <output aria-label="Matching subarrays">{`${count} subarray${count === 1 ? '' : 's'} with LCM ${input.k}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the window and the LCM after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.l >= 0 && <small>positions {step.l} to {step.r} · LCM {step.lcm}</small>}
    <output aria-label="Count so far">{`count ${step.count}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an object with nums and k, given as JSON. Output: one count.</p>
    <Example input={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{String(run.result)}</output>
  </>;
  if (id === 'subarray-rule') return <>
    <p>A subarray counts only when its LCM is exactly k.</p>
    <Example input={run.input} />
  </>;
  if (id in edgeSceneExample) return <Example input={edgeExamples[edgeSceneExample[id]]} />;
  if (id === 'edge-empty-input') return <p role="note">An empty list is rejected by the input check, so no count is shown.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.narration) return <p role="status">{beat.narration}</p>;
  return null;
}
