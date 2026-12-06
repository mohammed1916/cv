// Scenes for the guided story. Edge-case scenes show their authored example; implementation scenes draw the count map from one trace frame.
import { buildTrace } from './algorithm.js';
import { edgeExamples, EDGE_SCENES, edgeAnswer } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const hotChip = { ...chip, fontWeight: 700, background: 'var(--primary)', color: 'var(--on-primary, #fff)' };
const missChip = { ...chip, borderStyle: 'dashed', color: 'var(--text-muted, var(--text))' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', alignItems: 'center' };

// The example array as chips, with the answer the trace produces for it.
function ExampleRow({ values }) {
  const { result } = buildTrace(values);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Example input">{values.map((v, i) => <span key={i} style={chip}>{v}</span>)}</div>
    <output aria-label="Answer for this example">{`Answer: ${JSON.stringify(result)}`}</output>
  </div>;
}

// Pairing diagram: each original points to its double. Used by the pair-rule scene.
function PairDiagram({ pairs }) {
  return <div aria-label="Pairs" style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    {pairs.map(([a, b], i) => <div key={i} style={row}>
      <span style={hotChip}>{a}</span><span aria-hidden="true">→ doubled →</span><span style={chip}>{b}</span>
    </div>)}
  </div>;
}

// Count map for one frame: the value being handled and its double are highlighted; a double with count 0 is shown as missing.
function CountMap({ counts, value }) {
  const lookup = new Map(counts);
  const shown = new Set(counts.map(([v]) => v));
  if (value !== null && value !== undefined) { shown.add(value); shown.add(2 * value); }
  const keys = [...shown].sort((a, b) => a - b);
  if (!keys.length) return <em>no values left</em>;
  return <div style={row} aria-label="Counts left">{keys.map(v => {
    const c = lookup.get(v) ?? 0;
    const isValue = v === value;
    const isDouble = value !== null && value !== undefined && v === 2 * value;
    const style = isValue ? hotChip : isDouble ? { ...chip, borderColor: 'var(--primary)' } : c === 0 ? missChip : chip;
    return <span key={v} style={style}>{v} × {c}{isDouble ? ' (double)' : ''}</span>;
  })}</div>;
}

// Implementation beat: the operation, then the count map and the originals after it.
function FrameState({ step }) {
  const { counts = [], original = [], value } = step.snapshot ?? {};
  const hasValue = value !== null && value !== undefined;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {hasValue && <small>{`Smallest unmatched ${value}; its double ${2 * value}`}</small>}
    <CountMap counts={counts} value={hasValue ? value : null} />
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
    <PairDiagram pairs={[[2, 4], [4, 8]]} />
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
