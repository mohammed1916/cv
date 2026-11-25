// Unique scene for Problem 373: the pair-sum grid (nums1 rows by nums2 columns) showing which
// cells are in the heap, already emitted, or current, plus the heap and the emitted pairs.
// Visual limit: the grid is drawn only for arrays of up to 12 by 12; larger inputs show the heap and pairs.
const GRID_LIMIT = 12

export default function KSmallestPairsScene({ run, step }) {
  const { nums1, nums2 } = run.input
  const showGrid = nums1.length <= GRID_LIMIT && nums2.length <= GRID_LIMIT
  const inHeap = (i, j) => step.heap.some(entry => entry.i === i && entry.j === j)
  const isEmitted = (i, j) => step.emitted.some(([ei, ej]) => ei === i && ej === j)
  const cell = { padding: '4px 6px', border: '1px solid var(--border)', textAlign: 'center', fontFamily: 'monospace', fontSize: 12 }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: 8 }}>
      {showGrid ? (
        <section aria-label="Pair sum grid">
          <h4 style={{ margin: '0 0 6px', fontSize: 13 }}>Pair sums (nums1 rows × nums2 columns)</h4>
          <table style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={cell} />
                {nums2.map((value, j) => <th key={j} style={{ ...cell, background: step.highlightJ === j ? '#fef3c7' : undefined }}>{value}</th>)}
              </tr>
            </thead>
            <tbody>
              {nums1.map((rowValue, i) => <tr key={i}>
                <th style={{ ...cell, background: step.highlightI === i ? '#fef3c7' : undefined }}>{rowValue}</th>
                {nums2.map((colValue, j) => {
                  const cursor = step.highlightI === i && step.highlightJ === j
                  const background = cursor ? '#fbbf24' : isEmitted(i, j) ? '#bbf7d0' : inHeap(i, j) ? '#bfdbfe' : 'var(--surface)'
                  return <td key={j} style={{ ...cell, background, fontWeight: cursor ? 700 : 400 }}
                    aria-label={`row ${i} column ${j} sum ${rowValue + colValue}${inHeap(i, j) ? ' in heap' : ''}${isEmitted(i, j) ? ' emitted' : ''}`}>
                    {rowValue + colValue}
                  </td>
                })}
              </tr>)}
            </tbody>
          </table>
          <div style={{ display: 'flex', gap: 12, fontSize: 11, marginTop: 6 }}>
            <span><i style={{ display: 'inline-block', width: 10, height: 10, background: '#bfdbfe' }} /> in heap</span>
            <span><i style={{ display: 'inline-block', width: 10, height: 10, background: '#bbf7d0' }} /> emitted</span>
            <span><i style={{ display: 'inline-block', width: 10, height: 10, background: '#fbbf24' }} /> current</span>
          </div>
        </section>
      ) : <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>Grid hidden: arrays longer than {GRID_LIMIT} elements. The heap and pairs below are still exact.</p>}

      <section aria-label="Min-heap">
        <h4 style={{ margin: '0 0 6px', fontSize: 13 }}>Min-heap (sum, row i, column j)</h4>
        {step.heap.length === 0 ? <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Heap is empty.</span> : (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {step.heap.map((entry, index) => <span key={`${entry.i}-${entry.j}`} style={{
              padding: '4px 8px', borderRadius: 4, fontFamily: 'monospace', fontSize: 12,
              border: `2px solid ${index === 0 ? '#2563eb' : 'var(--border)'}`, background: index === 0 ? '#dbeafe' : 'var(--surface2)',
            }}>{entry.sum} (i={entry.i}, j={entry.j}){index === 0 ? ' top' : ''}</span>)}
          </div>
        )}
      </section>

      <section aria-label="Result pairs">
        <h4 style={{ margin: '0 0 6px', fontSize: 13 }}>Result pairs ({step.result.length} of {step.k})</h4>
        {step.result.length === 0 ? <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>No pairs yet.</span> : (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {step.result.map(([a, b], index) => <span key={index} style={{
              padding: '4px 8px', borderRadius: 4, fontFamily: 'monospace', fontSize: 12, fontWeight: 700,
              border: '1px solid #86efac', background: step.finished ? '#dcfce7' : '#f0fdf4',
            }}>[{a}, {b}] = {a + b}</span>)}
          </div>
        )}
      </section>
    </div>
  )
}
