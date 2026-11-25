// Unique scene for Problem 374: the number line from 1 to n with the live [left, right] range,
// the current guess marker, and the oracle response. It reads only the frame it is given.
export default function GuessNumberScene({ run, step }) {
  const n = run.input.n
  const pct = value => `${((value - 1) / Math.max(1, n - 1)) * 100}%`
  const hasRange = step.left <= step.right
  const box = { padding: 10, borderRadius: 6, border: '2px solid var(--border)', background: 'var(--surface)', textAlign: 'center' }
  const response = step.response === 0 ? 'EQUAL: found' : step.response === 1 ? 'HIGHER: pick is above the guess'
    : step.response === -1 ? 'LOWER: pick is below the guess' : 'no guess yet'
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 8 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
        <div style={{ ...box, background: '#dbeafe' }}><div style={{ fontSize: 11 }}>left</div><b>{step.left}</b></div>
        <div style={{ ...box, background: '#fef3c7' }}><div style={{ fontSize: 11 }}>guess (mid)</div><b>{step.mid ?? '-'}</b></div>
        <div style={{ ...box, background: '#dbeafe' }}><div style={{ fontSize: 11 }}>right</div><b>{step.right}</b></div>
      </div>
      <section aria-label="Number line">
        <div style={{ fontSize: 12, marginBottom: 6 }}>Numbers 1 to {n}</div>
        <div style={{ position: 'relative', height: 16, borderRadius: 4, background: 'var(--surface2)' }}>
          {hasRange && <div style={{
            position: 'absolute', top: 0, bottom: 0, left: pct(step.left), right: `${100 - (step.right / n) * 100}%`,
            background: '#60a5fa', borderRadius: 4,
          }} />}
          {step.mid !== null && <div aria-label={`guess ${step.mid}`} style={{
            position: 'absolute', top: -4, width: 8, height: 24, left: `calc(${pct(step.mid)} - 4px)`,
            background: '#d97706', borderRadius: 2,
          }} />}
        </div>
        <div style={{ fontSize: 11, marginTop: 6, color: 'var(--text-muted)' }}>
          {hasRange ? `Search space: ${step.right - step.left + 1} numbers [${step.left}, ${step.right}]` : 'Search space is empty.'}
        </div>
      </section>
      <section aria-label="Oracle response" style={{ ...box, textAlign: 'left', fontFamily: 'monospace', fontSize: 12 }}>
        <div>Oracle response: {response}</div>
        <div style={{ color: 'var(--text-muted)', marginTop: 4 }}>Calls so far: {step.calls}</div>
      </section>
    </div>
  )
}
