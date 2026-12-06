// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses.
// The activity rows are the input; the groups, order and kept devices come from the frame fields.

// Stage layout for the guided tutorial. The shared wiring reads these ids.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['intuition-earliest'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-group', 'impl-order', 'impl-pick', 'impl-finish'] },
]

// Implementation scenes show the trace frames that match one step of the code.
export const IMPLEMENTATION_FILTERS = {
  'impl-group': frame => frame.phase === 'group',
  'impl-order': frame => frame.phase === 'order',
  'impl-pick': frame => frame.phase === 'pick',
  'impl-finish': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-group': 'Append each row to the list for its player_id. The row keeps its device with its date.',
  'impl-order': 'Sort one player group by event_date, earliest first. The comparison below is the check made for this group.',
  'impl-pick': 'The first row of the sorted group is the earliest activity. Keep its device_id for that player.',
  'impl-finish': 'Sort the kept rows by player_id and return them.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'Each row records one player on one date with the device used that day. The output has one row per player: the device from that player’s earliest row. The device must come from the same row as the date, so the row is kept whole.',
  'intuition-earliest': 'Within one player, the row with the smallest date is the one that decides the answer. Its device is taken from that row, even when another row of the same player has a smaller or larger device_id. The table marks the earliest row of each player.',
}

const TABLE = { borderCollapse: 'collapse', width: '100%', fontSize: 12, margin: '8px 0' }
const CELL = { border: '1px solid var(--border)', padding: '4px 6px', textAlign: 'left' }
const CHIP = { display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 64, padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: 12, background: 'var(--surface)', color: 'var(--text)' }
const HOT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const SOFT = { background: '#d1fae5', color: '#0f172a' }

// The activity rows as a table. The current row is strong, rows of the current player are soft.
function ActivityTable({ rows, current = null, player = null, ordered = null, mark = null }) {
  return <table aria-label="Activity rows" style={TABLE}>
    <thead><tr>{['Row', 'Player', 'Device', 'Event date', 'Place in group'].map(head => <th key={head} style={CELL}>{head}</th>)}</tr></thead>
    <tbody>
      {rows.map((row, index) => {
        const position = ordered ? ordered.indexOf(index) : -1
        const style = index === current || (mark && mark.has(index)) ? HOT : player != null && row.player_id === player ? SOFT : {}
        return <tr key={index} style={style}>
          <td style={CELL}>{index}</td>
          <td style={CELL}>{row.player_id}</td>
          <td style={CELL}>{row.device_id}</td>
          <td style={CELL}>{row.event_date}</td>
          <td style={CELL}>{position < 0 ? '-' : position === 0 ? '1 (device kept)' : position + 1}</td>
        </tr>
      })}
    </tbody>
  </table>
}

// The partition so far: one column per player, with the row indices in input order.
function GroupBoard({ rows, step }) {
  if (!step.groups.length) return <p><em>no groups yet</em></p>
  return <div aria-label="Player groups" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
    {step.groups.map(group => <div key={group.player} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <strong style={{ fontSize: 12 }}>Player {group.player}</strong>
      {group.indices.map(index => <span key={index} style={{ ...CHIP, ...(index === step.rowIndex ? HOT : {}) }}>
        <span>row {index}</span><small>{rows[index].event_date} / device {rows[index].device_id}</small>
      </span>)}
    </div>)}
  </div>
}

// One player group in date order. The first chip is the earliest row.
function OrderedGroup({ rows, step, keepFirst = false }) {
  const ordered = step.ordered ?? []
  return <div aria-label="Ordered group" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }}>
    {ordered.map((index, position) => <span key={index} style={{ ...CHIP, ...(position === 0 && keepFirst ? HOT : {}) }}>
      <span>{rows[index].event_date}</span><small>device {rows[index].device_id}{position === 0 ? (keepFirst ? ' (kept)' : ' (earliest)') : ''}</small>
    </span>)}
  </div>
}

function FinishTable({ result }) {
  if (!result?.length) return <p><em>no players</em></p>
  return <table aria-label="Result rows" style={TABLE}>
    <thead><tr><th style={CELL}>player_id</th><th style={CELL}>device_id</th></tr></thead>
    <tbody>{result.map(entry => <tr key={entry.player_id}><td style={CELL}>{entry.player_id}</td><td style={CELL}>{entry.device_id}</td></tr>)}</tbody>
  </table>
}

// Replay-free helper: the earliest row index of each player, found by one pass over the input.
function earliestRows(rows) {
  const best = new Map()
  rows.forEach((row, index) => {
    const current = best.get(row.player_id)
    if (current === undefined || row.event_date < rows[current].event_date) best.set(row.player_id, index)
  })
  return new Set(best.values())
}

// Narration beats for the guided walkthrough. Implementation scenes get one beat per matching frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const rows = run.input ?? []

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      {id === 'impl-group' && <GroupBoard rows={rows} step={frame} />}
      {id === 'impl-order' && <>
        <OrderedGroup rows={rows} step={frame} />
        {frame.compare && <p>{frame.compare.left.label} {frame.compare.left.value} and {frame.compare.right.label} {frame.compare.right.value}: {frame.compare.verdict}</p>}
      </>}
      {id === 'impl-pick' && <OrderedGroup rows={rows} step={frame} keepFirst />}
      {id === 'impl-finish' && <FinishTable result={frame.result} />}
      <p>{frame.message}</p>
    </li>)}</ol>
  }

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ActivityTable rows={rows} />
    <p>Result: <output>{run.result.length ? `${run.result.length} players` : 'no players'}</output></p>
    <FinishTable result={run.result} />
  </>

  if (id === 'intuition-earliest') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ActivityTable rows={rows} mark={earliestRows(rows)} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
