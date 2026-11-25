// Unique scene for Problem 375: the dp[lo][hi] table (upper triangle), the current interval,
// the pivot breakdown (left subproblem, guess, right subproblem) and the best cost so far.
// Visual limit: the table is drawn only for n <= 30, where the trace keeps every table snapshot.
export default function GuessNumberIiScene({ run, step }) {
  const n = run.input
  const drawTable = step.table !== null
  const values = new Map((step.table ?? []).map(([lo, hi, value]) => [`${lo},${hi}`, value]))
  const cell = { width: 26, height: 22, textAlign: 'center', fontFamily: 'monospace', fontSize: 11, border: '1px solid var(--border)' }
  const isCurrent = (lo, hi) => step.lo === lo && step.hi === hi
  const isRead = (lo, hi) => step.phase === 'try_pivot' && ((step.lo <= hi && lo === step.lo && hi === step.pivot - 1) || (lo === step.pivot + 1 && hi === step.hi))
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: 8 }}>
      <section aria-label="Interval table">
        <h4 style={{ margin: '0 0 6px', fontSize: 13 }}>dp[lo][hi] (least worst-case cost)</h4>
        {drawTable ? (
          <table style={{ borderCollapse: 'collapse' }}>
            <tbody>
              {Array.from({ length: n }, (_, index) => index + 1).map(lo => <tr key={lo}>
                {Array.from({ length: n }, (_, index) => index + 1).map(hi => {
                  if (hi < lo) return <td key={hi} style={{ ...cell, border: 'none' }} />
                  const value = values.get(`${lo},${hi}`)
                  const background = isCurrent(lo, hi) ? '#fbbf24' : isRead(lo, hi) ? '#bfdbfe' : value !== undefined ? '#dcfce7' : 'var(--surface)'
                  return <td key={hi} style={{ ...cell, background }} aria-label={`dp ${lo} ${hi} ${value ?? 'not yet'}`}>{value ?? ''}</td>
                })}
              </tr>)}
            </tbody>
          </table>
        ) : <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>Table hidden for n above 30 (visual limit). Current interval: [{step.lo}, {step.hi}].</p>}
        <div style={{ display: 'flex', gap: 12, fontSize: 11, marginTop: 6 }}>
          <span><i style={{ display: 'inline-block', width: 10, height: 10, background: '#fbbf24' }} /> current interval</span>
          <span><i style={{ display: 'inline-block', width: 10, height: 10, background: '#bfdbfe' }} /> subproblem read</span>
          <span><i style={{ display: 'inline-block', width: 10, height: 10, background: '#dcfce7' }} /> written</span>
        </div>
      </section>

      <section aria-label="Pivot breakdown" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
        <div style={{ padding: 8, textAlign: 'center', border: '1px solid var(--border)', borderRadius: 6 }}>
          <div style={{ fontSize: 11 }}>left [{step.lo}, {step.pivot == null ? '-' : step.pivot - 1}]</div>
          <b>{step.left ?? '-'}</b>
        </div>
        <div style={{ padding: 8, textAlign: 'center', border: '2px solid #d97706', borderRadius: 6 }}>
          <div style={{ fontSize: 11 }}>guess</div>
          <b>{step.pivot ?? '-'}</b>
        </div>
        <div style={{ padding: 8, textAlign: 'center', border: '1px solid var(--border)', borderRadius: 6 }}>
          <div style={{ fontSize: 11 }}>right [{step.pivot == null ? '-' : step.pivot + 1}, {step.hi}]</div>
          <b>{step.right ?? '-'}</b>
        </div>
      </section>

      <section aria-label="Best so far" style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'monospace', fontSize: 12 }}>
        <span>cost = {step.cost ?? '-'}</span>
        <span>best = {step.best === Infinity ? '∞' : (step.best ?? '-')}</span>
        <span>best guess = {step.bestPivot ?? '-'}</span>
        <span>n = {n}</span>
      </section>
    </div>
  )
}
