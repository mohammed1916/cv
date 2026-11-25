// Unique scene for Problem 350: frequency bars built from nums1, both input rows with the
// current nums2 index, and the result tiles. It reads only the frame it is given.
const tile = { minWidth: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 6, fontSize: 12, fontWeight: 600, border: '2px solid' }

export default function IntersectionOfTwoArraysIIScene({ run, step }) {
  const maxCount = Math.max(1, ...step.freq.map(entry => entry.count))
  const result = step.result
  return <div className="ti-scene" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
    <section aria-label="Frequency map from nums1">
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Frequency map (from nums1): remaining counts</h4>
      {step.freq.length === 0 ? <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>No counts yet</span>
        : step.freq.map(({ value, count }) => <div key={value} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, marginBottom: 4 }}>
          <span style={{ width: 36, fontFamily: 'monospace', fontWeight: 600 }}>{value}</span>
          <span style={{ width: 70, color: 'var(--text-muted)' }}>count: {count}</span>
          <div style={{ flex: 1, height: 16, background: '#e0f2fe', border: '1px solid #0ea5e9', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{ width: `${(count / maxCount) * 100}%`, height: '100%', background: 'linear-gradient(90deg, #0ea5e9, #06b6d4)' }} />
          </div>
        </div>)}
    </section>
    <section aria-label="Input arrays">
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>nums1</h4>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', minHeight: 44 }}>
        {step.nums1.length === 0 ? <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>empty</span>
          : step.nums1.map((num, idx) => <div key={`a-${idx}`} style={{ ...tile, background: '#dbeafe', borderColor: '#3b82f6', color: '#1e40af' }}>{num}</div>)}
      </div>
      <h4 style={{ margin: '10px 0 6px', fontSize: 12 }}>nums2 (current index highlighted)</h4>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', minHeight: 44 }}>
        {step.nums2.length === 0 ? <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>empty</span>
          : step.nums2.map((num, idx) => {
            const current = step.currentIdx === idx
            return <div key={`b-${idx}`} style={{ ...tile, background: current ? '#fef08a' : '#f3e8ff', borderColor: current ? '#eab308' : '#d8b4fe', color: current ? '#713f12' : '#6b21a8', transform: current ? 'scale(1.1)' : 'none' }}>{num}</div>
          })}
      </div>
    </section>
    <section aria-label="Result">
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Result: [{result.length} element{result.length === 1 ? '' : 's'}]</h4>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', minHeight: 44 }}>
        {result.length === 0 ? <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>nothing kept yet</span>
          : result.map((num, idx) => <div key={`r-${idx}`} style={{ ...tile, background: '#dcfce7', borderColor: '#22c55e', color: '#15803d' }}>{num}</div>)}
      </div>
    </section>
  </div>
}
