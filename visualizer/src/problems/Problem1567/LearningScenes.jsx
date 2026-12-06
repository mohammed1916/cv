import { buildTrace } from './algorithm'
import { edgeExamples, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const signOf = x => (x === 0 ? '0' : x > 0 ? '+' : '-')

const cellBase = {
  minWidth: 38, textAlign: 'center', fontFamily: 'monospace', padding: '6px 4px', borderRadius: 6,
  border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
}

// Values in a row, each with its sign. The current index is bold; zeros are shown as walls.
function SignRow({ values, at = -1 }) {
  return <div className="guided-learning__pieces" aria-label="Values with signs" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((x, i) => <span key={i} className="guided-learning__piece" data-tone={signOf(x)} style={{
      ...cellBase, fontWeight: i === at ? 700 : 400, outline: i === at ? '2px solid var(--primary)' : 'none',
      textDecoration: x === 0 ? 'underline' : 'none',
    }}>{x}<br /><small>{i}</small></span>)}
  </div>;
}

// The same row, with the two running windows that end at the current index drawn under it.
// pos is the length of the best positive-product subarray ending at index, so cells index-pos+1..index form that subarray.
// neg is the same for negative products. Both are read straight from the frame snapshot.
function Windows({ values, snapshot }) {
  const { index, pos, neg } = snapshot
  if (index === null || index === undefined) return <SignRow values={values} />
  const span = len => Array.from({ length: values.length }, (_, i) => len > 0 && i >= index - len + 1 && i <= index)
  const posCells = span(pos)
  const negCells = span(neg)
  const row = (label, cells, color) => <div style={{ display: 'flex', gap: 4, alignItems: 'center', margin: '4px 0' }}>
    <span style={{ width: 84, fontFamily: 'monospace' }}>{label}</span>
    {values.map((_, i) => <span key={i} style={{ minWidth: 38, height: 10, borderRadius: 4, background: cells[i] ? color : 'transparent', border: cells[i] ? 'none' : '1px dashed var(--border)' }} />)}
  </div>
  return <>
    <SignRow values={values} at={index} />
    {row(`pos = ${pos}`, posCells, 'var(--primary)')}
    {row(`neg = ${neg}`, negCells, 'var(--text)')}
  </>
}

function Lengths({ snapshot }) {
  return <table className="guided-table" aria-label="Running lengths">
    <tbody>
      <tr><th>index</th><td>{snapshot.index ?? '-'}</td></tr>
      <tr><th>pos</th><td>{snapshot.pos}</td></tr>
      <tr><th>neg</th><td>{snapshot.neg}</td></tr>
      <tr><th>best</th><td>{snapshot.best}</td></tr>
    </tbody>
  </table>;
}

// Each scene draws its own picture: edge scenes show their authored input and answer, implementation
// scenes show the running windows for the current beat, and the rest show the input in signs.
export default function LearningScenes({ scene, run, beat }) {
  const edge = edgeExamples[scene.id];
  if (edge) {
    const trace = buildTrace(edge.input);
    return <>
      <p>{edge.label}.</p>
      <SignRow values={edge.input} />
      <p>Answer: <strong>{trace.result}</strong></p>
    </>;
  }
  if (beat?.step?.snapshot) return <>
    <Windows values={run ? run.input : [beat.step.snapshot.x]} snapshot={beat.step.snapshot} />
    <Lengths snapshot={beat.step.snapshot} />
    {beat.step.snapshot.x !== undefined && beat.step.snapshot.x !== null && <p>Current value: {beat.step.snapshot.x}</p>}
  </>;
  if (run) return <SignRow values={run.input} />;
  return null;
}
