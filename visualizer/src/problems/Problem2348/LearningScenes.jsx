// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace frame.
import { countZeroFilled, zeroRuns } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (active = false) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
});
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// The values as chips; zeros are marked so the zero-only runs stand out.
function Values({ nums, activeIndex = -1 }) {
  return <div aria-label="Values" style={row}>
    {nums.map((value, i) => <span key={i} style={chip(i === activeIndex)} data-zero={value === 0 || undefined}>{value}</span>)}
  </div>;
}

// Each zero-only run with its contribution, and the total.
function RunBreakdown({ nums }) {
  const runs = zeroRuns(nums);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Values nums={nums} />
    {runs.length ? <ul aria-label="Zero runs" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 4 }}>
      {runs.map(run => <li key={run.start} style={{ fontFamily: 'monospace' }}>
        run of {run.length} at index {run.start} → {run.contribution} subarray{run.contribution === 1 ? '' : 's'}
      </li>)}
    </ul> : <em>no zero runs</em>}
    <output aria-label="Answer for this example">{`Total: ${countZeroFilled(nums)}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this frame.
function TraceState({ step, nums }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Values nums={nums} activeIndex={step.r} />
    <p><strong>{step.message}</strong></p>
    <small>position {step.r} · run start {step.l >= 0 ? step.l : '-'} · running total {step.count}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an array named nums with 1 to 16 integers from -3 to 3. Output: how many contiguous subarrays contain only zeros.</p>
    <Values nums={run.input.nums} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{`${run.result}`}</output>
  </>;
  if (id === 'zero-rule') return <>
    <p>Only a subarray whose values are all zero counts. The zeros below form one run and the -1 breaks it.</p>
    <Values nums={[0, 0, -1, 0]} activeIndex={-1} />
  </>;
  if (id.startsWith('edge-')) {
    const example = beat?.example ?? [];
    return <>
      <RunBreakdown nums={example} />
    </>;
  }
  if (id === 'count-by-right-end' || id === 'run-length-grows' || id === 'value-breaks-run') return <>
    <Values nums={run.input.nums} />
  </>;
  if (id === 'check-every-pair' || id === 'extend-from-each-start' || id === 'carry-run-length') return <>
    <output aria-label="Answer for the current input">{`Answer for this input: ${countZeroFilled(run.input.nums)}`}</output>
  </>;
  if (id === 'chosen-strategy') return <>
    <Values nums={run.input.nums} />
  </>;
  if (beat?.step) return <>
    <TraceState step={beat.step} nums={run.input.nums} />
    <p role="status">{beat.narration}</p>
  </>;
  return <p role="status">{beat?.narration ?? ''}</p>;
}
