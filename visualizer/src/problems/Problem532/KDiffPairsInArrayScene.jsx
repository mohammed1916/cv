// The distinct values sit in a frequency strip. The value being checked is amber, its partner value + k is blue,
// values already checked are dimmed, and each unique pair found is listed as it appears.
export default function KDiffPairsInArrayScene({ step }) {
  if (!step || !step.nums) return null
  const { counts, checked, value, target, pairs, k } = step
  const countOf = new Map(counts)
  const checkedSet = new Set(checked)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 16 }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Input values (k = {k})</div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {step.nums.map((num, index) => (
            <span key={`num-${index}`} style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid #cbd5e1', fontFamily: 'monospace', fontSize: 13, opacity: 0.8 }}>{num}</span>
          ))}
        </div>
      </div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Frequency table (distinct values)</div>
        {counts.length === 0 && <span style={{ fontSize: 12, opacity: 0.7 }}>Not built yet</span>}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {counts.map(([num]) => {
            const isValue = value === num
            const isTarget = target !== null && target === num && target !== value
            const done = checkedSet.has(num)
            return (
              <div key={`freq-${num}`} style={{ textAlign: 'center', minWidth: 56, padding: '6px 8px', borderRadius: 6,
                border: `2px solid ${isValue ? '#f59e0b' : isTarget ? '#0284c7' : '#cbd5e1'}`,
                background: isValue ? '#fef3c7' : isTarget ? '#e0f2fe' : 'transparent', opacity: done && !isValue ? 0.55 : 1 }}>
                <div style={{ fontFamily: 'monospace', fontWeight: 700 }}>{num}</div>
                <div style={{ fontSize: 11 }}>×{countOf.get(num)}</div>
              </div>
            )
          })}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10 }}>
        <Tile label="Checking value" value={value ?? '—'} />
        <Tile label="Partner (value + k)" value={target ?? '—'} />
        <Tile label="Unique pairs" value={pairs.length} strong />
      </div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Pairs found</div>
        {pairs.length === 0 && <span style={{ fontSize: 12, opacity: 0.7 }}>None yet</span>}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {pairs.map(([a, b], index) => (
            <span key={`pair-${index}`} style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid #10b981', fontFamily: 'monospace', fontSize: 13 }}>({a}, {b})</span>
          ))}
        </div>
      </div>
      <div style={{ fontSize: 12, opacity: 0.85 }}>{step.message}</div>
    </div>
  )
}

function Tile({ label, value, strong }) {
  return (
    <div style={{ padding: 10, borderRadius: 6, border: '1px solid #cbd5e1', textAlign: 'center' }}>
      <div style={{ fontSize: 11, opacity: 0.75 }}>{label}</div>
      <div style={{ fontSize: strong ? 22 : 16, fontWeight: 700, fontFamily: 'monospace' }}>{value}</div>
    </div>
  )
}
