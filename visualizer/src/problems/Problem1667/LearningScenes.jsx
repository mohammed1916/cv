// Scenes for the guided story. Pictures are drawn from the same trace the walkthrough uses.
import { edgeRun } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

function Rows({ label, rows, marked }) {
  return <table aria-label={label} className="guided-table">
    <thead><tr><th>user_id</th><th>name</th></tr></thead>
    <tbody>{rows.length === 0 ? <tr><td colSpan={2}>empty</td></tr> : rows.map(row => <tr key={row.user_id} data-marked={row.user_id === marked || undefined}>
      <td>{row.user_id}</td><td>{row.name}</td></tr>)}</tbody>
  </table>;
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = edgeRun(scene.id);
  if (edge) return <>
    <Rows label="Example input" rows={edge.input} />
    <Rows label="Example output" rows={edge.result} />
  </>;
  if (scene.id.startsWith('phase-')) {
    const snapshot = beat?.step?.snapshot;
    return <>
      <Rows label="Input rows" rows={run.input} marked={beat?.step?.phase === 'transform' ? run.input[snapshot?.index]?.user_id : undefined} />
      <Rows label="Output so far" rows={snapshot?.output ?? []} />
    </>;
  }
  return <Rows label="Input rows" rows={run.input} />;
}
