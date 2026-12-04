// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, EDGE_INPUT, IMPLEMENTATION_PHASE } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (active = false) => ({
  fontFamily: 'monospace', width: 28, height: 28, display: 'inline-grid', placeItems: 'center',
  border: active ? '2px solid var(--text)' : '1px solid var(--border)', borderRadius: 6,
  background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)', color: 'var(--text)',
});

// The characters of a string, with an optional highlighted range [from, to].
function Characters({ text, from = -1, to = -1, label }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
    {[...text].map((ch, i) => <span key={i} style={chip(i >= from && i <= to)} data-index={i}>{ch}</span>)}
  </div>;
}

// Example strip: the input, then the answer the trace computes for it.
function ExampleAnswer({ text }) {
  const { result } = buildTrace(text);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Characters text={text} label="Example characters" />
    <output aria-label="Answer for this example">{`${text} needs ${result} move${result === 1 ? '' : 's'}`}</output>
  </div>;
}

// Implementation beat: the state after this frame, drawn from the trace snapshot.
function TraceState({ step }) {
  const { s, l = -1, r = -1, moves = 0 } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {s && <Characters text={s} from={l} to={r} label="Current string" />}
    <small>Moves so far: {moves}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>The input is a JSON object with a string s of X and O. The output is the number of moves.</p>
    {run && <Characters text={run.input} label="Input characters" />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : ''}</output>
  </>;
  if (id === 'convert-rule') return <>
    <p>A move picks three neighbouring characters and turns them into O.</p>
    <ExampleAnswer text={edgeExamples.windowConvertsO} />
  </>;
  if (EDGE_INPUT[id]) return <>
    <p>Example for this edge case:</p>
    <ExampleAnswer text={edgeExamples[EDGE_INPUT[id]]} />
  </>;
  if (IMPLEMENTATION_PHASE[id]) {
    if (beat?.step) return <TraceState step={beat.step} />;
    return <p role="status">This step is not reached for the current input.</p>;
  }
  return null;
}
