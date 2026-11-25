// Candy row with type colours, a scan cursor, the set of distinct types, and the n/2 cap.
const PALETTE = ['#f87171', '#4ade80', '#60a5fa', '#facc15', '#c084fc', '#2dd4bf', '#fb923c', '#a3e635', '#f472b6', '#94a3b8']

const colorOf = type => PALETTE[Math.abs(type) % PALETTE.length]

export default function DistributeCandiesScene({ run, step }) {
  const candies = run.input
  const current = step?.index ?? null
  const types = step?.types ?? []
  const half = step?.half ?? candies.length / 2
  const share = Math.min(types.length / half, 1) * 100

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 16, height: '100%', overflow: 'auto' }}>
      <section aria-label="Candy array">
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>
          Candies (each tile is one candy; the number is its type)
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {candies.map((candy, index) => {
            const isCurrent = index === current
            const isRead = current !== null && index <= current
            return (
              <div key={index} style={{ textAlign: 'center', opacity: isRead ? 1 : 0.5 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: colorOf(candy), color: '#111827', fontWeight: 700, fontFamily: 'monospace',
                  outline: isCurrent ? '3px solid var(--text)' : 'none', outlineOffset: 2,
                }}>{candy}</div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{index}</div>
                {isCurrent && <div style={{ fontSize: 10, fontWeight: 700 }}>scan</div>}
              </div>
            )
          })}
        </div>
      </section>

      <section aria-label="Distinct types">
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
          Set of types: {types.length} distinct (cap n/2 = {half})
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, minHeight: 28 }}>
          {types.map(type => (
            <span key={type} style={{ padding: '2px 8px', borderRadius: 999, background: colorOf(type), color: '#111827', fontFamily: 'monospace', fontSize: 12 }}>{type}</span>
          ))}
        </div>
        <div style={{ height: 10, borderRadius: 5, background: 'var(--surface2)', marginTop: 10, overflow: 'hidden' }} aria-hidden="true">
          <div style={{ width: `${share}%`, height: '100%', background: '#22c55e', transition: 'width 200ms' }} />
        </div>
      </section>

      <div style={{ padding: 12, borderRadius: 6, background: 'var(--surface2)', fontSize: 13 }}>
        {step?.message ?? 'Press Play to begin.'}
      </div>

      {step?.result != null && (
        <div style={{ padding: 16, borderRadius: 6, border: '2px solid #22c55e', textAlign: 'center' }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Maximum distinct types Alice can eat</div>
          <div style={{ fontSize: 24, fontWeight: 700, fontFamily: 'monospace' }}>{step.result}</div>
        </div>
      )}
    </div>
  )
}
