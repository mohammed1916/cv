// Guided story scenes for Problem 183. Every picture reads the frames that buildTrace produced for the current run,
// so the drawing matches the SQL line the walkthrough is describing.

// Each scene id is one SQL clause, taken from the phases in algorithm.js.
const PHASE_FOR_SCENE = {
  'from-customers': 'load',
  'left-join': 'join',
  'null-filter': 'filter',
  'select-names': 'done',
}

// One beat per frame of the matching phase. The frame's own message and reason become the narration.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_FOR_SCENE[scene.id]
  if (!phase) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

const STATUS_LABEL = {
  pending: 'not yet',
  checking: 'joining',
  excluded: 'has order',
  kept: 'NULL order: kept',
}

const STATUS_STYLE = {
  pending: { color: 'var(--text-muted)' },
  checking: { background: '#dbeafe', color: '#0f172a' },
  excluded: { color: 'var(--text-muted)' },
  kept: { background: '#f0fdf4', color: '#0f172a', fontWeight: 700 },
}

// The Customers rows as they stand in this frame. The current row is outlined.
function CustomersTable({ frame }) {
  return <table aria-label="Customers table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
    <thead><tr><th style={cell}>id</th><th style={cell}>name</th><th style={cell}>orders matched</th><th style={cell}>state</th></tr></thead>
    <tbody>
      {frame.rows.map((row, index) => <tr key={row.id} style={{ ...STATUS_STYLE[row.status], outline: index === frame.current ? '2px solid #0ea5e9' : 'none' }}>
        <td style={cell}>{row.id}</td>
        <td style={cell}>{row.name}</td>
        <td style={cell}>{row.orderCount}</td>
        <td style={cell}>{STATUS_LABEL[row.status]}</td>
      </tr>)}
    </tbody>
  </table>
}

const cell = { border: '1px solid var(--border)', padding: '4px 6px', textAlign: 'left' }

const chip = { padding: '4px 8px', borderRadius: 4, fontSize: 12, border: '1px solid #0ea5e9', background: '#dbeafe', color: '#1e40af' }
const nullChip = { padding: '4px 8px', borderRadius: 4, fontSize: 12, border: '1px dashed var(--border)' }
const keptChip = { padding: '4px 8px', borderRadius: 4, fontSize: 12, border: '1px solid #86efac', background: '#f0fdf4', color: '#15803d', fontWeight: 700 }

// The order side of the join for the current row: its matched orders, or NULL when there are none.
function OrderSide({ frame }) {
  if (frame.current < 0) return <p><em>No row is selected in this step.</em></p>
  if (!frame.matchedOrderIds.length) return <p><span style={nullChip}>NULL (o.id IS NULL)</span></p>
  return <p style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {frame.matchedOrderIds.map(id => <span key={id} style={chip}>order {id}</span>)}
  </p>
}

// The rows kept so far by the WHERE filter, in table order.
function KeptList({ frame, total }) {
  return <div aria-label="Kept customers" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', minHeight: 28 }}>
    {frame.kept.length === 0 ? <em>none kept yet</em>
      : frame.kept.map(name => <span key={name} style={keptChip}>{name}</span>)}
    <small style={{ alignSelf: 'center', color: 'var(--text-muted)' }}>{frame.kept.length} of {total} shown</small>
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const phase = PHASE_FOR_SCENE[scene.id]
  if (!phase) return null
  const frame = beat?.frame ?? run.frames.find(f => f.phase === phase)
  if (!frame) return <p>This clause does not run for the current input.</p>

  if (phase === 'load') return <>
    <p>{frame.message}</p>
    <CustomersTable frame={frame} />
  </>

  if (phase === 'join') return <>
    <p>{frame.message}</p>
    <CustomersTable frame={frame} />
    <h4 style={{ margin: '8px 0 4px', fontSize: 12 }}>Order side of the current row</h4>
    <OrderSide frame={frame} />
    {frame.compare && <p><output>{frame.compare.left.label}: {frame.compare.left.value}</output> {frame.compare.verdict}</p>}
  </>

  if (phase === 'filter') return <>
    <p>{frame.message}</p>
    <CustomersTable frame={frame} />
    <KeptList frame={frame} total={run.result.length} />
  </>

  return <>
    <p>{frame.message}</p>
    <KeptList frame={frame} total={run.result.length} />
  </>
}
