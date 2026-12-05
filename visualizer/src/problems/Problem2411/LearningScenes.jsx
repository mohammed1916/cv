// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples, edgeSceneExample } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The array with the answer for each start index, from the same trace the visualizer runs.
function Example({ nums, label }) {
  const { result } = buildTrace({ nums });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {nums.map((value, index) => <span key={index} style={chip}>{index}: {value}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Lengths for each start: ${result.join(', ')}`}</output>
  </div>;
}

// Implementation beat: the nearest-index table and answers after this scan step.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <table aria-label="Nearest index of each bit">
      <thead><tr>{step.nearest.map((_, bit) => <th key={bit} scope="col">{`bit ${bit}`}</th>)}</tr></thead>
      <tbody><tr>{step.nearest.map((value, bit) => <td key={bit}>{value}</td>)}</tr></tbody>
    </table>
    <output aria-label="Answers so far">{`answers ${step.answer.join(', ')}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: an array nums of 1 to 10 integers, each from 0 to 15. Output: one length per start index.</p>
    <Example nums={run.input.nums} label="Input array" />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is the list of lengths below, one per start.</p>
    <output aria-label="Expected answer">{buildTrace({ nums: run.input.nums }).result.join(', ')}</output>
  </>;
  if (id === 'or-grows') return <>
    <p>Moving the right end outward can only add bits to a subarray's OR, never remove them.</p>
    <Example nums={edgeExamples.nearestRepeat} label="Example for growing windows" />
  </>;
  if (edgeSceneExample[id]) return <>
    <p>{`Edge case: ${scene.title.replace(/^Edge case: /, '')}.`}</p>
    <Example nums={edgeExamples[edgeSceneExample[id]]} label="Edge-case example" />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
