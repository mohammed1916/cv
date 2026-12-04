// Scenes for the guided story. Edge-case scenes show their authored example; implementation scenes show one trace frame.
import { buildTrace } from './algorithm.js';
import { edgeExamples, EDGE_SCENES, edgeAnswer } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// The example array as chips, with the answer the trace produces for it.
function ExampleRow({ values }) {
  const { result } = buildTrace(values);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Example input">{values.map((v, i) => <span key={i} style={chip}>{v}</span>)}</div>
    <output aria-label="Answer for this example">{`Answer: ${JSON.stringify(result)}`}</output>
  </div>;
}

// Implementation beat: the operation, then the counts and originals after it.
function FrameState({ step }) {
  const { counts = [], original = [], value } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {value !== null && value !== undefined && <small>value {value}</small>}
    <div style={row} aria-label="Counts left">{counts.length ? counts.map(([v, c]) => <span key={v} style={chip}>{v} × {c}</span>) : <em>no values left</em>}</div>
    <div style={row} aria-label="Originals so far">{original.length ? original.map((v, i) => <span key={i} style={chip}>{v}</span>) : <em>no originals yet</em>}</div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of 1 to 20 whole numbers, each from 0 to 100. Output: the originals, or an empty array.</p>
    <ExampleRow values={edgeExamples.chain} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{JSON.stringify(run?.result ?? [])}</output>
  </>;
  if (id === 'pair-rule') return <>
    <p>Each original x needs a partner 2x in the input. Here 2 and 4 pair up, so 2 is an original.</p>
    <ExampleRow values={edgeExamples.chain} />
  </>;
  if (id === 'smallest-rule') return <>
    <p>The smallest remaining value is always an original. Its double is the only partner that can finish the pair.</p>
    <ExampleRow values={edgeExamples.unsorted} />
  </>;
  if (EDGE_SCENES[id]) return <>
    <p>{EDGE_SCENES[id].text}</p>
    <ExampleRow values={edgeExamples[EDGE_SCENES[id].key]} />
    <small aria-label="Expected answer for this example">{`Expected answer: ${JSON.stringify(edgeAnswer(id))}`}</small>
  </>;
  if (beat?.step) return <FrameState step={beat.step} />;
  if (beat?.narration) return <p>{beat.narration}</p>;
  return null;
}
