import { buildTrace } from './algorithm.js'
import { EDGE_CASES, PHASE_SCENES, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const ALTERNATIVES = [
  { name: 'Brute force', time: 'O(n²)', space: 'O(1)', note: 'Checks every pair; simplest to write.' },
  { name: 'Sort, then count runs', time: 'O(n log n)', space: 'O(n)', note: 'Groups equal values after sorting.' },
  { name: 'Counting array', time: 'O(n)', space: 'O(100)', note: 'Fast, but relies on the value bound.' },
  { name: 'Count map (chosen)', time: 'O(n) expected', space: 'O(n)', note: 'One pass, no value bound needed.' },
]

// A row of values; the highlighted index is drawn with a heavier border.
function ValueRow({ values, index = null }) {
  return <div role="img" aria-label="Array values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {values.map((v, i) => <div key={i} style={{
      minWidth: 40, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box',
      border: `${i === index ? 2 : 1}px solid ${i === index ? 'var(--text)' : 'var(--border)'}`,
      color: 'var(--text)',
    }}><div>{v}</div><small>{i}</small></div>)}
  </div>;
}

function CountTable({ seen, value }) {
  return <table aria-label="Counts seen" style={{ fontFamily: 'monospace', borderCollapse: 'collapse' }}>
    <thead><tr><th>value</th><th>count so far</th></tr></thead>
    <tbody>{seen.length === 0 ? <tr><td colSpan={2}>empty</td></tr> : seen.map(entry =>
      <tr key={entry.value}><td>{entry.value}{entry.value === value ? ' ←' : ''}</td><td>{entry.count}</td></tr>)}</tbody>
  </table>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;

  if (EDGE_CASES[id]) {
    const { input, answer } = EDGE_CASES[id];
    const trace = buildTrace(input);
    return <>
      <ValueRow values={input} />
      <p>Good pairs for this input: <strong>{trace.result}</strong> (expected {answer}).</p>
    </>;
  }

  if (PHASE_SCENES[id]) {
    // The beat carries the frame it narrates; the snapshot holds the index, value and counts at that moment.
    const step = beat?.step;
    if (!step || !run) return <p>Enter valid input to see this operation.</p>;
    const { index, value, seen, good } = step.snapshot;
    // Before the store phase the table holds only earlier copies, so this value's count is the number of new pairs.
    const earlier = seen.find(entry => entry.value === value)?.count ?? 0;
    const pairLine = step.phase === 'pair' && value !== null
      ? <p>Index {index} pairs with {earlier} earlier {value}{earlier === 1 ? '' : 's'}: adds {earlier}.</p>
      : step.phase === 'store' && value !== null
        ? <p>Count of {value} rises to {earlier + 1}, ready for later indices.</p>
        : null;
    return <>
      <ValueRow values={run.input} index={index} />
      <CountTable seen={seen} value={value} />
      {pairLine}
      <p>Good pairs so far: <strong>{good}</strong></p>
    </>;
  }

  if (id === 'input-output' || id === 'expected-count') {
    return run ? <ValueRow values={run.input} /> : null;
  }

  if (id === 'sum-of-counts' || id === 'running-count' || id === 'count-before-store') {
    return <p><strong>Key idea:</strong> one count per value, read before it grows.</p>;
  }

  if (id === 'brute-force-pairs' || id === 'sort-and-count-runs' || id === 'counting-array') {
    const row = ALTERNATIVES.find(a => a.name.toLowerCase().startsWith(id.split('-')[0]));
    return row ? <p>{row.note}</p> : null;
  }

  if (id === 'chosen-count-map') {
    return <table aria-label="Approaches compared" style={{ fontFamily: 'monospace', borderCollapse: 'collapse' }}>
      <thead><tr><th>Approach</th><th>Time</th><th>Extra space</th></tr></thead>
      <tbody>{ALTERNATIVES.map(a => <tr key={a.name}><td>{a.name}</td><td>{a.time}</td><td>{a.space}</td></tr>)}</tbody>
    </table>;
  }

  return null;
}
