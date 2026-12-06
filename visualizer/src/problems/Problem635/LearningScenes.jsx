// Scenes for the guided story. Every beat carries a real frame from buildTrace, so pictures match the run.
const UNITS = ['Year', 'Month', 'Day', 'Hour', 'Minute', 'Second']
const cut = (stamp, idx) => stamp.split(':').slice(0, idx + 1).join(':')
const cell = { border: '1px solid var(--border)', padding: '4px 8px', fontFamily: 'monospace', color: 'var(--text)', textAlign: 'left' }
const MATCHED = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'

// Scene ids map to the trace phase they illustrate.
const PHASE_OF_SCENE = {
  start: 'start',
  store: 'put',
  put: 'put',
  retrieve: 'retrieve',
  result: 'done',
  done: 'done',
}

const PHASE_NOTE = {
  start: 'The list is empty, so there is nothing to compare yet.',
  put: 'The stamp is stored whole, so a later query can choose any unit.',
  retrieve: 'Only the unit boundary decides the comparison, so finer digits are ignored.',
  done: 'These are the ids the last query returned.',
}

// One beat per trace frame of the matching phase. Scenes without a matching phase get a single text beat.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const phase = PHASE_OF_SCENE[scene.id] ?? scene.phase
  if (!phase) return [{ title: scene.title ?? '', narration: 'This scene has no trace phase to illustrate.' }]
  if (!run) return []
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) {
    return [{ title: scene.title ?? '', narration: 'This input has no operation of this kind, so the scene is skipped in the walkthrough.' }]
  }
  return frames.map(frame => ({
    title: scene.title ?? '',
    narration: `${frame.message} ${PHASE_NOTE[phase]}`,
    frame,
  }))
}

// Stored logs against the query window for one trace frame.
export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? (run ? [...run.frames].reverse().find(f => f.phase === (PHASE_OF_SCENE[scene?.id] ?? scene?.phase)) : null)
  if (!frame) return <p style={{ color: 'var(--text)' }}>No trace frame for this scene.</p>
  const logs = frame.logs || []
  const win = frame.window
  const idx = win ? UNITS.indexOf(win.gran) : -1
  const lo = win ? cut(win.start, idx) : null
  const hi = win ? cut(win.end, idx) : null
  return <>
    {win && <p style={{ color: 'var(--text)' }}>
      Query window: from <code>{lo}</code> to <code>{hi}</code>, compared at {win.gran} granularity.
    </p>}
    {logs.length === 0 && <p style={{ color: 'var(--text)' }}>No logs are stored yet.</p>}
    {logs.length > 0 && <table aria-label="Stored logs for this step" style={{ borderCollapse: 'collapse' }}>
      <thead><tr><th style={cell}>id</th><th style={cell}>stored stamp</th>{win && <th style={cell}>cut to {win.gran}</th>}{win && <th style={cell}>in range</th>}</tr></thead>
      <tbody>{logs.map(([id, ts]) => {
        const cutTs = win ? cut(ts, idx) : null
        const inRange = win ? cutTs >= lo && cutTs <= hi : null
        const matched = frame.matched?.includes(id)
        return <tr key={id} data-log={id} style={{ background: matched ? MATCHED : 'transparent' }}>
          <td style={cell}>{id}</td><td style={cell}>{ts}</td>
          {win && <td style={cell}>{cutTs}</td>}
          {win && <td style={cell}>{inRange ? 'yes' : 'no'}</td>}
        </tr>
      })}</tbody>
    </table>}
    <output aria-label="Current step" style={{ display: 'block', color: 'var(--text)', marginTop: 8 }}>{frame.message}</output>
  </>
}
