// Scenes for the guided story. Edge cases use authored examples; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, sceneExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function Sequence({ label, values, tags }) {
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <small>{label}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {values.length ? values.map((value, i) => <span key={i} style={chip}>{value}{tags ? <small> · {tags[i]}</small> : null}</span>) : <em>empty</em>}
    </div>
  </div>;
}

// Trace beat for the implementation scenes: the state after this frame.
function FrameState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <Sequence label="Even indices" values={step.evens ?? []} />
    <Sequence label="Odd indices" values={step.odds ?? []} />
    <Sequence label="Result so far" values={step.placed ?? []} />
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const nums = run?.input?.nums ?? [];
  if (id === 'input-output') return <>
    <p>Input: integers given as a JSON array, from 1 to 30 values in the range 1 to 100. Output: the rearranged array.</p>
    <Sequence label="Input" values={nums} tags={nums.map((_, i) => (i % 2 === 0 ? 'even' : 'odd'))} />
    <Sequence label="Output" values={run?.result ?? []} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the expected answer is:</p>
    <output aria-label="Expected answer">{JSON.stringify(run?.result ?? [])}</output>
  </>;
  if (id === 'parity-rule') return <>
    <p>Even indices are 0, 2, 4 and so on. Odd indices are 1, 3, 5 and so on. Even values rise; odd values fall.</p>
    <Sequence label="Current input by index" values={nums} tags={nums.map((_, i) => (i % 2 === 0 ? 'even' : 'odd'))} />
  </>;
  if (sceneExamples[id]) {
    const values = edgeExamples[sceneExamples[id]];
    return <>
      <Sequence label="Example input" values={values} tags={values.map((_, i) => (i % 2 === 0 ? 'even' : 'odd'))} />
      <Sequence label="Example output" values={buildTrace({ nums: values }).result} />
    </>;
  }
  if (id === 'edge-length-limit') return <p role="note">The parser accepts 1 to 30 values. The same steps apply at every size in that range.</p>;
  if (beat?.step) return <FrameState step={beat.step} />;
  return null;
}
