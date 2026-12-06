// Scenes for the guided story. Each requirement edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The values, with the counters the solver ends with for them.
function ValuesRow({ values }) {
  const result = buildTrace({ nums: values });
  const last = result.frames[result.frames.length - 1];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {values.map((v, i) => <span key={i} style={chip}>{v}</span>)}
    </div>
    <small>zero {last.zero} · one {last.one} · two {last.two}</small>
    <output aria-label="Answer for this example">{`Answer: ${result.result}`}</output>
  </div>;
}

const active = { ...chip, background: 'var(--accent, #2563eb)', color: '#fff', borderColor: 'transparent' };

// One scan step: the input with the current index marked, then the three counters with the one this value updates highlighted.
function ScanState({ step, nums }) {
  const stages = [['zero', step.zero], ['one', step.one], ['two', step.two]];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {nums && <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }} aria-label="Input values">
      {nums.map((v, i) => <span key={i} style={i === step.i ? active : chip} aria-current={i === step.i ? 'step' : undefined}>{v}</span>)}
    </div>}
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }} aria-label="Counters">
      {stages.map(([name, count], k) => <span key={name} style={k === step.x ? active : chip}>{name} {count}</span>)}
    </div>
    <small>The highlighted counter is the one value {step.x} updates.</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of 1 to 12 values, each 0, 1 or 2. Output: the count of special subsequences.</p>
    <ValuesRow values={run.input.nums} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'scan') return beat?.step ? <ScanState step={beat.step} nums={run?.input?.nums} /> :<p>No scan step for this input.</p>;
  if (id === 'done') return <output aria-label="Result">{`Answer: ${run.result}`}</output>;
  if (id.startsWith('edge-')) {
    const example = {
      'edge-missing-middle': edgeExamples.missingMiddle,
      'edge-missing-first': edgeExamples.missingFirst,
      'edge-reverse-order': edgeExamples.reverseOrder,
      'edge-minimal-triple': edgeExamples.minimal,
      'edge-long-runs': edgeExamples.longRuns,
      'edge-interleaved': edgeExamples.interleaved,
    }[id];
    return <>
      <p>{beat?.narration}</p>
      {example && <ValuesRow values={example} />}
    </>;
  }
  return <p>{beat?.narration}</p>;
}
