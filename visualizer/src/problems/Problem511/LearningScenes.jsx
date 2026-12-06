// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// The SQL window function is emulated: rows are partitioned by player, each group is sorted by date,
// and only the first row of each group is kept.

export const SCENE_TEXT = {
  'input-output': 'The input is a list of activity rows, each with a player_id, a device_id, an event_date and games_played. The output has one row per player with that player’s earliest event_date as first_login.',
  'expected-answer': 'For each player, the answer is the single row with the smallest event_date. Other rows for the same player, including later sessions on other devices, do not change it.',
  'done': 'Every player group has kept its first row. The kept rows are sorted by player_id and returned.',
}

const IMPLEMENTATION_FILTERS = {
  'impl-partition': frame => frame.phase === 'group' && frame.rowIndex != null,
  'impl-order': frame => frame.phase === 'order',
  'impl-keep': frame => frame.phase === 'pick' && frame.activeLine === 9,
}

const IMPLEMENTATION_TEXT = {
  'impl-partition': 'Each row is appended to the group of its player_id, in input order. A group is a list of row positions, so no row is copied or lost.',
  'impl-order': 'The group is sorted by event_date ascending. The first row after sorting is the earliest activity for that player.',
  'impl-keep': 'The first row of the sorted group is kept as the first login. The later rows of that group are not needed.',
}

// Scene order for the story. Implementation scenes each show one kind of frame from the run.
export const guidedStages = [
  {
    id: 'problem',
    label: 'Problem',
    title: 'Understand the problem',
    scenes: [
      { id: 'input-output', title: 'Input and output' },
      { id: 'expected-answer', title: 'Expected answer' },
    ],
  },
  {
    id: 'implementation',
    label: 'Implementation',
    title: 'Follow the code',
    scenes: [
      { id: 'impl-partition', title: 'Partition rows by player' },
      { id: 'impl-order', title: 'Order each group by date' },
      { id: 'impl-keep', title: 'Keep row 1 of each group' },
      { id: 'done', title: 'Sort and return' },
    ],
  },
]

// One step per matching frame for implementation scenes, one narrated step for the others.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const CELL = { border: '1px solid var(--border)', padding: '3px 6px', fontFamily: 'monospace', fontSize: 12, textAlign: 'left' }
const HOT = { ...CELL, background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const SOFT = { ...CELL, background: 'var(--surface)', color: 'var(--text)' }

// The activity rows as a table. Rows in the group being worked on are shaded; the current row is strongest.
function RowsTable({ rows, groupPlayer, currentIndex, orderOf }) {
  return <table aria-label="Activity rows" style={{ borderCollapse: 'collapse', width: '100%', margin: '8px 0' }}>
    <thead><tr>
      <th style={CELL}>Row</th><th style={CELL}>Player</th><th style={CELL}>Event date</th><th style={CELL}>Order in group</th>
    </tr></thead>
    <tbody>{rows.map((row, index) => {
      const style = index === currentIndex ? HOT : row.player_id === groupPlayer ? { ...SOFT, background: 'var(--surface-muted, #fef3c7)' } : SOFT
      const position = orderOf ? orderOf(index) : -1
      return <tr key={index}>
        <td style={style}>{index}</td>
        <td style={style}>{row.player_id}</td>
        <td style={style}>{row.event_date}</td>
        <td style={style}>{position < 0 ? '–' : position === 0 ? '1 (kept)' : position + 1}</td>
      </tr>
    })}</tbody>
  </table>
}

// Groups as columns: each player and the row positions that have joined it so far.
function Groups({ groups, rows, current }) {
  if (!groups.length) return <p><em>no groups yet</em></p>
  return <div aria-label="Player groups" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
    {groups.map(group => <div key={group.player} style={{ border: '1px solid var(--border)', borderRadius: 6, padding: 6, minWidth: 90 }}>
      <strong>Player {group.player}</strong>
      <div style={{ fontFamily: 'monospace', fontSize: 12 }}>
        {group.indices.map(index => <div key={index} style={group.player === current ? { fontWeight: 700 } : undefined}>row {index}: {rows[index].event_date}</div>)}
      </div>
    </div>)}
  </div>
}

function Outcome({ run }) {
  return <>
    <RowsTable rows={run.input} groupPlayer={null} currentIndex={-1} />
    <p>Result for the current input: <output>{run.result.length ? run.result.map(entry => `player ${entry.player_id} first login ${entry.first_login}`).join('; ') : 'no rows'}</output></p>
  </>
}

function Partition({ frame, run }) {
  return <>
    <RowsTable rows={run.input} groupPlayer={frame.player} currentIndex={frame.rowIndex} />
    <Groups groups={frame.groups} rows={run.input} current={run.input[frame.rowIndex]?.player_id} />
  </>
}

// The group being sorted, with a comparison when the group has two or more rows.
function Order({ frame, run }) {
  const { ordered } = frame
  return <>
    <RowsTable rows={run.input} groupPlayer={frame.player} currentIndex={ordered[0]} orderOf={index => ordered.indexOf(index)} />
    {frame.compare && <p aria-label="Date comparison">
      {frame.compare.left.label} <output>{frame.compare.left.value}</output> {frame.compare.op} {frame.compare.right.label} <output>{frame.compare.right.value}</output>. {frame.compare.verdict}
    </p>}
  </>
}

function Keep({ frame, run }) {
  const first = run.input[frame.rowIndex]
  return <>
    <RowsTable rows={run.input} groupPlayer={frame.player} currentIndex={frame.rowIndex} orderOf={index => frame.ordered.indexOf(index)} />
    <p>Kept for player {frame.player}: <output>{first?.event_date}</output></p>
    <div aria-label="First logins kept so far" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {frame.kept.length === 0 ? <em>none kept yet</em> : frame.kept.map(entry => <span key={entry.player_id} style={HOT}>player {entry.player_id}: {entry.first_login}</span>)}
    </div>
  </>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const frame = beat?.frame

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'expected-answer' || id === 'done') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (!frame) return <p>{beat?.narration ?? scene.title}</p>

  if (id === 'impl-partition') return <>
    <p>{beat.narration}</p>
    <Partition frame={frame} run={run} />
  </>

  if (id === 'impl-order') return <>
    <p>{beat.narration}</p>
    <Order frame={frame} run={run} />
  </>

  if (id === 'impl-keep') return <>
    <p>{beat.narration}</p>
    <Keep frame={frame} run={run} />
  </>

  return <p>{beat?.narration ?? scene.title}</p>
}
