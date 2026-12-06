// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, EDGE_SCENES } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function ValueRow({ values, label }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {values.map((value, i) => <span key={i} style={chip}>{value}</span>)}
  </div>;
}

// Trace beat for the implementation scenes: the array, the sorted target and the groups at this frame.
// A position highlight marks the value under the check, and the group that holds it is outlined.
function StepState({ step }) {
  const { nums = [], sorted = [], index = -1, groups = [] } = step.snapshot ?? {};
  const at = index >= 0 ? index : -1;
  const groupOf = value => groups.findIndex(g => g.includes(value));
  const hotGroups = at >= 0 ? new Set([groupOf(nums[at]), groupOf(sorted[at])]) : new Set();
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <ValueRow values={nums.map((v, i) => i === at ? `[${v}]` : v)} label="Current array" />
    {sorted.length > 0 && <ValueRow values={sorted.map((v, i) => i === at ? `[${v}]` : v)} label="Sorted target" />}
    {at >= 0 && <small>position {at}: current {nums[at]}, target {sorted[at]}</small>}
    <div aria-label="Groups" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {groups.length === 0 && <small>no groups yet</small>}
      {groups.map((g, gi) => <span key={gi} style={{
        ...chip, fontWeight: hotGroups.has(gi) ? 700 : 400,
        borderColor: hotGroups.has(gi) ? 'var(--primary)' : 'var(--border)',
      }}>{`{${g.join(', ')}}`}</span>)}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>The array is given as JSON. The visual below is the current input.</p>
    {run && <ValueRow values={run.input} label="Input array" />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? (run.result ? 'true' : 'false') : ''}</output>
  </>;
  if (EDGE_SCENES[id]) {
    const { example, answer } = EDGE_SCENES[id];
    return <>
      <ValueRow values={edgeExamples[example]} label="Teaching example" />
      <output aria-label="Answer for this example">{`Answer: ${answer ? 'true' : 'false'}`}</output>
    </>;
  }
  return null;
}
