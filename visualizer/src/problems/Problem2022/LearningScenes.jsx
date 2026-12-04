// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples, edgeScenes } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const cell = { border: '1px solid var(--border)', padding: '2px 8px', fontFamily: 'monospace', textAlign: 'center', color: 'var(--text)' };
const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function GridView({ rows, label }) {
  if (!rows.length) return <output aria-label={label}>empty list</output>;
  return <table aria-label={label} style={{ borderCollapse: 'collapse', color: 'var(--text)', justifySelf: 'center' }}>
    <tbody>{rows.map((row, r) => <tr key={r}>{row.map((value, c) => <td key={c} style={cell}>{value}</td>)}</tr>)}</tbody>
  </table>;
}

function FlatRow({ values, label }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {values.map((value, i) => <span key={i} style={chip}>{value}</span>)}
  </div>;
}

// Trace beat for the implementation scenes: the grid built so far after this operation.
function StepState({ step }) {
  const { original = [], rows = [], r = -1, ok = true } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <FlatRow values={original} label="Flat array" />
    {ok && r >= 0 && <small>row {r} is being copied</small>}
    {ok ? <GridView rows={rows} label="Rows built so far" /> : <em>no rows are built</em>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') {
    const sample = run?.input ?? edgeExamples.tall;
    return <>
      <p>Input: an array of whole numbers and two sizes, m and n. Output: the m by n grid, or an empty list when the sizes do not match.</p>
      <FlatRow values={sample.original} label="Example flat array" />
    </>;
  }
  if (id === 'expected-answer') {
    const result = run?.result ?? buildTrace(edgeExamples.tall).result;
    return <>
      <p>For the current input, the answer is:</p>
      <GridView rows={result} label="Expected answer" />
    </>;
  }
  if (id === 'reshape-rule') {
    const { original, m, n } = edgeExamples.tall;
    return <>
      <p>{`${original.length} values fill a ${m} by ${n} grid exactly, because ${m} times ${n} is ${original.length}.`}</p>
      <FlatRow values={original} label="Flat array" />
      <GridView rows={buildTrace(edgeExamples.tall).result} label="Reshaped grid" />
    </>;
  }
  if (edgeScenes[id]) {
    const example = edgeExamples[edgeScenes[id]];
    return <>
      <p>{`Example: ${example.original.length} values, ${example.m} by ${example.n}.`}</p>
      <FlatRow values={example.original} label="Flat array" />
      <GridView rows={buildTrace(example).result} label="Answer for this example" />
    </>;
  }
  if (id === 'index-mapping') {
    const { original, n } = edgeExamples.tall;
    return <>
      <p>Each position shows its target row and column for n = {n}.</p>
      <div aria-label="Index mapping" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
        {original.map((value, i) => <span key={i} style={chip}>{i} → r{Math.floor(i / n)} c{i % n}</span>)}
      </div>
    </>;
  }
  if (id === 'read-in-order' || id === 'cut-every-n') {
    return <FlatRow values={edgeExamples.tall.original} label="Flat array read in order" />;
  }
  if (IMPLEMENTATION_IDS.includes(id) && beat?.step) return <StepState step={beat.step} />;
  if (IMPLEMENTATION_IDS.includes(id)) return <p role="status">The size does not match, so this step does not run.</p>;
  return null;
}

const IMPLEMENTATION_IDS = ['check-size', 'cut-row', 'return-result'];
