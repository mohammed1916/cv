// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses (run.frames).
// Scene ids are local to this folder; the walkthrough order is wired separately.

const SCENE_TEXT = {
  'input-output': 'The input is a list of employee rows, each with an id, a month number from 1 to 12 and a salary. The answer is one row per employee and month, except each employee\'s latest month, holding the sum of salaries over that month and the two months before it.',
  'window-sum': 'For each row we look only at the same employee. Its window is the current month and the two months before it. Rows that are missing from the window add nothing, so a gap in the months simply reduces the total.',
  'skip-latest': 'The latest recorded month of an employee is never output. The check compares the row\'s month with that employee\'s largest month, and when they match the row is dropped before anything is stored.',
  'store-row': 'When the row is not the latest month, its window sum is stored as the output for that employee and month. Stored rows are kept in the order they were checked.',
  'order-output': 'When every row has been checked, the stored rows are ordered by id ascending, and months descending inside each id. That ordering is the answer the query returns.',
}

const STEP_TITLES = {
  'input-output': 'Input and output',
  'window-sum': 'Sum the three-month window',
  'skip-latest': 'Skip the latest month',
  'store-row': 'Store the window sum',
  'order-output': 'Order and finish',
}

const PHASE_FILTERS = {
  'window-sum': frame => frame.phase === 'window',
  'skip-latest': frame => frame.phase === 'skip_latest',
  'store-row': frame => frame.phase === 'store',
  'order-output': frame => frame.phase === 'sort' || frame.phase === 'done',
}

// Beats for one scene. The frames are the real trace frames, so the picture always matches the code step.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'input-output') {
    return [{ title: scene.title ?? STEP_TITLES[scene.id], narration: SCENE_TEXT[scene.id], frame: run.frames[0] }]
  }
  const filter = PHASE_FILTERS[scene.id]
  if (!filter) return []
  return run.frames
    .filter(filter)
    .map(frame => ({ title: scene.title ?? STEP_TITLES[scene.id], narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
}

const CELL = {
  base: { padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: 12, minWidth: 44, textAlign: 'center' },
  active: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  stored: { background: 'var(--surface)', color: 'var(--text)', fontWeight: 700, borderColor: 'var(--primary)' },
  skipped: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45, textDecoration: 'line-through' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
}

function Row({ label, children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
      <span style={{ fontSize: 12, minWidth: 90, opacity: 0.8 }}>{label}</span>
      {children}
    </div>
  )
}

// Reads only the run (for the source rows) and the current frame (for the window and stored results).
export default function LearningScenes({ scene, run, step }) {
  const frame = step ?? (scene.id === 'input-output' ? run?.frames?.[0] : run?.frames?.find(PHASE_FILTERS[scene.id] ?? (() => false)))
  if (!run || !frame) return null
  const sourceRows = run.input ?? []
  const stored = frame.results ?? []
  const windowRows = frame.windowRows ?? []
  const current = frame.currentRow ?? null
  const isSkipped = frame.phase === 'skip_latest'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: 12, height: '100%', overflow: 'auto' }}>
      <Row label="Source rows">
        {sourceRows.map((row, index) => {
          const isCurrent = index === frame.rowIndex
          const style = isCurrent ? CELL.active : CELL.plain
          return <span key={`src-${index}`} style={{ ...CELL.base, ...style }}>{`#${row.id} m${row.month} $${row.salary}`}</span>
        })}
      </Row>

      {current && (
        <Row label={`Window for #${current.id}`}>
          {windowRows.map((row, index) => (
            <span key={`w-${index}`} style={{ ...CELL.base, ...CELL.plain }}>{`m${row.month} $${row.salary}`}</span>
          ))}
          {frame.sum !== null && (
            <span style={{ ...CELL.base, ...(isSkipped ? CELL.skipped : CELL.active) }}>{`sum $${frame.sum}`}</span>
          )}
          {frame.compare && <span style={{ fontSize: 12 }}>{frame.compare.verdict}</span>}
        </Row>
      )}

      <Row label={`Stored (${stored.length})`}>
        {stored.length === 0 && <span style={{ fontSize: 12, opacity: 0.7 }}>No rows stored yet.</span>}
        {stored.map(record => (
          <span key={`r-${record.id}-${record.month}`} style={{ ...CELL.base, ...CELL.stored }}>{`#${record.id} m${record.month} $${record.salary}`}</span>
        ))}
      </Row>

      <div style={{ fontSize: 12, marginTop: 4 }}>{frame.message}</div>
    </div>
  )
}
