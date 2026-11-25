// Unique scene for Problem 376: the original array with the wiggle points marked in order,
// the compared pair, and the up/down counters. It reads only the frame it is given.
// Visual limit: element tiles are drawn for arrays of up to 40 values; longer arrays show counts only.
const TILE_LIMIT = 40

export default function WiggleSubsequenceScene({ run, step }) {
  const nums = run.input
  const drawTiles = nums.length <= TILE_LIMIT
  const order = new Map(step.selected.map((index, position) => [index, position + 1]))
  const tile = { minWidth: 36, padding: '6px 8px', textAlign: 'center', borderRadius: 4, fontFamily: 'monospace', fontSize: 12, border: '2px solid var(--border)' }
  const panel = { padding: 10, borderRadius: 6, background: 'var(--surface)', fontSize: 12 }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: 8 }}>
      <section aria-label="Original array" style={panel}>
        <div style={{ fontWeight: 600, marginBottom: 6 }}>Array (wiggle points numbered in order)</div>
        {drawTiles ? (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {nums.map((value, index) => {
              const selected = order.has(index)
              const comparing = step.index !== null && (index === step.index || index === step.index - 1)
              return <div key={index} style={{
                ...tile,
                borderColor: index === step.index ? '#2563eb' : selected ? '#16a34a' : 'var(--border)',
                background: comparing ? '#dbeafe' : selected ? '#dcfce7' : 'var(--surface2)',
              }} aria-label={`index ${index} value ${value}${selected ? ` wiggle point ${order.get(index)}` : ''}`}>
                <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>{index}</div>
                {value}
                {selected && <div style={{ fontSize: 9, color: '#15803d' }}>#{order.get(index)}</div>}
              </div>
            })}
          </div>
        ) : <p style={{ margin: 0, color: 'var(--text-muted)' }}>{nums.length} values; tiles hidden above {TILE_LIMIT} (visual limit).</p>}
      </section>

      <section aria-label="Wiggle state" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
        <div style={{ ...panel, textAlign: 'center', background: '#dcfce7' }}><div>up (ends in a rise)</div><b>{step.up}</b></div>
        <div style={{ ...panel, textAlign: 'center', background: '#fee2e2' }}><div>down (ends in a fall)</div><b>{step.down}</b></div>
        <div style={{ ...panel, textAlign: 'center' }}><div>points chosen</div><b>{step.selected.length}</b></div>
      </section>

      <section aria-label="Step message" style={{ ...panel, fontFamily: 'monospace' }}>
        {step.message}
        {step.result !== null && <div style={{ fontWeight: 700, marginTop: 6 }}>Result: {step.result}</div>}
      </section>
    </div>
  )
}
