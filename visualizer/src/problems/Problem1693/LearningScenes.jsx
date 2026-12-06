// Scenes for the guided story. Pictures come from the same run that drives the walkthrough.
import { buildTrace, parseInput } from './algorithm.js'
import { edgeExamples } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

const chip = (hot) => ({
  display: 'inline-block', minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '3px 6px', margin: 2,
  borderRadius: 6, border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
  background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
})

// The sale row being read, one field per box. The field that feeds each set is highlighted.
function SaleRow({ row, feeds }) {
  if (!row) return null
  const fields = [['date_id', row.date_id], ['make_name', row.make_name], ['lead_id', row.lead_id], ['partner_id', row.partner_id]]
  return <div aria-label="Sale row" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {fields.map(([name, value]) => <span key={name} style={{ ...chip(feeds === name), minWidth: 0 }}>
      <small>{name}</small>&nbsp;<strong>{String(value)}</strong>
    </span>)}
  </div>
}

// One card per (date_id, make_name) group. Its lead set and partner set are drawn as chips.
// The current group is outlined, and the value added by this row is highlighted.
function GroupCards({ groups, current, lead, partner, showNew }) {
  if (!groups.length) return <small>No groups yet.</small>
  return <div aria-label="Groups" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '8px 0' }}>
    {groups.map(g => {
      const key = `${g.date}|${g.make}`
      const isCurrent = key === current
      return <div key={key} style={{
        border: isCurrent ? '2px solid var(--primary)' : '1px solid var(--border)', borderRadius: 8, padding: 8, minWidth: 180,
      }}>
        <div style={{ fontFamily: 'monospace' }}><strong>{g.date}</strong> · {g.make}</div>
        <div><small>unique leads ({g.leads.length})</small></div>
        <div>{g.leads.map(v => <span key={v} style={chip(showNew && isCurrent && v === lead)}>{v}</span>)}</div>
        <div><small>unique partners ({g.partners.length})</small></div>
        <div>{g.partners.map(v => <span key={v} style={chip(showNew && isCurrent && v === partner)}>{v}</span>)}</div>
      </div>
    })}
  </div>
}

function OutputTable({ rows }) {
  return <table aria-label="Output" className="guided-table">
    <thead><tr><th>date_id</th><th>make_name</th><th>unique_leads</th><th>unique_partners</th></tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i}><td>{r.date_id}</td><td>{r.make_name}</td><td>{r.unique_leads}</td><td>{r.unique_partners}</td></tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, run, beat }) {
  if (beat?.step) {
    const step = beat.step
    const row = step.index >= 0 ? run?.input?.[step.index] : null
    const groups = step.snapshot.groups
    const current = step.snapshot.current
    const feeds = step.phase === 'aggregate' ? 'lead_id' : step.phase === 'from' ? null : null
    return <>
      <p role="status">{beat.narration}</p>
      <SaleRow row={row} feeds={step.phase === 'aggregate' ? 'lead_id' : null} />
      {step.phase === 'done'
        ? <OutputTable rows={step.snapshot.result} />
        : <GroupCards groups={groups} current={current} lead={row?.lead_id} partner={row?.partner_id} showNew={step.phase === 'aggregate'} />}
      {feeds && <small>Highlighted: the value this row adds to its group.</small>}
    </>
  }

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
