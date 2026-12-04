// Scene-to-frame mapping for the guided story. Scenes read the trace and the authored examples only.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const column = { display: 'grid', gap: 8, justifyItems: 'center' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// An authored example with its trace answer.
function ExampleCard({ example }) {
  const { rolls, mean, n } = example;
  const trace = buildTrace(example);
  const answer = trace.result.length ? `Missing rolls: [${trace.result.join(', ')}]` : 'No answer: the result is an empty array.';
  return <div style={column}>
    <div style={row}>
      <span style={chip}>rolls [{rolls.join(', ')}]</span>
      <span style={chip}>mean {mean}</span>
      <span style={chip}>n {n}</span>
    </div>
    <small>missing sum {trace.frames[0].snapshot.missing}, allowed {n} to {6 * n}</small>
    <output aria-label="Example answer">{answer}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this step.
function StepState({ step }) {
  const s = step.snapshot ?? {};
  const showValues = s.feasible && (step.phase === 'split' || step.phase === 'done');
  return <div style={column}>
    <p><strong>{step.message}</strong></p>
    <small>total {s.total} · observed {s.observed} · missing {s.missing}</small>
    <small>reachable window {s.n} to {6 * (s.n ?? 0)}</small>
    {showValues && <div aria-label="Missing rolls so far" style={row}>
      {s.values.map((value, index) => <span key={index} style={chip}>{value}</span>)}
    </div>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: observed rolls, the mean, and n, as JSON. Output: the n missing rolls, or an empty array.</p>
    {run && <div style={row}>
      <span style={chip}>rolls [{run.input.rolls.join(', ')}]</span>
      <span style={chip}>mean {run.input.mean}</span>
      <span style={chip}>n {run.input.n}</span>
    </div>}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the input on screen, the answer is:</p>
    <output aria-label="Expected answer">{run ? (run.result.length ? `[${run.result.join(', ')}]` : 'empty array') : ''}</output>
  </>;
  if (id === 'missing-sum-rule') {
    const first = run?.frames[0]?.snapshot;
    return <>
      <p>Total = (observed count + n) × mean. Missing sum = total − observed sum.</p>
      {first && <div style={row}>
        <span style={chip}>total {first.total}</span>
        <span style={chip}>observed {first.observed}</span>
        <span style={chip}>missing {first.missing}</span>
      </div>}
    </>;
  }
  if (id === 'edge-all-ones') return <><p>Example: the missing sum equals n, so every missing roll is one.</p><ExampleCard example={edgeExamples.ones} /></>;
  if (id === 'edge-all-sixes') return <><p>Example: the missing sum equals 6 times n, so every missing roll is six.</p><ExampleCard example={edgeExamples.sixes} /></>;
  if (id === 'edge-mean-too-high') return <><p>Example: the missing sum is above 6 times n, so no answer exists.</p><ExampleCard example={edgeExamples.tooHigh} /></>;
  if (id === 'edge-mean-too-low') return <><p>Example: the missing sum is below n, so no answer exists.</p><ExampleCard example={edgeExamples.tooLow} /></>;
  if (id === 'edge-remainder') return <><p>Example: the sum does not divide evenly, so the first dice take one extra.</p><ExampleCard example={edgeExamples.remainder} /></>;
  if (id === 'edge-single-die') return <><p>Example: with n equal to one, the single missing roll is the whole sum.</p><ExampleCard example={edgeExamples.single} /></>;
  if (id === 'edge-equal-to-mean') return <><p>Example: the missing roll matches the mean.</p><ExampleCard example={edgeExamples.single} /></>;
  if (id === 'edge-single-observed') return <><p>Example: only one roll is observed, so the rest of the total falls to the missing dice.</p><ExampleCard example={edgeExamples.single} /></>;
  if (beat) return <p>{beat.narration}</p>;
  return null;
}
