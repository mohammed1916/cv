// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, EDGE_SCENES } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function ValueRow({ values, label }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {values.map((value, i) => <span key={i} style={chip}>{value}</span>)}
  </div>;
}

// Trace beat for the implementation scenes: the state after this frame.
function StepState({ step }) {
  const { nums = [], sorted = [], index, groups = [] } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <ValueRow values={nums} label="Current array" />
    {sorted.length > 0 && <ValueRow values={sorted} label="Sorted target" />}
    {index !== undefined && index >= 0 && <small>position {index}</small>}
    <small>{groups.length ? groups.map(g => `{${g.join(', ')}}`).join('  ') : 'no groups yet'}</small>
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
