// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, longestTopRun, EDGE_EXAMPLE } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (top, active) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: top ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
});

// The values as chips, with the largest value highlighted and each run of it labelled.
function ValueStrip({ nums, activeIndex = -1 }) {
  const { top, runs, answer } = longestTopRun(nums);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Values">
      {nums.map((value, i) => <span key={i} style={chip(value === top, i === activeIndex)}>{value}</span>)}
    </div>
    <small>{runs.map(run => `run of ${top} from index ${run.start}, length ${run.length}`).join(' · ')}</small>
    <output aria-label="Answer for this example">{`Longest run of the top value: ${answer}`}</output>
  </div>;
}

const INTUITION_SCENES = new Set(['and-only-drops', 'run-keeps-top', 'smaller-excluded']);

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step, nums }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <ValueStrip nums={nums} activeIndex={step.i} />
    <small>{`best so far: ${step.best}`}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with nums, an array of 1 to 12 integers from 1 to 7. Output: the length of the longest contiguous subarray with the largest possible AND.</p>
    {run?.input?.nums && <ValueStrip nums={run.input.nums} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : ''}</output>
  </>;
  if (id === 'max-rule') return <>
    <p>The largest value is the best possible AND, and only runs of that value reach it.</p>
    <ValueStrip nums={edgeExamples.unique} />
  </>;
  if (EDGE_EXAMPLE[id]) return <>
    <p>Example for this edge case:</p>
    <ValueStrip nums={edgeExamples[EDGE_EXAMPLE[id]]} />
  </>;
  if (INTUITION_SCENES.has(id)) return <>
    <p>In this example the largest value is 7, and its runs are the only candidates.</p>
    <ValueStrip nums={edgeExamples.split} />
  </>;
  if (beat?.step) return <StepState step={beat.step} nums={run.input.nums} />;
  if (id === 'trace-break') return <p role="status">This input has no smaller value after the top, so the break step does not run.</p>;
  return null;
}
