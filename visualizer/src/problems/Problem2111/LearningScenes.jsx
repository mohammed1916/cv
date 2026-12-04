// Scenes for the guided story. Requirement scenes show an authored example; implementation scenes show the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, edgeScenes } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// The chains of an example: each residue class with its values, shown in order.
function ChainRows({ arr, k }) {
  const classes = Array.from({ length: Math.min(k, arr.length) }, (_, start) => ({
    start,
    values: arr.filter((_, i) => i % k === start),
  }));
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }} aria-label="Chains by residue">
    {classes.map(chain => <div key={chain.start} style={row}>
      <small>class {chain.start}</small>
      {chain.values.map((value, i) => <span key={i} style={chip}>{value}</span>)}
    </div>)}
  </div>;
}

function ExampleView({ example }) {
  const { arr, k, answer } = example;
  const result = buildTrace({ arr, k }).result;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>arr = [{arr.join(', ')}], k = {k}</small>
    <ChainRows arr={arr} k={k} />
    <output aria-label="Answer for this example">{`Changes needed: ${result}${result === answer ? '' : ` (expected ${answer})`}`}</output>
  </div>;
}

// Trace beat: the tails after this operation, with the message from the frame.
function StepState({ step }) {
  const tails = step.tails ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>class {step.group >= 0 ? step.group : '–'} · changes so far {step.operations}</small>
    <div style={row} aria-label="Tails of the kept values">
      {tails.length ? tails.map((value, i) => <span key={i} style={{ ...chip, outline: i === step.lo ? '2px solid var(--text)' : 'none' }}>{value}</span>) : <em>no tails yet</em>}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (edgeScenes[id]) return <ExampleView example={edgeExamples[edgeScenes[id]]} />;
  if (id === 'change-rule') return <>
    <p>Positions i and i + k must stay in order, so each remainder class is a separate chain.</p>
    <ExampleView example={edgeExamples.twoClasses} />
  </>;
  if (id === 'input-output' && run) return <>
    <p>Input: a JSON object with arr and k. Output: the fewest changed values.</p>
    <ChainRows arr={run.input.arr} k={run.input.k} />
  </>;
  if (id === 'expected-answer' && run) return <output aria-label="Expected answer">{`Changes needed: ${run.result}`}</output>;
  return <p>{beat?.narration}</p>;
}
