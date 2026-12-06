// Scenes for the guided story. Pictures are drawn from the same trace the walkthrough uses.
import { edgeRun } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

const cell = { fontFamily: 'monospace', padding: '4px 8px', border: '1px solid var(--border)' }
const hot = { ...cell, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

// The stored rows. The row being rewritten is highlighted, and the output table fills in beside it.
function Rows({ label, rows, marked }) {
  return <table aria-label={label} className="guided-table">
    <thead><tr><th>user_id</th><th>name</th></tr></thead>
    <tbody>{rows.length === 0 ? <tr><td colSpan={2}>empty</td></tr> : rows.map(row => <tr key={row.user_id} data-marked={row.user_id === marked || undefined}>
      <td>{row.user_id}</td><td>{row.name}</td></tr>)}</tbody>
  </table>;
}

// Splits one name into the first letter (uppercased) and the rest (lowercased), so the casing rule is visible.
function CasingSplit({ original }) {
  const first = original[0] ?? ''
  const rest = original.slice(1)
  const fixed = first.toUpperCase() + rest.toLowerCase()
  return <table aria-label={`Casing for ${original}`} style={{ borderCollapse: 'collapse', margin: '8px 0' }}>
    <thead><tr><th>original</th><th>first letter</th><th>remaining letters</th><th>result</th></tr></thead>
    <tbody><tr>
      <td style={cell}>{original}</td>
      <td style={first ? hot : cell}>{first} to {first.toUpperCase()}</td>
      <td style={cell}>{rest === '' ? 'none' : `${rest} to ${rest.toLowerCase()}`}</td>
      <td style={cell}>{fixed}</td>
    </tr></tbody>
  </table>;
}

// Output rows with the name shown as stored and as rewritten, for the examples.
function Rewrite({ input, result }) {
  return <table aria-label="Name rewrite" style={{ borderCollapse: 'collapse' }}>
    <thead><tr><th>user_id</th><th>stored name</th><th>rewritten name</th></tr></thead>
    <tbody>{input.map(row => {
      const out = result.find(item => item.user_id === row.user_id)
      return <tr key={row.user_id}><td style={cell}>{row.user_id}</td><td style={cell}>{row.name}</td><td style={out?.name !== row.name ? hot : cell}>{out?.name}</td></tr>
    })}</tbody>
  </table>;
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = edgeRun(scene.id);
  if (edge) {
    const first = edge.input[0];
    return <>
      <Rewrite input={edge.input} result={edge.result} />
      {first && <CasingSplit original={first.name} />}
      <Rows label="Example output" rows={edge.result} />
    </>;
  }
  if (scene.id.startsWith('phase-')) {
    const step = beat?.step;
    const snapshot = step?.snapshot;
    const markedId = step?.phase === 'transform' ? run.input[snapshot?.index]?.user_id : undefined;
    return <>
      {step?.phase === 'transform' && snapshot?.original && <CasingSplit original={snapshot.original} />}
      {step?.phase === 'order' && <p>Sort key: user_id only. Output ids in order: {(snapshot?.output ?? []).map(row => row.user_id).join(', ')}.</p>}
      <Rows label="Input rows" rows={run.input} marked={markedId} />
      <Rows label="Output so far" rows={snapshot?.output ?? []} />
    </>;
  }
  if (scene.id === 'per-row-rewrite' || scene.id === 'ids-are-keys') {
    const sample = run?.input ?? [];
    return <Rows label="Input rows" rows={sample} />;
  }
  return <Rows label="Input rows" rows={run.input} />;
}
