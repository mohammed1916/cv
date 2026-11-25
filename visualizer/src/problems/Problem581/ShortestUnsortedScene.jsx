// Two-pass view: the array with the left-to-right and right-to-left scans shaded, the candidate span,
// the running extremes and the final length. Reads only the current frame and the run.
const TILE = { candidate: ['#7f1d1d', '#ef4444'], current: ['#fde68a', '#f59e0b'], right: ['#0c2340', '#38bdf8'], left: ['#2d1b4e', '#a78bfa'], plain: ['var(--code-bg)', 'var(--text-muted)'] }

function inRange(range, index) {
  return range !== null && range !== undefined && index >= range.from && index <= range.to
}

function tileRole(step, index, n) {
  if (step.right !== -1 && step.left !== n && index >= step.left && index <= step.right) return 'candidate'
  if (step.currentIndex === index) return 'current'
  if (inRange(step.rightPass, index)) return 'right'
  if (inRange(step.leftPass, index)) return 'left'
  return 'plain'
}

const LEGEND = [
  ['candidate', 'In the span that needs sorting'],
  ['current', 'Index being checked'],
  ['right', 'Scanned in the left-to-right pass'],
  ['left', 'Scanned in the right-to-left pass'],
]

export default function ShortestUnsortedScene({ run, step }) {
  const values = step?.values ?? run?.input ?? []
  const n = values.length
  const phaseName = (step?.phase ?? 'init').replace(/_/g, ' ')
  const show = value => (value === null || value === undefined ? '—' : value)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: 14, height: '100%', overflow: 'auto' }}>
      <div>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Array</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, padding: 10, borderRadius: 6, border: '1px solid var(--text-muted)', background: 'var(--surface2)' }}>
          {values.map((value, index) => {
            const role = step ? tileRole(step, index, n) : 'plain'
            const [bg, border] = TILE[role]
            return (
              <div key={`tile-${index}`} style={{
                minWidth: 42, height: 40, padding: '0 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                borderRadius: 4, border: `2px solid ${border}`, background: bg, fontFamily: 'monospace', fontSize: 12, fontWeight: 600,
              }}>
                <span>{value}</span>
                <span style={{ fontSize: 9, opacity: 0.7 }}>[{index}]</span>
              </div>
            )
          })}
        </div>
        <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 12px', listStyle: 'none', padding: 0, margin: '8px 0 0', fontSize: 11 }}>
          {LEGEND.map(([role, label]) => (
            <li key={role} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 12, height: 12, borderRadius: 2, border: `2px solid ${TILE[role][1]}`, background: TILE[role][0] }} />
              {label}
            </li>
          ))}
        </ul>
      </div>

      <div style={{ padding: 10, borderRadius: 6, border: '2px solid #a78bfa', background: 'var(--surface2)' }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: '#7e56f8' }}>Phase</div>
        <div style={{ fontFamily: 'monospace', fontWeight: 600, textTransform: 'uppercase' }}>{phaseName}</div>
        {step?.message && <div style={{ fontSize: 12, marginTop: 4 }}>{step.message}</div>}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, padding: 10, borderRadius: 6, border: '1px solid var(--text-muted)', background: 'var(--surface2)' }}>
        <div><div style={{ fontSize: 11, color: '#627794' }}>Left index</div><div style={{ fontFamily: 'monospace', fontSize: 16, fontWeight: 700 }}>{step && step.left !== n ? step.left : '—'}</div></div>
        <div><div style={{ fontSize: 11, color: '#627794' }}>Right index</div><div style={{ fontFamily: 'monospace', fontSize: 16, fontWeight: 700 }}>{step && step.right !== -1 ? step.right : '—'}</div></div>
        <div><div style={{ fontSize: 11, color: '#627794' }}>Running max (left pass)</div><div style={{ fontFamily: 'monospace', fontSize: 16, fontWeight: 700 }}>{show(step?.maxSoFar)}</div></div>
        <div><div style={{ fontSize: 11, color: '#627794' }}>Running min (right pass)</div><div style={{ fontFamily: 'monospace', fontSize: 16, fontWeight: 700 }}>{show(step?.minSoFar)}</div></div>
      </div>

      {step?.done && (
        <div style={{ padding: 14, borderRadius: 6, border: '2px solid #22c55e', textAlign: 'center', background: 'var(--surface2)' }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Length</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: '#178740' }}>{step.result}</div>
          {step.result > 0 && <div style={{ fontSize: 11, color: '#627794' }}>Subarray [{step.left}, {step.right}] needs sorting</div>}
        </div>
      )}
    </div>
  )
}
