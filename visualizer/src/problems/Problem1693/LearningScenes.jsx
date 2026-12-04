// Scenes for the guided story. Pictures come from the same run that drives the walkthrough.
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

function GroupTable({ groups }) {
  return <table aria-label="Groups" className="guided-table">
    <thead><tr><th>date_id</th><th>make_name</th><th>leads seen</th><th>partners seen</th></tr></thead>
    <tbody>{groups.map(g => <tr key={`${g.date}|${g.make}`}>
      <td>{g.date}</td><td>{g.make}</td><td>{g.leads.join(', ')}</td><td>{g.partners.join(', ')}</td>
    </tr>)}</tbody>
  </table>
}

function OutputTable({ rows }) {
  return <table aria-label="Output" className="guided-table">
    <thead><tr><th>date_id</th><th>make_name</th><th>unique_leads</th><th>unique_partners</th></tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i}><td>{r.date_id}</td><td>{r.make_name}</td><td>{r.unique_leads}</td><td>{r.unique_partners}</td></tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, run, beat }) {
  if (beat?.step) return <>
    <p role="status">{beat.narration}</p>
    <GroupTable groups={beat.step.snapshot.groups} />
  </>

  const example = edgeExamples.find(item => item.id === scene.id)
  if (example) {
    const rows = buildTrace(parseInput(example.input)).result
    return <>
      <p>{beat?.narration}</p>
      <p><strong>{example.label}</strong></p>
      <OutputTable rows={rows} />
    </>
  }

  if (scene.id === 'expected-output' || scene.id === 'req-one-output-row') return <>
    <p>{beat?.narration}</p>
    {run && <OutputTable rows={run.result} />}
  </>

  return <p>{beat?.narration}</p>
}
